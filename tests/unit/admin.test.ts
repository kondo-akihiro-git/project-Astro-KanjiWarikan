import { describe, expect, it } from 'vitest';
import { isAdminEmail } from '../../functions/_lib/admin';
import { parseSettings } from '../../functions/_lib/settings';
import { mailEnabled, mailFrom, resetMail, welcomeMail } from '../../functions/_lib/mail';
import type { Env } from '../../functions/_lib/types';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SCREENS, EDGES, GROUPS } from '../../src/features/admin/screens';

describe('admin', () => {
  it('管理者メール判定(大文字小文字・空白無視、未設定は誰も管理者でない)', () => {
    expect(isAdminEmail(' A@x.com , b@y.com', 'a@X.com')).toBe(true);
    expect(isAdminEmail('a@x.com', 'c@x.com')).toBe(false);
    expect(isAdminEmail(undefined, 'a@x.com')).toBe(false);
    expect(isAdminEmail('', '')).toBe(false);
  });
});

describe('settings', () => {
  const ok = { people: 10, organizers: 1, discount: 30, profitMode: 'total', profit: 3000, unit: 500 };
  it('正常値(倍率未指定は1.2倍)', () => expect(parseSettings(ok)).toEqual({ ...ok, warnFrom: 12, expense: 0, currency: 'JPY' }));
  it('通貨: その通貨にないきざみ・不正な通貨は拒否', () => {
    expect(parseSettings({ ...ok, currency: 'USD', unit: 5 })?.currency).toBe('USD');
    expect(parseSettings({ ...ok, currency: 'USD' })).toBeNull();
    expect(parseSettings({ ...ok, currency: 'XXX' })).toBeNull();
  });
  it('倍率の指定と不正値', () => {
    expect(parseSettings({ ...ok, warnFrom: 15 })?.warnFrom).toBe(15);
    expect(parseSettings({ ...ok, warnFrom: 0 })?.warnFrom).toBe(0);
    expect(parseSettings({ ...ok, warnFrom: 14 })).toBeNull();
  });
  it('不正値は拒否', () => {
    for (const p of [{ people: 1 }, { organizers: 10 }, { organizers: 0 }, { discount: 101 }, { profitMode: 'x' }, { unit: 3 }, { profit: -1 }, { people: '10' }])
      expect(parseSettings({ ...ok, ...p })).toBeNull();
    expect(parseSettings(null)).toBeNull();
  });
});

describe('mail', () => {
  const env = (e: Partial<Env>) => e as Env;
  it('未設定なら無効、brevoはキーと送信元が必要', () => {
    expect(mailEnabled(env({}))).toBe(false);
    expect(mailEnabled(env({ MAIL_PROVIDER: 'brevo' }))).toBe(false);
    expect(mailEnabled(env({ MAIL_PROVIDER: 'brevo', BREVO_API_KEY: 'k', MAIL_FROM: 'a@b.c' }))).toBe(true);
  });
  it('再設定リンクはクエリでなくフラグメント(サーバーログ・Refererに残さない)', () => {
    expect(resetMail('https://x.example', 'abc').text).toContain('https://x.example/account/reset/#abc');
    expect(welcomeMail('https://x.example').subject).toContain('ご登録');
  });
});

describe('screens', () => {
  it('遷移図の辺は存在する画面だけを指す・IDは一意', () => {
    const ids = new Set(SCREENS.map((s) => s.id));
    expect(ids.size).toBe(SCREENS.length);
    const gs = new Set(GROUPS.map((g) => g.id));
    for (const s of SCREENS) expect(gs.has(s.group)).toBe(true);
    for (const e of EDGES) {
      expect(gs.has(e.a)).toBe(true);
      expect(gs.has(e.b)).toBe(true);
    }
  });
  it('src/pages の日本語ページは、すべて画面一覧に載っている(遷移図と実際の画面を一致させる)', () => {
    const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
    const paths = walk('src/pages').filter((f) => f.endsWith('.astro') && !f.includes('['))
      .map((f) => '/' + f.replace(/^src\/pages\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, '').replace(/\/?$/, '/').replace(/^\/+/, ''))
      .map((p) => (p === '/' ? '/' : `/${p.replace(/^\//, '')}`));
    const listed = new Set(SCREENS.map((s) => s.path));
    for (const p of paths) expect(listed.has(p === '/404/' ? '/404/' : p), p).toBe(true);
  });
});

describe('メール設定', () => {
  const base = { DB: {} as never };
  it('APIキーと送信元(MAIL_FROM)がそろえば Brevo で有効。管理者メールを送信元に使わない', () => {
    expect(mailEnabled(base)).toBe(false);
    expect(mailEnabled({ ...base, BREVO_API_KEY: 'k' })).toBe(false); // 送信元なし
    const env = { ...base, BREVO_API_KEY: 'k', ADMIN_EMAILS: ' a@x.jp ,b@y.jp' };
    expect(mailEnabled(env)).toBe(false);
    expect(mailFrom(env)).toBe('');
    const ok = { ...env, MAIL_FROM: ' from@z.jp ' };
    expect(mailEnabled(ok)).toBe(true);
    expect(mailFrom(ok)).toBe('from@z.jp');
    expect(mailEnabled({ ...ok, MAIL_PROVIDER: 'other' })).toBe(false);
  });
});

