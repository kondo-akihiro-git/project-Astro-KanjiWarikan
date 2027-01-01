import type { Env } from './types';
import { advice, clip, delta } from './text';
import type { Advice } from './text';
import { ARTICLES_JA } from '../../src/features/column/articles.ja';
import { JA_B1 } from '../../src/features/column/b1/ja';
import { JA_B3 } from '../../src/features/column/b3/ja';
import { JA_B4 } from '../../src/features/column/b4/ja';

// 週次メールの「幹事ワリカン」の欄と、管理画面のまとめ。数字は「集計から外した端末」を含まない(measure.ts / track.ts)。
const DAY = 86400;
const jst = (sec: number) => new Date((sec + 9 * 3600) * 1000).toISOString().slice(0, 10);
interface Row { n: number; d: number }

const COLUMN_TITLES = new Map([...ARTICLES_JA, ...JA_B1, ...JA_B3, ...JA_B4].map((a) => [a.slug, a.title.split(/[｜?？]/)[0]!]));
const PAGES: Record<string, string> = {
  '/': '割り勘の計算画面', '/about/': 'サイトの説明', '/faq/': 'よくある質問', '/contact/': 'お問い合わせ',
  '/privacy/': '個人情報の扱い', '/terms/': '利用規約', '/account/': 'アカウント', '/guide/': '使い方ガイド',
  '/guide/calculation/': '計算方法の解説', '/guide/tips/': '幹事のコツ', '/column/': 'コラム一覧',
};
/** 内部のアドレスを、読んで分かる名前にする */
export function pageName(path: string): string {
  const p = path.endsWith('/') ? path : `${path}/`;
  const lang = /^\/(en|zh|ko)(?=\/)/.exec(p)?.[1];
  const base = lang ? p.slice(lang.length + 1) : p;
  const name = PAGES[base] ?? (base.startsWith('/column/') ? `記事「${COLUMN_TITLES.get(base.split('/')[2]!) ?? '解説記事'}」` : 'その他のページ');
  return lang ? `${{ en: '英語', zh: '中国語', ko: '韓国語' }[lang as 'en' | 'zh' | 'ko']}版 ${name}` : name;
}
export function refName(k: string): string {
  if (k === '直接・ブックマーク・アプリ内') return '直接アクセス';
  if (/(^|\.)google\./.test(k)) return 'Google検索';
  if (/(^|\.)bing\./.test(k)) return 'Bing検索';
  if (/(^|\.)yahoo\./.test(k)) return 'Yahoo検索';
  if (/(^|\.)duckduckgo\./.test(k)) return 'DuckDuckGo検索';
  if (k.includes('kanji-warikan')) return 'サイト内の移動';
  return k;
}
export function countryName(code: string): string {
  if (code === 'US') return 'アメリカ';
  if (!/^[A-Z]{2}$/.test(code)) return '不明';
  return new Intl.DisplayNames(['ja'], { type: 'region' }).of(code) ?? '不明';
}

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

  // 分析と次の打ち手(簡単なルール)。急ぐものから並べる
  const found: Advice[] = [];
  const fromSearch = refs.filter((r) => /google|bing|yahoo|duckduckgo/.test(r.k)).reduce((a, r) => a + r.n, 0);
  if (e5 > 0) found.push({ why: `サーバーエラー${e5}回`, todo: 'ログを調べて直す' });
  if (v.n > 0 && fromSearch === 0) found.push({ why: '検索から来た人がいない', todo: '検索への登録状況を確認' });
  if (v.d < 10) found.push({ why: '閲覧がまだ少ない', todo: '検索向けの記事を増やす' });
  if (v.d >= 10 && c.d / v.d < 0.3) found.push({ why: '計算する人が3割未満', todo: '入力欄を簡単にする' });
  if (c.d >= 10 && reg.n === 0) found.push({ why: '新規登録が0人', todo: '登録の利点を画面に出す' });
  const hints = found.length ? found.map((a) => `${a.why}→${a.todo}`) : ['大きな問題はありません'];

  const top3 = (title: string, l: Array<{ k: string; n: number }>, name: (k: string) => string) => {
    const m = new Map<string, number>();
    for (const x of l) m.set(name(x.k), (m.get(name(x.k)) ?? 0) + x.n);
    const rows = [...m].sort((a, b) => b[1] - a[1]).slice(0, 3);
    return [title, ...(rows.length ? rows.map(([k, n], i) => ` ${i + 1}. ${k}:${n}回`) : [' まだなし'])];
  };
  const dev = (k: string) => devs.find((d) => d.k === k)?.n ?? 0;
  const text = [
    `システム状態:${e5 ? `エラー${e5}回` : '問題なし'}`,
    `サイト閲覧:${v.n}回(${v.d}台)${delta(v.n, vp.n)}`,
    `割り勘の計算:${c.n}回(${c.d}台)${delta(c.n, cp.n)}`,
    `新規登録:${reg.n}人${delta(reg.n, regp.n)}`,
    `保存された飲み会:${sv.n}件`,
    `リンクのクリック:${cl.n}回`,
    ...top3('よく見られたページ', pages, pageName),
    ...top3('どこから来たか', refs, refName),
    `端末:スマホ${dev('スマホ')}回/PC${dev('PC')}回`,
    ...top3('アクセス元の国', ctry, countryName),
    ...advice(found),
  ].map((l) => clip(l)).join('\n');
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
