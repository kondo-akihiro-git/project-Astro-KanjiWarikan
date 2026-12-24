import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { habitatReport, parseStore } from '../../functions/_lib/habitat';
import { lastSlot, sendWeekly, weeklyMail } from '../../functions/_lib/weekly';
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
const hab = (e: Env, n: number) => habitatReport(e, n, store);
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
    expect(readFileSync('workers/weekly-mail/wrangler.toml', 'utf8')).toContain('crons = ["0,20,40 0 * * FRI"]');
  });
  it('9時より前と、24時間を過ぎたあとは送らない', async () => {
    const sent = mockMail();
    expect(await sendWeekly(env(), FRI9 - 1, hab)).toBe('not_due');
    expect(await sendWeekly(env(), FRI9 + 86400, hab)).toBe('not_due');
    expect(sent).toHaveLength(0);
  });
  it('何度・同時に呼ばれても1週1通。翌週はまた送る', async () => {
    const sent = mockMail();
    const e = env();
    const r = await Promise.all([sendWeekly(e, FRI9, hab), sendWeekly(e, FRI9, hab)]);
    expect(r.sort()).toEqual(['already', 'sent']);
    expect(await sendWeekly(e, FRI9 + 1200, hab)).toBe('already');
    expect(sent).toHaveLength(1);
    expect(sent[0].to).toEqual([{ email: 'me@x.jp' }]);
    expect(await sendWeekly(e, FRI9 + 7 * 86400, hab)).toBe('sent');
  });
  it('送信に失敗したら、10分以上あとの呼び出しで送り直す', async () => {
    const e = env();
    const bad = mockMail(500);
    expect(await sendWeekly(e, FRI9, hab)).toBe('failed');
    expect(await sendWeekly(e, FRI9 + 60, hab)).toBe('failed');
    expect(bad).toHaveLength(1);
    const sent = mockMail();
    expect(await sendWeekly(e, FRI9 + 1200, hab)).toBe('sent');
    expect(sent).toHaveLength(1);
  });
  it('宛先か送信の設定がなければ送らない', async () => {
    expect(await sendWeekly({ ...env(), ALERT_EMAIL: undefined }, FRI9, hab)).toBe('disabled');
  });
});

describe('本文', () => {
  it('両アプリの内容が見出しを分けて入り、「届かなくなったら」の案内がない', async () => {
    const m = await weeklyMail(env(), FRI9, hab);
    expect(m.text).toContain('12月18日から12月25日まで');
    expect(m.text.indexOf('【幹事ワリカン】')).toBeLessThan(m.text.indexOf('【いもむし】'));
    expect(m.text).toContain('閲覧は0回');
    expect(m.text).toContain('有料版の購入は0件');
    expect(m.text).not.toMatch(/届かなくなったら|取得できませんでした|鍵の期限/);
  });
  it('いもむし側が失敗しても、幹事ワリカンは載る', async () => {
    const m = await weeklyMail({ ...env(), HABITAT_DB: undefined }, FRI9, (e, n) => habitatReport(e, n, async () => { throw new Error('x'); }));
    expect(m.text).toContain('閲覧は0回');
    expect(m.text).toContain('購入と利用の数は取得できませんでした。');
    expect(m.text).toContain('利用者数と評価は取得できませんでした。');
    expect(m.subject).toContain('いもむし 取得できず');
  });
  it('幹事ワリカン側が失敗しても、いもむしは載る', async () => {
    const m = await weeklyMail({ ...env(), DB: d1('') }, FRI9, hab);
    expect(m.text).toContain('【幹事ワリカン】\n取得できませんでした。');
    expect(m.text).toContain('有料版の購入は0件');
  });
  it('鍵の期限が近いときだけ、本文で知らせる', async () => {
    expect((await weeklyMail({ ...env(), MAIL_KEY_EXPIRES: '2027-01-04' }, FRI9, hab)).text).toContain('期限まで、あと9日');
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