describe('メールの健康状態', () => {
  // ログの最終日時だけを返す簡易DB
  const db = (times: Record<string, number | null>, sent: string[] = []) => ({
    prepare: (q: string) => ({
      bind: (t: string) => ({ first: async () => ({ at: times[t] ?? null }), run: async () => { if (/INSERT/.test(q)) sent.push(t); return { success: true }; } }),
    }),
  });
  const now = Math.floor(Date.now() / 1000);
  it('期限まで30日以内なら注意を出す。期限が先なら出さない', async () => {
    const { mailHealth, keyDaysLeft } = await import('../../functions/_lib/mail');
    const base = { MAIL_PROVIDER: 'brevo', BREVO_API_KEY: 'k', MAIL_FROM: 's@x.jp' };
    const soon = new Date(Date.now() + 20 * 86400e3).toISOString().slice(0, 10);
    expect(keyDaysLeft({ DB: {} as never, MAIL_KEY_EXPIRES: soon })).toBeGreaterThanOrEqual(19);
    const h = await mailHealth({ ...base, MAIL_KEY_EXPIRES: soon, DB: db({ mail_sent: now }) as never }, false);
    expect(h.alert).toContain('期限が近い');
    const ok = await mailHealth({ ...base, MAIL_KEY_EXPIRES: '2099-01-01', DB: db({ mail_sent: now }) as never }, false);
    expect(ok.alert).toBeNull();
  });
  it('最後の送信が失敗なら注意を出す。メール未設定なら何も言わない', async () => {
    const { mailHealth } = await import('../../functions/_lib/mail');
    const base = { MAIL_PROVIDER: 'brevo', BREVO_API_KEY: 'k', MAIL_FROM: 's@x.jp', MAIL_KEY_EXPIRES: '2099-01-01' };
    const h = await mailHealth({ ...base, DB: db({ mail_sent: now - 3000, mail_fail: now - 100 }) as never }, false);
    expect(h.alert).toContain('送れていません');
    expect((await mailHealth({ DB: db({}) as never }, true)).alert).toBeNull();
  });
});

describe('要対応のお知らせ', () => {
  it('注意があり ALERT_EMAIL があれば、1日1回だけ送る', async () => {
    const { mailHealth } = await import('../../functions/_lib/mail');
    const logs: string[] = [];
    const now = Math.floor(Date.now() / 1000);
    const times: Record<string, number | null> = { mail_sent: now };
    const DB = { prepare: (q: string) => ({ bind: (...v: unknown[]) => ({ first: async () => ({ at: times[String(v[0])] ?? null, n: 0, d: 0 }), all: async () => ({ results: [] }), run: async () => { if (/INSERT/.test(q)) { logs.push(String(v[1])); times[String(v[1])] = now; } return { success: true }; } }) }) };
    const soon = new Date(Date.now() + 10 * 86400e3).toISOString().slice(0, 10);
    const env = { MAIL_PROVIDER: 'brevo', BREVO_API_KEY: 'k', MAIL_FROM: 's@x.jp', MAIL_KEY_EXPIRES: soon, ALERT_EMAIL: 'me@x.jp', DB: DB as never };
    const orig = globalThis.fetch;
    const sent: string[] = [];
    globalThis.fetch = (async (_u: unknown, i?: RequestInit) => { sent.push(String(i?.body)); return new Response('{}', { status: 201 }); }) as typeof fetch;
    try {
      await mailHealth(env, true);
      await mailHealth(env, true);
    } finally { globalThis.fetch = orig; }
    expect(sent.filter((b) => b.includes('要対応'))).toHaveLength(1);
    expect(sent.filter((b) => b.includes('週次レポート'))).toHaveLength(1); // 週1回のレポートも1通だけ
    expect(sent[0]).toContain('me@x.jp');
    expect(logs).toContain('mail_alert');
  });
});

describe('週次レポートの本文', () => {
  it('短い日本語の文で、記号の羅列を使わない', async () => {
    const { weeklyReport } = await import('../../functions/_lib/report');
    const rows = (q: string) => (/GROUP BY path/.test(q) ? [{ k: '/', n: 300 }, { k: '/faq/', n: 20 }] : []);
    const DB = { prepare: (q: string) => ({ bind: (...v: unknown[]) => ({
      first: async () => ({ n: Number(v[2]) > 1e9 && Number(v[1]) < 1e9 ? 10 : 424, d: 22 }),
      all: async () => ({ results: rows(q) }),
    }) }) };
    const r = await weeklyReport({ DB: DB as never }, 1_800_000_000);
    expect(r.text).toContain('閲覧は424回、22台でした。');
    expect(r.text).toContain('/が300回、/faq/が20回。');
    expect(r.text).toContain('https://kanji-warikan.pages.dev/admin/');
    expect(r.text).not.toMatch(/AdSense|\s\/\s|[(（]|・|■/);
  });
});
