/** 元から全記事(21本)がある言語 */
export const CORE_ART = ['ja', 'en', 'ko', 'zh'] as const;
/** 解説記事(と図・使い方・FAQ)がある言語。追加の言語は、記事・図・FAQがそろい自己レビューを終えたものから足す */
export const ARTICLE_LANGS = ['ja', 'en', 'ko', 'zh', 'es', 'pt', 'fr', 'de', 'id', 'vi', 'th', 'hi', 'ru', 'tr', 'it', 'pl', 'ms', 'fil', 'zh-tw', 'ar'] as const;
/** 追加の言語に載せる記事: 日本の制度や硬貨に依存せず、どの国の読者にも役立つ12本 */
export const GLOBAL_SLUGS = ['keisha-warikan', 'joshi-futan', 'sekai-warikan', 'going-dutch', 'warikan-rekishi', 'nomanai-hito', 'jun-arukoru', 'kanji-shukin-tips', 'kousei-haibun', 'kaihi-takasugi'] as const;
export const hasSlug = (lang: Lang, slug: string) => (CORE_ART as readonly string[]).includes(lang) || (GLOBAL_SLUGS as readonly string[]).includes(slug);

/** 画面(計算・使い方・計算方法)がある言語。URLは ja が `/`、ほかは `/<lang>/` */
export const LANGS = [...CORE_ART, 'zh-tw', 'id', 'vi', 'th', 'ms', 'fil', 'hi', 'es', 'pt', 'fr', 'de', 'ru', 'tr', 'it', 'pl', 'ar'] as const;
export type Lang = (typeof LANGS)[number];
export type ArtLang = Lang;
export const NEW_LANGS = LANGS.filter((l) => !(ARTICLE_LANGS as readonly string[]).includes(l));

export const HTML_LANG: Record<Lang, string> = {
  ja: 'ja', en: 'en', ko: 'ko', zh: 'zh-Hans', 'zh-tw': 'zh-Hant', id: 'id', vi: 'vi', th: 'th', ms: 'ms', fil: 'fil', hi: 'hi', es: 'es', pt: 'pt', fr: 'fr', de: 'de', ru: 'ru', tr: 'tr', it: 'it', pl: 'pl', ar: 'ar',
};
export const LANG_NAME: Record<Lang, string> = {
  ja: '日本語', en: 'English', ko: '한국어', zh: '简体中文', 'zh-tw': '繁體中文', id: 'Bahasa Indonesia', vi: 'Tiếng Việt', th: 'ไทย', ms: 'Bahasa Melayu', fil: 'Filipino', hi: 'हिन्दी', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch', ru: 'Русский', tr: 'Türkçe', it: 'Italiano', pl: 'Polski', ar: 'العربية',
};
/** 切替の先頭に常に出す言語(固定) */
/** 右から左に書く言語 */
export const RTL: readonly Lang[] = ['ar'];
export const CORE_LANGS: readonly Lang[] = ['en', 'ja', 'zh', 'ko'];
/** 運営者情報・お問い合わせ・プライバシー・利用規約(ja/en/ko/zh だけ) */
export const TRUST_PATHS = ['/about/', '/contact/', '/privacy/', '/terms/'];
/** そのパスのページがある言語(解説記事・FAQは記事のある言語だけ) */
export const langsFor = (path: string): readonly Lang[] => {
  const m = /^\/column\/([^/]+)\/$/.exec(path);
  if (m) return (ARTICLE_LANGS as readonly Lang[]).filter((l) => hasSlug(l, m[1]!));
  if (TRUST_PATHS.includes(path)) return LANGS;
  return /^\/(column|faq|guide)\//.test(path) ? ARTICLE_LANGS : LANGS;
};

/** 検索と広告の対象にする言語。ほかの言語のページは今までどおり見られるが、noindex・広告コードなし・サイトマップ外にする。
 *  翻訳は独自の内容を増やさず、AdSense の「有用性の低いコンテンツ」の原因になりうるため(docs/DECISIONS.md)。 */
export const INDEX_LANGS: readonly Lang[] = ['ja'];
/** 割り勘・集金から離れ、公的資料の要約が中心の記事。読めるが、検索と広告の対象にしない */
export const NOINDEX_SLUGS: readonly string[] = ['wbgt-event', 'bbq-shokuchudoku', 'allergy-kanji', 'kyusei-alcohol', 'insyu-shuhensha'];
export const isIndexed = (lang: Lang, path: string) => INDEX_LANGS.includes(lang) && !NOINDEX_SLUGS.some((s) => path === `/column/${s}/`);

export interface Dict {
  brand: string;
  title: string;
  description: string;
  lead: string;
  cur: string; // 通貨記号
  defaultUnit: number;
  profitChips: number[];
  demo: { expense: number; people: number; organizers: number; discount: number; profit: number };
  expense: string; expensePh: string; unit: string;
  people: string; org: string; peopleDec: string; peopleInc: string; orgDec: string; orgInc: string;
  profit: string; modeEach: string; modeTotal: string; profitPh: string; profitAria: string;
  discount: string; d30: string; d50: string; d70: string; d100: string; dPh: string; d0: string; lastLine: string; dAria: string;
  calc: string;
  guest: string; organizer: string;
  base: string; collected: string; cost: string; profitAll: string; profitEach: string; target: string;
  history: string; last: string; histTitle: string; histEmpty: string; histClear: string; close: string; histLine: string;
  w: [string, string, string, string, string];
  w3x: string;
  warnMore: string;
  feat: { h: string; items: Array<[string, string]>; sampleH?: string };
  err: Record<string, string>;
  nav: { guide: string; calc: string; tips: string; about: string; privacy: string; terms: string; contact: string; jaOnly: string };
  intro: { h: string; p: string };
  menu: { lang: string; cur: string; nearby: string; all: string; moreCur: string };
  guidePage: GuideText;
  calcPage: CalcPageText;
}

export interface GuideText {
  title: string; description: string; h1: string; lead: string;
  pins: [string, string, string, string, string, string];
  tryIt: string; done: string;
  /** 吹き出しの [手順, 前へ, 次へ]。省略時は組み込みの4言語 */
  nav?: [string, string, string];
}
export interface CalcPageText {
  title: string; description: string; h1: string; lead: string;
  stepsH: string; steps: [string, string, string, string];
  legend: { cost: string; profit: string; guest: string; org: string };
  resultH?: string; resultLabels?: [string, string, string];
  exH: string; exIntro: string; barCaption: string; exRows: string[];
  noteH: string; notes: string[];
}

export const localePath = (lang: Lang, path: string) => (lang === 'ja' ? path : `/${lang}${path}`);

export function fmt(d: Pick<Dict, 'cur'>, n: number): string {
  return d.cur + n.toLocaleString('en-US');
}
