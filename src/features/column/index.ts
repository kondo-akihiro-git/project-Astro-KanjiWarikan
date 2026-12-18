import { GLOBAL_SLUGS, hasSlug, type Lang } from '../../i18n';
import { PACKS } from './packs';
import { ARTICLES_JA } from './articles.ja';
import { ARTICLES_EN } from './articles.en';
import { ARTICLES_KO } from './articles.ko';
import { ARTICLES_ZH } from './articles.zh';
import type { Article, ColUI, Translation } from './types';
import { JA_B1 } from './b1/ja';
import { EN_B1 } from './b1/en';
import { KO_B1 } from './b1/ko';
import { ZH_B1 } from './b1/zh';
import { JA_B2 } from './b2/ja';
import { EN_B2 } from './b2/en';
import { KO_B2 } from './b2/ko';
import { ZH_B2 } from './b2/zh';
import { JA_B3 } from './b3/ja';
import { EN_B3 } from './b3/en';
import { KO_B3 } from './b3/ko';
import { ZH_B3 } from './b3/zh';
import { EXTRA } from './extras';
import { extraFigure, figure, type FigId, type Figure } from './figures';

/** 図のキー: 既存の図(FigId)か、extras.ts の追加図 */
export function anyFigure(key: string, lang: Lang): Figure {
  const e = EXTRA[key];
  return e ? extraFigure(e, lang, key) : figure(key as FigId, lang);
}

export const UPDATED = '2026-12-09';
/** 記事ごとの「調べた日」。第2弾の記事は書いた日 */
export const checkedOn = (slug: string) => ([...JA_B1, ...JA_B2, ...JA_B3].some((a) => a.slug === slug) ? '2026-12-18' : UPDATED);
const JA_ALL: Article[] = [...ARTICLES_JA, ...JA_B1, ...JA_B2, ...JA_B3];
export const SLUGS = JA_ALL.map((a) => a.slug);
export { GLOBAL_SLUGS };

/** 関連記事(slugのみ。見出しは各言語の記事から取る) */
export const RELATED: Record<string, string[]> = {
  'keisha-warikan': ['joshi-futan', 'kaihi-takasugi', 'warikan-rekishi'],
  'bonenkai-kaihi': ['bonenkai-zeikin', 'otoshi-seki-ryo', 'nomanai-hito'],
  'kanji-shukin-tips': ['keisha-warikan', 'cashless-hiritsu', 'nomanai-hito'],
  'joshi-futan': ['keisha-warikan', 'sekai-warikan', 'nomanai-hito'],
  'bonenkai-zeikin': ['bonenkai-kaihi', 'otoshi-seki-ryo', 'kanji-shukin-tips'],
  'otoshi-seki-ryo': ['bonenkai-kaihi', 'bonenkai-zeikin', 'kanji-shukin-tips'],
  'sekai-warikan': ['going-dutch', 'warikan-rekishi', 'joshi-futan'],
  'going-dutch': ['sekai-warikan', 'warikan-rekishi', 'keisha-warikan'],
  'warikan-rekishi': ['going-dutch', 'sekai-warikan', 'keisha-warikan'],
  'nomanai-hito': ['keisha-warikan', 'jun-arukoru', 'kanji-shukin-tips'],
  'enkai-cancel': ['bonenkai-kaihi', 'otoshi-seki-ryo', 'kanji-shukin-tips'],
  'kakaku-hyoji': ['otoshi-seki-ryo', 'bonenkai-zeikin', 'bonenkai-kaihi'],
  'jun-arukoru': ['nomanai-hito', 'bonenkai-kaihi', 'sekai-warikan'],
  'cashless-hiritsu': ['kanji-shukin-tips', 'kouka-20mai', 'sekai-warikan'],
  'kouka-20mai': ['kanji-shukin-tips', 'cashless-hiritsu', 'hasuu-shori'],
  'hasuu-shori': ['kakaku-hyoji', 'kouka-20mai', 'kousei-haibun'],
  'kousei-haibun': ['keisha-warikan', 'hasuu-shori', 'joshi-futan'],
  'drive-warikan': ['keisha-warikan', 'kanji-shukin-tips', 'tatekae-jikou'],
  'tatekae-jikou': ['kanji-shukin-tips', 'enkai-cancel', 'drive-warikan'],
  'seinen-20sai': ['nomanai-hito', 'jun-arukoru', 'bonenkai-kaihi'],
  'kaihi-takasugi': ['joshi-futan', 'keisha-warikan', 'bonenkai-kaihi'],
  'shinshihei-shukin': ['kouka-20mai', 'cashless-hiritsu', 'kanji-shukin-tips'],
  'ryoshusho-inshi': ['bonenkai-zeikin', 'kaisha-nomikai-1man', 'tatekae-jikou'],
  'kaisha-nomikai-1man': ['ryoshusho-inshi', 'bonenkai-zeikin', 'bonenkai-kaihi'],
  'insyu-shuhensha': ['kyusei-alcohol', 'nomanai-hito', 'seinen-20sai'],
  'kyusei-alcohol': ['insyu-shuhensha', 'jun-arukoru', 'nomanai-hito'],
  'tabenokoshi-3010': ['enkai-cancel', 'bonenkai-kaihi', 'kanji-shukin-tips'],
  'wbgt-event': ['bbq-shokuchudoku', 'enkai-cancel', 'tabenokoshi-3010'],
  'bbq-shokuchudoku': ['wbgt-event', 'allergy-kanji', 'tabenokoshi-3010'],
  'invoice-ryoshusho': ['ryoshusho-inshi', 'kaisha-nomikai-1man', 'bonenkai-zeikin'],
  'allergy-kanji': ['bbq-shokuchudoku', 'nomanai-hito', 'kanji-shukin-tips'],
};

