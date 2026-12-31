import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { habitatReport, parseStore } from '../../functions/_lib/habitat';
import { lastSlot, sendWeekly, weeklyMail } from '../../functions/_lib/weekly';
import { parseVideo, videoReport } from '../../functions/_lib/video';
import type { D1Database, Env } from '../../functions/_lib/types';

/** 本物のSQLiteで、D1 と同じ呼び方をまねる(SQLの間違いも見つけるため) */
function d1(sql: string): D1Database & { raw: DatabaseSync } {
  const raw = new DatabaseSync(':memory:');
  raw.exec(sql);
  const stmt = (q: string, v: unknown[] = []) => ({
    bind: (...x: unknown[]) => stmt(q, x),
    first: async () => raw.prepare(q).get(...(v as never[])) ?? null,
    all: async () => ({ success: true, results: raw.prepare(q).all(...(v as never[])) }),
    run: async () => ({ success: true, meta: { changes: Number(raw.prepare(q).run(...(v as never[])).changes) } }),
  });
  return { raw, prepare: (q: string) => stmt(q), batch: async (l: Array<{ run(): Promise<unknown> }>) => { for (const s of l) await s.run(); return []; } } as never;
}
const LOGS = 'CREATE TABLE logs (id INTEGER PRIMARY KEY, at INTEGER NOT NULL, type TEXT NOT NULL, user_id TEXT, anon TEXT, path TEXT, lang TEXT, meta TEXT); CREATE TABLE reqlog (at INTEGER, method TEXT, path TEXT, status INTEGER, ms INTEGER, country TEXT, err TEXT);';
const HAB = 'CREATE TABLE licenses (session_id TEXT PRIMARY KEY, license_key TEXT, payment_intent TEXT, status TEXT, created_at INTEGER); CREATE TABLE activations (license_key TEXT, install_id TEXT, created_at INTEGER);';
const FRI9 = Date.UTC(2026, 11, 25, 0, 0) / 1000; // 2026-12-25(金) 9:00 日本時間
const store = async () => ({ users: null, rating: '0', version: '0.4.0' });
const wait = async () => {}; // 待ち時間を飛ばす
const hab = (e: Env, n: number) => habitatReport(e, n, store, wait);
const vid = async () => ({ subject: '再生123回', text: '動画は3本でした。' });
const send = (e: Env, n: number) => sendWeekly(e, n, hab, wait, vid);
const mail = (e: Env, n: number) => weeklyMail(e, n, hab, wait, vid);
/** 指定した回数だけ失敗するDB(only に合うSQLだけ) */
const flaky = (db: D1Database, times: number, only = /./): D1Database => {
  let left = times;
  const st = (s: ReturnType<D1Database['prepare']>, q: string): ReturnType<D1Database['prepare']> => {
    const go = <T>(f: () => Promise<T>) => { if (only.test(q) && left > 0) { left--; return Promise.reject(new Error('D1_ERROR: Network connection lost.')); } return f(); };
    return { bind: (...v) => st(s.bind(...v), q), first: () => go(() => s.first()) as never, all: () => go(() => s.all()) as never, run: () => go(() => s.run()) };
  };
  return { prepare: (q) => st(db.prepare(q), q), batch: (l) => db.batch(l) };
};
const COUNTS = /COUNT\(/;
const env = (): Env & { DB: ReturnType<typeof d1> } => ({ DB: d1(LOGS), HABITAT_DB: d1(HAB), BREVO_API_KEY: 'k', MAIL_FROM: 's@x.jp', ALERT_EMAIL: 'me@x.jp', MAIL_KEY_EXPIRES: '2099-01-01' });
const mockMail = (status = 201) => {
  const sent: Array<{ to: Array<{ email: string }>; subject: string; textContent: string }> = [];
  vi.stubGlobal('fetch', async (_u: string, i: { body: string }) => { sent.push(JSON.parse(i.body)); return new Response('{}', { status }); });
  return sent;
};
afterEach(() => vi.unstubAllGlobals());

describe('送る時刻(毎週金曜9時・日本時間)', () => {
  it('直近の金曜9時を返す', () => {
    expect(lastSlot(FRI9)).toBe(FRI9);
    expect(lastSlot(FRI9 - 1)).toBe(FRI9 - 7 * 86400);
    expect(lastSlot(FRI9 + 6 * 86400)).toBe(FRI9);
  });
  it('定期実行は金曜0時(UTC)。曜日は数字でなく名前で書く', () => {
    expect(readFileSync('workers/weekly-mail/wrangler.toml', 'utf8')).toContain('crons = ["0,10,20,30,40,50 0 * * FRI"]');
  });
  it('9時より前と、24時間を過ぎたあとは送らない', async () => {
    const sent = mockMail();
    expect(await send(env(), FRI9 - 1)).toBe('not_due');
    expect(await send(env(), FRI9 + 86400)).toBe('not_due');
    expect(sent).toHaveLength(0);
  });
  it('何度・同時に呼ばれても1週1通。翌週はまた送る', async () => {
    const sent = mockMail();
    const e = env();
    const r = await Promise.all([send(e, FRI9), send(e, FRI9)]);
    expect(r.sort()).toEqual(['already', 'sent']);
    expect(await send(e, FRI9 + 1200)).toBe('already');
    expect(sent).toHaveLength(1);
    expect(sent[0].to).toEqual([{ email: 'me@x.jp' }]);
    expect(await send(e, FRI9 + 7 * 86400)).toBe('sent');
  });
  it('送信に失敗したら、10分以上あとの呼び出しで送り直す', async () => {
    const e = env();
    const bad = mockMail(500);
    expect(await send(e, FRI9)).toBe('failed');
    expect(await send(e, FRI9 + 60)).toBe('failed');
    expect(bad).toHaveLength(1);
    const sent = mockMail();
    expect(await send(e, FRI9 + 1200)).toBe('sent');
    expect(sent).toHaveLength(1);
  });
  it('宛先か送信の設定がなければ送らない', async () => {
    expect(await send({ ...env(), ALERT_EMAIL: undefined }, FRI9)).toBe('disabled');
  });
});

describe('一時的な失敗(2026-12-25 に割り勘の欄が欠けた件)', () => {
  const add = (e: ReturnType<typeof env>) => e.DB.raw.prepare("INSERT INTO logs (at, type, anon, path, meta) VALUES (?, 'view', 'a', '/', '|m')").run(FRI9 - 100);
  it('集計が数回失敗しても、読み直して実際の数字で送る', async () => {
    const sent = mockMail();
    const e = env();
    add(e);
    expect(await send({ ...e, DB: flaky(e.DB, 3, COUNTS) }, FRI9)).toBe('sent');
    expect(sent[0].textContent).toContain('閲覧は1回、1台');
    expect(sent[0].textContent).not.toContain('取得できませんでした');
  });
  it('読み直しても欠けるときは送らず、理由を残し、10分後にそろった内容を1通送る', async () => {
    const sent = mockMail();
    const e = env();
    add(e);
    expect(await send({ ...e, DB: flaky(e.DB, 999, COUNTS) }, FRI9)).toBe('failed');
    expect(sent).toHaveLength(0);
    expect(e.DB.raw.prepare("SELECT meta FROM logs WHERE type = 'weekly_fail'").get()).toEqual({ meta: expect.stringContaining('Network connection lost') });
    expect(await send(e, FRI9 + 600)).toBe('sent');
    expect(await send(e, FRI9 + 1200)).toBe('already');
    expect(sent).toHaveLength(1);
    expect(sent[0].textContent).toContain('閲覧は1回');
  });
  it('DB全体が止まっても、印だけが残って送り漏れることはない', async () => {
    const sent = mockMail();
    const e = env();
    expect(await send({ ...e, DB: flaky(e.DB, 999) }, FRI9)).toBe('failed');
    expect(await send(e, FRI9 + 600)).toBe('sent');
    expect(sent).toHaveLength(1);
  });
  it('印を書けたのに応答だけ途切れても、印を消して次の回で送る', async () => {
    const sent = mockMail();
    const e = env();
    const lost: D1Database = { ...e.DB, prepare: (q) => {
      const s = e.DB.prepare(q);
      return /NOT EXISTS/.test(q) ? { ...s, bind: (...v) => ({ ...s.bind(...v), run: async () => { await s.bind(...v).run(); throw new Error('response lost'); } }) } : s;
    } };
    expect(await send({ ...e, DB: lost }, FRI9)).toBe('failed');
    expect(sent).toHaveLength(0);
    expect(await send(e, FRI9 + 600)).toBe('sent');
    expect(sent).toHaveLength(1);
  });
  it('最後の回(9:50)でも欠けているときだけ、取れた分を送る', async () => {
    const sent = mockMail();
    const e = { ...env(), HABITAT_DB: undefined };
    expect(await send(e, FRI9 + 40 * 60)).toBe('failed');
    expect(await send(e, FRI9 + 50 * 60)).toBe('sent');
    expect(sent[0].textContent).toContain('購入と利用の数は取得できませんでした。');
  });
});

describe('本文', () => {
  it('両アプリの内容が見出しを分けて入り、「届かなくなったら」の案内がない', async () => {
    const m = await mail(env(), FRI9);
    expect(m.text).toContain('12月18日から12月25日まで');
    expect(m.text.indexOf('【幹事ワリカン】')).toBeLessThan(m.text.indexOf('【いもむし】'));
    expect(m.text).toContain('閲覧は0回');
    expect(m.text).toContain('有料版の購入は0件');
    expect(m.text).not.toMatch(/届かなくなったら|取得できませんでした|鍵の期限/);
  });
  it('いもむし側が失敗しても、幹事ワリカンは載る', async () => {
    const m = await weeklyMail({ ...env(), HABITAT_DB: undefined }, FRI9, (e, n) => habitatReport(e, n, async () => { throw new Error('x'); }, wait), wait, vid);
    expect(m.text).toContain('閲覧は0回');
    expect(m.text).toContain('購入と利用の数は取得できませんでした。');
    expect(m.text).toContain('利用者数と評価は取得できませんでした。');
    expect(m.subject).toContain('いもむし 取得できず');
  });
  it('幹事ワリカン側が失敗しても、いもむしは載る', async () => {
    const m = await mail({ ...env(), DB: d1('') }, FRI9);
    expect(m.text).toContain('【幹事ワリカン】\n取得できませんでした。');
    expect(m.text).toContain('有料版の購入は0件');
  });
  it('鍵の期限が近いときだけ、本文で知らせる', async () => {
    expect((await mail({ ...env(), MAIL_KEY_EXPIRES: '2027-01-04' }, FRI9)).text).toContain('期限まで、あと9日');
  });
});

describe('いもむしの数字', () => {
  it('本番の購入だけを、今週と前週に分けて数える', async () => {
    const e = env();
    const add = (id: string, day: number, st = 'active') => {
      (e.HABITAT_DB as ReturnType<typeof d1>).raw.prepare('INSERT INTO licenses VALUES (?,?,?,?,?)').run(id, `K${id}`, null, st, (FRI9 - day * 86400) * 1000);
      (e.HABITAT_DB as ReturnType<typeof d1>).raw.prepare('INSERT INTO activations VALUES (?,?,?)').run(`K${id}`, 'i', (FRI9 - day * 86400) * 1000);
    };
    add('cs_live_a', 1); add('cs_live_b', 2, 'revoked'); add('cs_live_c', 10); add('cs_test_d', 1); add('owner-x', 1);
    const r = await habitatReport(e, FRI9, store);
    expect(r.bought).toBe(2);
    expect(r.text).toContain('前週より1件増えました');
    expect(r.text).toContain('合計は3件、うち返金は1件');
    expect(r.text).toContain('使い始めたのは2台');
  });
  it('ストアのページから、自分の拡張の数字だけを読む', () => {
    const page = (u: string) => `<h1>いもむし</h1>${u}<h2>5 点満点で 4.3<div></div></h2><div>バージョン</div><div>0.4.0</div><h2>関連アイテム</h2><span>99</span><span>ユーザー</span>`;
    expect(parseStore(page(''))).toEqual({ users: null, rating: '4.3', version: '0.4.0' });
    expect(parseStore(page('<span>1,234</span><span>ユーザー</span>')).users).toBe('1,234');
    expect(parseStore(page('<span>600万</span><span>ユーザー</span>')).users).toBe('600万');
    expect(() => parseStore('<html>別のページ</html>')).toThrow();
  });
});

describe('アフィリ動画の欄', () => {
  const body = (o: object = {}) => JSON.stringify({ generated_at: '2026-12-24T11:00:00+00:00', subject: '再生123回', text: '動画は3本でした。\n再生は123回です。', ...o });
  it('いもむしの後に載り、件名の末尾にも付く', async () => {
    const m = await mail(env(), FRI9);
    expect(m.text.indexOf('【いもむし】')).toBeLessThan(m.text.indexOf('【アフィリ動画】\n動画は3本でした。'));
    expect(m.subject).toMatch(/、いもむし 購入0件、アフィリ動画 再生123回$/);
    expect(m.errors).toEqual([]);
  });
  it('48時間より古いときだけ、更新が止まっていると先頭に出す', () => {
    const at = Date.parse('2026-12-24T11:00:00Z') / 1000;
    expect(parseVideo(body(), at + 48 * 3600).text).toBe('動画は3本でした。\n再生は123回です。');
    expect(parseVideo(body(), at + 48 * 3600 + 1).text).toMatch(/^Macからの更新が止まっています\(最終 12月24日\)。\n動画は3本/);
    // 日付は日本時間で出す
    expect(parseVideo(body({ generated_at: '2026-12-20T16:00:00Z' }), at).text).toContain('最終 12月21日');
  });
  it('長すぎる文字列は切り、件名の改行と制御文字は除く', () => {
    const v = parseVideo(body({ subject: `再生\r\n1回\u0000${'あ'.repeat(60)}`, text: '😀'.repeat(2100) }), FRI9);
    expect(v.subject).toMatch(/^再生 1回あ+…$/);
    expect(Array.from(v.subject)).toHaveLength(41);
    expect(v.text).toBe(`${'😀'.repeat(2000)}\n(長いため、以下は省略しました)`);
  });
  it.each([['HTML', '<html>404</html>'], ['null', 'null'], ['型違い', body({ text: 5 })], ['日時なし', body({ generated_at: undefined })], ['日時の形', body({ generated_at: 'きのう' })], ['時差なし', body({ generated_at: '2026-12-24T11:00:00' })], ['空の本文', body({ text: ' \n' })], ['大きすぎ', body({ text: 'a'.repeat(60_000) })]])('使えない内容は受け取らない: %s', (_n, b) => {
    expect(() => parseVideo(b, FRI9)).toThrow();
  });
  it('一時的な失敗は読み直し、404が続けば例外にする', async () => {
    let n = 0;
    vi.stubGlobal('fetch', async () => (++n < 3 ? new Response('', { status: 503 }) : new Response(body())));
    expect((await videoReport(FRI9, wait)).subject).toBe('再生123回');
    vi.stubGlobal('fetch', async () => new Response('', { status: 404 }));
    await expect(videoReport(FRI9, wait)).rejects.toThrow('video 404');
  });
  describe('この欄だけ失敗し続けるとき', () => {
    const bad = async () => { throw new Error('video 404'); };
    const at = (e: Env, min: number) => sendWeekly(e, FRI9 + min * 60, hab, wait, bad);
    it('9:20には割り勘といもむしが届く', async () => {
      const sent = mockMail();
      const e = env();
      expect([await at(e, 0), await at(e, 10), await at(e, 20), await at(e, 30)]).toEqual(['failed', 'failed', 'sent', 'already']);
      expect(sent).toHaveLength(1);
      expect(sent[0].textContent).toContain('閲覧は0回');
      expect(sent[0].textContent).toContain('有料版の購入は0件');
      expect(sent[0].textContent).toContain('【アフィリ動画】\n取得できませんでした。');
      expect(sent[0].subject).toMatch(/、アフィリ動画 取得できず$/);
    });
    it('9:20の送信自体が失敗しても、9:30にやり直して届く', async () => {
      const e = env();
      mockMail(500);
      expect(await at(e, 20)).toBe('failed');
      const sent = mockMail();
      expect(await at(e, 30)).toBe('sent');
      expect(sent).toHaveLength(1);
    });
    it('ほかの欄も欠けていれば、今までどおり9:50まで待つ', async () => {
      const sent = mockMail();
      const e = { ...env(), HABITAT_DB: undefined };
      expect([await at(e, 40), await at(e, 50)]).toEqual(['failed', 'sent']);
      expect(sent).toHaveLength(1);
    });
  });
});
