import type { Env } from './types';

// 週次レポート(管理者あて)。数字は「集計から外した端末」を含まない(measure.ts / track.ts)。
const DAY = 86400;
const jst = (sec: number) => new Date((sec + 9 * 3600) * 1000).toISOString().slice(0, 10);
interface Row { n: number; d: number }

async function count(env: Env, type: string, from: number, to: number): Promise<Row> {
  const r = await env.DB.prepare('SELECT COUNT(*) AS n, COUNT(DISTINCT anon) AS d FROM logs WHERE type = ? AND at >= ? AND at < ?')
    .bind(type, from, to).first<Row>();
  return { n: r?.n ?? 0, d: r?.d ?? 0 };
}
const diff = (a: number, b: number) => (b === 0 ? (a === 0 ? '±0' : `+${a}`) : `${a >= b ? '+' : ''}${a - b}`);

export interface Report {
  text: string; views: number; calcs: number;
  /** 管理画面で見せる形(まず見る数字・気づき・内訳) */
  key: Array<{ label: string; value: string; diff: string }>;
  hints: string[];
  lists: Array<{ label: string; items: Array<{ k: string; n: number }> }>;
  range: string;
}

export async function weeklyReport(env: Env, now = Math.floor(Date.now() / 1000)): Promise<Report> {
  const w0 = now - 7 * DAY, w1 = now - 14 * DAY;
  const [v, vp, c, cp, reg, regp, sv, cl] = await Promise.all([
    count(env, 'view', w0, now), count(env, 'view', w1, w0), count(env, 'calc', w0, now), count(env, 'calc', w1, w0),
    count(env, 'register', w0, now), count(env, 'register', w1, w0), count(env, 'event_save', w0, now), count(env, 'click', w0, now),
  ]);
  const top = async (sql: string) => ((await env.DB.prepare(sql).bind(w0).all<{ k: string; n: number }>()).results ?? []);
  const pages = await top("SELECT path AS k, COUNT(*) AS n FROM logs WHERE type='view' AND at >= ? GROUP BY path ORDER BY n DESC LIMIT 5");
  const refs = await top("SELECT CASE WHEN substr(meta,1,instr(meta,'|')-1) = '' THEN '直接・ブックマーク・アプリ内' ELSE substr(meta,1,instr(meta,'|')-1) END AS k, COUNT(*) AS n FROM logs WHERE type='view' AND at >= ? GROUP BY k ORDER BY n DESC LIMIT 5");
  const devs = await top("SELECT CASE WHEN meta LIKE '%|m' THEN 'スマホ' ELSE 'PC' END AS k, COUNT(*) AS n FROM logs WHERE type='view' AND at >= ? GROUP BY k ORDER BY n DESC");
  const ctry = await top("SELECT COALESCE(country,'不明') AS k, COUNT(*) AS n FROM reqlog WHERE at >= ? GROUP BY k ORDER BY n DESC LIMIT 5");
  const e5 = (await env.DB.prepare('SELECT COUNT(*) AS n FROM reqlog WHERE at >= ? AND status >= 500').bind(w0).first<{ n: number }>())?.n ?? 0;

  // 数字から言える気づき(簡単なルール)。くわしい分析は Claude に「週次レポートを分析して」と頼む
  const hints: string[] = [];
  const fromSearch = refs.filter((r) => /google|bing|yahoo|duckduckgo/.test(r.k)).reduce((a, r) => a + r.n, 0);
  if (v.d < 10) hints.push('閲覧はまだ少なめ。SNSや知人への紹介が近道');
  if (v.n > 0 && fromSearch === 0) hints.push('検索からの流入なし。Search Consoleを確認');
  if (v.d >= 10 && c.d / v.d < 0.3) hints.push('計算まで進む人が3割未満。入力欄を見直す');
  if (c.d >= 10 && reg.n === 0) hints.push('登録がまだ0人。記録の便利さを伝える');
  if (e5 > 0) hints.push(`サイトのエラー${e5}回。「アクセス」タブを確認`);
  if (!hints.length) hints.push('大きな問題はありません');

  // メール本文(スマホで折り返さず1画面に収まる短い文。記号はなるべく使わない)
  const md = (sec: number) => { const [, m, d] = jst(sec).split('-'); return `${Number(m)}月${Number(d)}日`; };
  const change = (a: number, b: number, unit: string) => (a === b ? '前週と同じです' : a > b ? `前週より${a - b}${unit}増えました` : `前週より${b - a}${unit}減りました`);
  const top3 = (l: Array<{ k: string; n: number }>) => (l.length ? l.slice(0, 3).map((x) => `${x.k}が${x.n}回`).join('、') : 'まだありません');
  const text = [
    '幹事ワリカン 週次レポート',
    `${md(now - 7 * DAY)}から${md(now)}までの様子です。`,
    '自分の端末は数えていません。',
    '',
    `閲覧は${v.n}回、${v.d}台でした。`,
    `${change(v.d, vp.d, '台')}。`,
    `計算は${c.n}回、${c.d}台でした。`,
    `${change(c.d, cp.d, '台')}。`,
    `新規登録は${reg.n}人でした。`,
    `${change(reg.n, regp.n, '人')}。`,
    `記録は${sv.n}件でした。`,
    `リンクのクリックは${cl.n}回でした。`,
    `サイトのエラーは${e5}回でした。`,
    '',
    'よく見られたページは次の通りです。',
    `${top3(pages)}。`,
    '来た元は次の通りです。',
    `${top3(refs)}。`,
    '端末は次の通りです。',
    `${top3(devs)}。`,
    'アクセスの多い国と地域は次の通りです。',
    `${top3(ctry)}。`,
    '',
    '気づき',
    ...hints.map((h) => h.replace(/。$/, '') + '。'),
    '',
    '管理画面はこちらです。',
    'https://kanji-warikan.pages.dev/admin/',
  ].join('\n');
  return {
    text, views: v.n, calcs: c.n, hints, range: `${jst(now - 7 * DAY)}〜${jst(now)}`,
    key: [
      { label: '見に来た人(端末)', value: `${v.d}台`, diff: diff(v.d, vp.d) },
      { label: '計算した人(端末)', value: `${c.d}台`, diff: diff(c.d, cp.d) },
      { label: '新規登録', value: `${reg.n}人`, diff: diff(reg.n, regp.n) },
      { label: 'サイトのエラー', value: `${e5}回`, diff: '' },
    ],
    lists: [
      { label: 'よく見られたページ', items: pages }, { label: 'どこから来たか', items: refs },
      { label: 'スマホ・PC', items: devs }, { label: '国・地域', items: ctry },
      { label: 'そのほか', items: [{ k: '計算の回数', n: c.n }, { k: '記録された飲み会', n: sv.n }, { k: 'リンクのクリック', n: cl.n }, { k: 'ページの表示回数', n: v.n }] },
    ],
  };
}