const TR: Partial<Record<Lang, Translation[]>> = { en: [...ARTICLES_EN, ...EN_B1, ...EN_B2, ...EN_B3], ko: [...ARTICLES_KO, ...KO_B1, ...KO_B2, ...KO_B3], zh: [...ARTICLES_ZH, ...ZH_B1, ...ZH_B2, ...ZH_B3] };

const need = <T,>(v: T | undefined, lang: Lang, what: string): T => { if (v === undefined) throw new Error(`column: ${what} がありません(${lang})`); return v; };
export const uiOf = (lang: Lang): ColUI => (lang in UI_CORE ? UI_CORE[lang as Core] : need(PACKS[lang]?.ui, lang, 'ui'));
export const toolFaqOf = (lang: Lang) => (lang in TOOL_FAQ_CORE ? TOOL_FAQ_CORE[lang as Core] : need(PACKS[lang]?.toolFaq, lang, 'toolFaq'));
/** その言語にある記事のslug(元の4言語は全部、追加言語は GLOBAL_SLUGS) */
export const slugsFor = (lang: Lang) => SLUGS.filter((s) => hasSlug(lang, s));
/** 英語で書かれた出典に付ける注記(日本語以外のページでは日本語の出典に付けるのは各訳の題名側) */
const SRC_NOTE_JA = '(英語)';

export function getArticles(lang: Lang): Article[] {
  if (lang === 'ja') return JA_ALL.map((a) => ({ ...a, sources: a.sources.map((s) => (s.en ? { ...s, t: s.t + SRC_NOTE_JA } : s)) }));
  const tr = TR[lang] ?? need(PACKS[lang], lang, 'pack').articles;
  const want = slugsFor(lang);
  if (tr.length !== want.length) throw new Error(`column ${lang}: 記事の数が ${tr.length} 本(必要 ${want.length} 本)`);
  return want.map((slug, i) => {
    const ja = JA_ALL.find((a) => a.slug === slug)!;
    const t = tr[i];
    if (!t || t.slug !== slug) throw new Error(`column ${lang}: slug mismatch at ${i} (${slug})`);
    if (t.sources.length !== ja.sources.length) throw new Error(`column ${lang}/${slug}: sources count`);
    if (t.sections.length !== ja.sections.length) throw new Error(`column ${lang}/${slug}: sections count`);
    return { ...t, fig: ja.fig, sections: t.sections.map((s, k) => ({ ...s, fig: ja.sections[k]!.fig })), sources: ja.sources.map((s, k) => ({ t: t.sources[k]!, u: s.u, en: s.en })) };
  });
}

