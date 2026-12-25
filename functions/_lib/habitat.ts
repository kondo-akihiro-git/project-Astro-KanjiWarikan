import type { Env } from './types';

// 週次メールの「いもむし」(拡張機能)の欄。読むだけで、いもむし側のデータは書き換えない。
// 数字の元: いもむしのDB(HABITAT_DB。licenses・activations の時刻はミリ秒)と、Chrome ウェブストアの公開ページ
const DAY = 86400;
export const STORE_URL = 'https://chromewebstore.google.com/detail/fjdldmkjhlhalnjlpeboeipglfcfbgoh?hl=ja';
export const FAILED = '取得できませんでした。';

export type Wait = (ms: number) => Promise<unknown>;
const sleep: Wait = (ms) => new Promise((r) => setTimeout(r, ms));
/** 一時的な失敗(DBやネットワークの瞬断)に備え、間をあけて最大4回試す。最後まで失敗したら例外 */
export async function retry<T>(f: () => Promise<T>, wait: Wait = sleep): Promise<T> {
  for (const ms of [500, 2000, 5000]) {
    try { return await f(); } catch { await wait(ms); }
  }
  return f();
}

export interface Store { users: string | null; rating: string; version: string }
/** ストアのページから、利用者数・評価・版を読む。拡張のページと確かめられなければ例外(形が変わったら「取得できませんでした」にする) */
export function parseStore(html: string): Store {
  const text = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '|').replace(/\s*\|[\s|]*/g, '|');
  const version = /\|バージョン\|([\d.]+)\|/.exec(text)?.[1];
  const rating = /5 点満点で ([\d.]+)/.exec(text)?.[1];
  if (!version || !rating) throw new Error('store page format');
  // 関連アイテムの欄より前だけを見る(ほかの拡張の数字を拾わない)
  const users = /\|([\d,.]+[万億]?\+?)[| ]?ユーザー\|/.exec(text.split('|関連アイテム|')[0])?.[1] ?? null;
  return { users, rating, version };
}
async function fetchStore(): Promise<Store> {
  const r = await fetch(STORE_URL, { headers: { 'Accept-Language': 'ja' }, signal: AbortSignal.timeout(10_000) });
  if (!r.ok) throw new Error(`store ${r.status}`);
  return parseStore(await r.text());
}

interface Sales { bought: number; before: number; total: number; refunded: number; devices: number; devicesBefore: number }
/** 購入は本番の決済(cs_live_)だけを数える。テスト決済と持ち主用のキーは含めない */
async function sales(env: Env, now: number): Promise<Sales> {
  if (!env.HABITAT_DB) throw new Error('HABITAT_DB not bound');
  const db = env.HABITAT_DB, w0 = (now - 7 * DAY) * 1000, w1 = (now - 14 * DAY) * 1000, end = now * 1000;
  const l = await db.prepare(`SELECT COALESCE(SUM(created_at >= ?1 AND created_at < ?3),0) AS bought, COALESCE(SUM(created_at >= ?2 AND created_at < ?1),0) AS before,
    COUNT(*) AS total, COALESCE(SUM(status = 'revoked'),0) AS refunded FROM licenses WHERE session_id LIKE 'cs\\_live\\_%' ESCAPE '\\'`)
    .bind(w0, w1, end).first<Omit<Sales, 'devices' | 'devicesBefore'>>();
  const a = await db.prepare(`SELECT COALESCE(SUM(a.created_at >= ?1 AND a.created_at < ?3),0) AS devices, COALESCE(SUM(a.created_at >= ?2 AND a.created_at < ?1),0) AS devicesBefore
    FROM activations a JOIN licenses l ON l.license_key = a.license_key WHERE l.session_id LIKE 'cs\\_live\\_%' ESCAPE '\\'`)
    .bind(w0, w1, end).first<Pick<Sales, 'devices' | 'devicesBefore'>>();
  if (!l || !a) throw new Error('no rows');
  return { ...l, ...a };
}

const change = (a: number, b: number, unit: string) => (a === b ? '前週と同じです' : a > b ? `前週より${a - b}${unit}増えました` : `前週より${b - a}${unit}減りました`);

/** いもむしの欄。購入とストアは別々に読み、片方が失敗してももう片方は載せる */
export async function habitatReport(env: Env, now: number, store: () => Promise<Store> = fetchStore, wait?: Wait): Promise<{ text: string; bought: number | null; errors: string[] }> {
  const errors: string[] = [];
  const miss = (what: string) => (e: unknown) => { errors.push(`${what}: ${String(e)}`); return null; };
  const [s, p] = await Promise.all([retry(() => sales(env, now), wait).catch(miss('いもむしDB')), retry(store, wait).catch(miss('ストア'))]);
  const out: string[] = [];
  const hints: string[] = [];
  if (s) {
    out.push(`有料版の購入は${s.bought}件でした。`, `${change(s.bought, s.before, '件')}。`,
      `購入の合計は${s.total}件、うち返金は${s.refunded}件です。`,
      `有料版を新しく使い始めたのは${s.devices}台でした。`, `${change(s.devices, s.devicesBefore, '台')}。`);
    if (s.bought > s.before) hints.push('購入が前週より増えています');
    if (s.total === 0) hints.push('有料版の購入はまだありません');
    if (s.bought > s.devices) hints.push('買ったのに使い始めていない人がいるかもしれません。購入後の案内を確認');
  } else out.push(`購入と利用の数は${FAILED}`);
  if (p) {
    out.push(p.users ? `ストアの利用者数は${p.users}人です。` : 'ストアの利用者数は、まだ表示されていません。',
      Number(p.rating) > 0 ? `ストアの評価は5点満点で${p.rating}です。` : 'ストアの評価は、まだありません。',
      `公開中の版は${p.version}です。`);
    if (!p.users) hints.push('利用者がまだ少なめ。ストアの説明と画像を見直す');
    else if (!(Number(p.rating) > 0)) hints.push('ストアの評価がまだありません');
  } else out.push(`ストアの利用者数と評価は${FAILED}`);
  if (s || p) out.push('', '気づき', ...(hints.length ? hints : ['大きな問題はありません']).map((h) => `${h}。`));
  out.push('', 'ストアのページはこちらです。', STORE_URL.replace('?hl=ja', ''));
  return { text: out.join('\n'), bought: s ? s.bought : null, errors };
}
