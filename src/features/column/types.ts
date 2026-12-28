
export interface Src { t: string; u: string; en?: boolean }
export interface Article {
  slug: string; title: string; description: string; lead: string; fig: string;
  sections: { h: string; p: string[]; fig?: string }[]; tips: { h: string; p: string }[];
  faq: { q: string; a: string }[]; sources: Src[];
}
/** 翻訳版: slug・図・出典のURLは日本語版から引き継ぐ。sources は日本語版と同じ順の題名だけ。 */
export interface Translation {
  slug: string; title: string; description: string; lead: string;
  sections: { h: string; p: string[] }[]; tips: { h: string; p: string }[];
  faq: { q: string; a: string }[]; sources: string[];
}

export type S = string[];
export interface ColUI {
  brand: string; crumbHome: string; crumbCol: string; crumbLabel: string;
  tips: string; faq: string; src: string; more: string; use: string; all: string; read: string;
  checked: (d: string) => string;
  idxTitle: string; idxDesc: string; idxLead: string;
  faqTitle: string; faqDesc: string; faqLead: string; faqTool: string; faqBy: string;
  related: string; footer: string;
}
/** 追加言語の解説記事まわり一式。記事は GLOBAL_SLUGS の10本、図の文字は使う図だけ。 */
export interface LangPack {
  articles: Translation[];
  ui: ColUI;
  toolFaq: { q: string; a: string }[];
  /** 使い方ページ・計算方法ページなど、画面の文言(英語を土台に上書き) */
  dict: Pick<import('../../i18n').Dict, 'guidePage' | 'calcPage' | 'warnMore'> & { nav: Pick<import('../../i18n').Dict['nav'], 'guide' | 'calc'> };
  /** 使い方ページ下の記事リンク [slug, 見出し]。記事を公開していない間は使わない */
  links: [string, string][];
  /** 既存の図(FigId)の文字 */
  fig: Record<string, S>;
  /** 記事内の追加図(slug#n)の文字 */
  extra: Record<string, S>;
}