export const shortTitle = (t: string) => t.split('｜')[0];
/** <title>用。長い題名(検索結果で切れる)は、最初の区切り(｜ : ： —)までに縮める。縮めすぎる(15字未満)ときはそのまま */
export const seoTitle = (t: string) => {
  if (t.length <= 60) return t;
  const head = t.split(/｜|: |：| — /)[0]!.trim();
  return head.length >= 15 ? head : t;
};

type Core = 'ja' | 'en' | 'ko' | 'zh';
const UI_CORE: Record<Core, ColUI> = {
  ja: {
    brand: '幹事ワリカン', crumbHome: '幹事ワリカン', crumbCol: '解説記事', crumbLabel: 'パンくず',
    tips: '知っておきたいこと', faq: 'よくある質問', src: '出典・参考', more: 'あわせて読みたい', use: '計算ツールを使う', all: '記事の一覧', read: '記事を読む',
    checked: (d) => `調べた日: ${d}。数字や制度は変わることがあります。税金や法律のことは、専門家や公式の資料でも確認してください。図はこのサイトで作ったものです。`,
    idxTitle: '幹事のための解説記事', idxDesc: '傾斜割り勘、忘年会の飲み会代と税金、お通し、世界の割り勘文化など、幹事に役立つ解説記事の一覧です。出典つき。',
    idxLead: '調べた出典を、各記事の最後に載せています。決め方の一例です。参加者と話し合って決めてください。',
    faqTitle: 'よくある質問（幹事の割り勘・集金）', faqDesc: '幹事ワリカンの使い方と、割り勘・集金・お通し・取消料などのよくある質問をまとめました。各記事に出典つき。',
    faqLead: '幹事の割り勘や集金でよくある質問をまとめました。詳しくは各記事を読んでください。', faqLink: 'くわしい記事', faqTool: 'このツールについて', faqBy: '記事ごとの質問',
    related: '関連', footer: '解説記事・よくある質問',
  },
  en: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Articles', crumbLabel: 'Breadcrumb',
    tips: 'Good to know', faq: 'FAQ', src: 'Sources', more: 'Related articles', use: 'Open the calculator', all: 'All articles', read: 'Read the article',
    checked: (d) => `Checked on ${d}. Figures and rules can change. For tax or legal matters, please also check with an expert or an official source. The diagrams were made for this site.`,
    idxTitle: 'Guides for event organizers', idxDesc: 'Guides for organizers: tiered bill splitting, party fees and taxes in Japan, otoshi and cover charges, and how people split bills around the world. With sources.',
    idxLead: 'Sources are listed at the end of each article. These are examples, not rules. Please decide together with your group.', 
    faqTitle: 'FAQ: splitting the bill and collecting money', faqDesc: 'Answers to common questions about splitting bills, collecting money, otoshi charges and cancellation fees, plus how to use Kanji Warikan. Sources in each article.',
    faqLead: 'Common questions from organizers about splitting bills and collecting money. See each article for details.', faqLink: 'Read more', faqTool: 'About this tool', faqBy: 'Questions from each article',
    related: 'Related', footer: 'Articles & FAQ',
  },
  ko: {
    brand: '간사 더치페이', crumbHome: '간사 더치페이', crumbCol: '해설 기사', crumbLabel: '현재 위치',
    tips: '알아 두면 좋은 점', faq: '자주 묻는 질문', src: '출처·참고', more: '함께 읽기', use: '계산 도구 사용하기', all: '기사 목록', read: '기사 읽기',
    checked: (d) => `확인한 날: ${d}. 숫자나 제도는 바뀔 수 있습니다. 세금과 법률은 전문가나 공식 자료도 확인하세요. 그림은 이 사이트에서 만들었습니다.`,
    idxTitle: '간사를 위한 해설 기사', idxDesc: '차등 더치페이, 송년회 회비와 세금, 오토시, 세계의 더치페이 문화 등 간사에게 도움이 되는 해설 기사 목록입니다. 출처 포함.',
    idxLead: '조사한 출처를 각 기사 끝에 실었습니다. 정하는 방법의 한 예입니다. 참가자와 의논해서 정하세요.',
    faqTitle: '자주 묻는 질문(간사의 더치페이·회비 걷기)', faqDesc: '간사 더치페이 사용법과 더치페이·회비 걷기·오토시·취소 수수료 등 자주 묻는 질문을 모았습니다. 각 기사에 출처가 있습니다.',
    faqLead: '간사의 더치페이와 회비 걷기에서 자주 나오는 질문을 모았습니다. 자세한 내용은 각 기사를 읽어 보세요.', faqLink: '자세한 기사', faqTool: '이 도구에 대해', faqBy: '기사별 질문',
    related: '관련', footer: '해설 기사·자주 묻는 질문',
  },
  zh: {
    brand: '组织者AA计算器', crumbHome: '组织者AA计算器', crumbCol: '解说文章', crumbLabel: '当前位置',
    tips: '值得了解', faq: '常见问题', src: '来源·参考', more: '相关阅读', use: '使用计算工具', all: '文章列表', read: '阅读文章',
    checked: (d) => `确认日期：${d}。数字和制度可能会变。税务和法律问题，请再向专家或官方资料确认。图是本网站制作的。`,
    idxTitle: '写给组织者的解说文章', idxDesc: '差额AA制、年会费用与税、开席小菜、世界各地的AA制文化等，对组织者有用的解说文章列表。附来源。',
    idxLead: '查阅的来源列在每篇文章末尾。这只是确定方式的一个例子，请和参加者商量后决定。',
    faqTitle: '常见问题（组织者的AA制·收钱）', faqDesc: '整理了本工具的用法，以及AA制、收钱、开席小菜、取消费等常见问题。每篇文章都附来源。',
    faqLead: '整理了组织者在AA制和收钱时常见的问题。详细请看各篇文章。', faqLink: '详细文章', faqTool: '关于本工具', faqBy: '各篇文章的问题',
    related: '相关', footer: '解说文章·常见问题',
  },
};

/** ツールについてのよくある質問(全言語) */
const TOOL_FAQ_CORE: Record<Core, { q: string; a: string }[]> = {
  ja: [
    { q: '幹事ワリカンは無料で使えますか？', a: 'はい、無料で使えます。' },
    { q: 'どんな計算ができますか？', a: '参加者ごとに払う金額を変える「傾斜割り勘」の計算ができます。幹事の割引や、100円単位の切り上げなどに対応しています。' },
    { q: '計算の結果はそのまま使えますか？', a: '決め方の一例です。割引の額や余りの扱いは、参加者と話し合って決めてください。' },
  ],
  en: [
    { q: 'Is Kanji Warikan free to use?', a: 'Yes, it is free.' },
    { q: 'What can it calculate?', a: 'It calculates tiered bill splitting, where each person pays a different amount. It supports an organizer discount and rounding up to the nearest 100 yen.' },
    { q: 'Can I use the result as it is?', a: 'It shows one example of how to split. Please agree on the discount and on what to do with any leftover money with your group.' },
  ],
  ko: [
    { q: '간사 더치페이는 무료로 쓸 수 있나요?', a: '네, 무료로 쓸 수 있습니다.' },
    { q: '어떤 계산을 할 수 있나요?', a: '참가자마다 내는 금액을 다르게 하는 「차등 더치페이」를 계산할 수 있습니다. 간사 할인과 100엔 단위 올림 등에 대응합니다.' },
    { q: '계산 결과를 그대로 써도 되나요?', a: '정하는 방법의 한 예입니다. 할인액과 남은 돈의 처리는 참가자와 의논해서 정하세요.' },
  ],
  zh: [
    { q: '组织者AA计算器可以免费使用吗？', a: '可以，免费使用。' },
    { q: '能计算什么？', a: '可以计算让每个人付不同金额的「差额AA制」。支持组织者优惠和按100日元向上取整等。' },
    { q: '计算结果可以直接使用吗？', a: '这只是确定方式的一个例子。优惠金额和余额的处理，请和参加者商量后决定。' },
  ],
};
