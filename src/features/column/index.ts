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
import { JA_B3 } from './b3/ja';
import { EN_B3 } from './b3/en';
import { KO_B3 } from './b3/ko';
import { ZH_B3 } from './b3/zh';
import { JA_B4 } from './b4/ja';
import { EN_B4 } from './b4/en';
import { KO_B4 } from './b4/ko';
import { ZH_B4 } from './b4/zh';
import { EXTRA } from './extras';
import { extraFigure, figure, type FigId, type Figure } from './figures';

/** 図のキー: 既存の図(FigId)か、extras.ts の追加図 */
export function anyFigure(key: string, lang: Lang): Figure {
  const e = EXTRA[key];
  return e ? extraFigure(e, lang, key) : figure(key as FigId, lang);
}

export const UPDATED = '2026-12-09';
/** 記事ごとの「調べた日」。第2弾の記事は書いた日 */
export const checkedOn = (slug: string) => (JA_B4.some((a) => a.slug === slug) ? '2026-12-28' : [...JA_B1, ...JA_B3].some((a) => a.slug === slug) ? '2026-12-18' : UPDATED);
const JA_ALL: Article[] = [...ARTICLES_JA, ...JA_B1, ...JA_B3, ...JA_B4];
export const SLUGS = JA_ALL.map((a) => a.slug);
export { GLOBAL_SLUGS };

/** 関連記事(slugのみ。見出しは各言語の記事から取る) */
export const RELATED: Record<string, string[]> = {
  'keisha-warikan': ['joshi-futan', 'kaihi-takasugi', 'warikan-rekishi'],
  'bonenkai-kaihi': ['bonenkai-zeikin', 'otoshi-seki-ryo', 'nomanai-hito'],
  'kanji-shukin-tips': ['warikan-kizami', 'keisha-warikan', 'cashless-hiritsu'],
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
  'hasuu-shori': ['warikan-kizami', 'kakaku-hyoji', 'kousei-haibun'],
  'kousei-haibun': ['keisha-warikan', 'hasuu-shori', 'joshi-futan'],
  'drive-warikan': ['keisha-warikan', 'kanji-shukin-tips', 'tatekae-jikou'],
  'tatekae-jikou': ['kanji-shukin-tips', 'enkai-cancel', 'drive-warikan'],
  'seinen-20sai': ['nomanai-hito', 'jun-arukoru', 'bonenkai-kaihi'],
  'kaihi-takasugi': ['joshi-futan', 'keisha-warikan', 'bonenkai-kaihi'],
  'shinshihei-shukin': ['kouka-20mai', 'cashless-hiritsu', 'kanji-shukin-tips'],
  'ryoshusho-inshi': ['bonenkai-zeikin', 'invoice-ryoshusho', 'tatekae-jikou'],
  'invoice-ryoshusho': ['ryoshusho-inshi', 'bonenkai-zeikin', 'tatekae-jikou'],
  'warikan-kizami': ['hasuu-shori', 'kanji-shukin-tips', 'kaihi-takasugi'],
};

const TR: Partial<Record<Lang, Translation[]>> = { en: [...ARTICLES_EN, ...EN_B1, ...EN_B3, ...EN_B4], ko: [...ARTICLES_KO, ...KO_B1, ...KO_B3, ...KO_B4], zh: [...ARTICLES_ZH, ...ZH_B1, ...ZH_B3, ...ZH_B4] };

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
    faqTitle: 'よくある質問（幹事の割り勘・集金）', faqDesc: '幹事ワリカンの使い方、入力した金額の扱い、割引・利益・端数の決まりなど、計算ツールについての質問に答えます。集金やお通しなどの疑問は、答えのある記事へ案内します。',
    faqLead: '計算ツールについての質問と答えです。割り勘や集金そのものの疑問は、下の「記事ごとの質問」から、答えと出典のある記事を開いてください。', faqTool: 'このツールについて', faqBy: '記事ごとの質問',
    related: '関連', footer: '解説記事・よくある質問',
  },
  en: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Articles', crumbLabel: 'Breadcrumb',
    tips: 'Good to know', faq: 'FAQ', src: 'Sources', more: 'Related articles', use: 'Open the calculator', all: 'All articles', read: 'Read the article',
    checked: (d) => `Checked on ${d}. Figures and rules can change. For tax or legal matters, please also check with an expert or an official source. The diagrams were made for this site.`,
    idxTitle: 'Guides for event organizers', idxDesc: 'Guides for organizers: tiered bill splitting, party fees and taxes in Japan, otoshi and cover charges, and how people split bills around the world. With sources.',
    idxLead: 'Sources are listed at the end of each article. These are examples, not rules. Please decide together with your group.', 
    faqTitle: 'FAQ: splitting the bill and collecting money', faqDesc: 'Answers about the Kanji Warikan calculator: how amounts are rounded, what happens to the numbers you enter, and how discounts and profit work. Other questions link to the article that answers them.',
    faqLead: 'Questions about the calculator itself. For questions about splitting or collecting money, open the article with the answer and its sources from the list below.', faqTool: 'About this tool', faqBy: 'Questions from each article',
    related: 'Related', footer: 'Articles & FAQ',
  },
  ko: {
    brand: '간사 더치페이', crumbHome: '간사 더치페이', crumbCol: '해설 기사', crumbLabel: '현재 위치',
    tips: '알아 두면 좋은 점', faq: '자주 묻는 질문', src: '출처·참고', more: '함께 읽기', use: '계산 도구 사용하기', all: '기사 목록', read: '기사 읽기',
    checked: (d) => `확인한 날: ${d}. 숫자나 제도는 바뀔 수 있습니다. 세금과 법률은 전문가나 공식 자료도 확인하세요. 그림은 이 사이트에서 만들었습니다.`,
    idxTitle: '간사를 위한 해설 기사', idxDesc: '차등 더치페이, 송년회 회비와 세금, 오토시, 세계의 더치페이 문화 등 간사에게 도움이 되는 해설 기사 목록입니다. 출처 포함.',
    idxLead: '조사한 출처를 각 기사 끝에 실었습니다. 정하는 방법의 한 예입니다. 참가자와 의논해서 정하세요.',
    faqTitle: '자주 묻는 질문(간사의 더치페이·회비 걷기)', faqDesc: '간사 더치페이 계산기에 대한 질문에 답합니다. 입력한 금액의 처리, 할인·이익·올림 규칙 등을 설명하고, 그 밖의 질문은 답이 있는 기사로 안내합니다.',
    faqLead: '계산 도구에 대한 질문과 답입니다. 더치페이나 회비 걷기에 대한 질문은 아래 「기사별 질문」에서 답과 출처가 있는 기사를 열어 보세요.', faqTool: '이 도구에 대해', faqBy: '기사별 질문',
    related: '관련', footer: '해설 기사·자주 묻는 질문',
  },
  zh: {
    brand: '组织者AA计算器', crumbHome: '组织者AA计算器', crumbCol: '解说文章', crumbLabel: '当前位置',
    tips: '值得了解', faq: '常见问题', src: '来源·参考', more: '相关阅读', use: '使用计算工具', all: '文章列表', read: '阅读文章',
    checked: (d) => `确认日期：${d}。数字和制度可能会变。税务和法律问题，请再向专家或官方资料确认。图是本网站制作的。`,
    idxTitle: '写给组织者的解说文章', idxDesc: '差额AA制、年会费用与税、开席小菜、世界各地的AA制文化等，对组织者有用的解说文章列表。附来源。',
    idxLead: '查阅的来源列在每篇文章末尾。这只是确定方式的一个例子，请和参加者商量后决定。',
    faqTitle: '常见问题（组织者的AA制·收钱）', faqDesc: '解答关于本计算工具的问题：输入的金额如何处理，优惠、利润和取整的规则等。其他疑问会引导到有答案的文章。',
    faqLead: '这里是关于计算工具的问答。关于AA制和收钱的疑问，请从下面的「各篇文章的问题」打开附有答案和来源的文章。', faqTool: '关于本工具', faqBy: '各篇文章的问题',
    related: '相关', footer: '解说文章·常见问题',
  },
};

/** ツールについてのよくある質問。/faq/ に答えまで載せるのはこれだけで、記事の質問は記事だけに置く(同じ文章を2ページに載せない) */
const TOOL_FAQ_CORE: Record<Core, { q: string; a: string }[]> = {
  ja: [
    { q: '幹事ワリカンは無料で使えますか？', a: 'はい、無料です。計算だけなら登録もいりません。' },
    { q: '入力した金額や人数は、どこかに送られますか？', a: '計算は、お使いのスマホやパソコンの中だけで行います。金額や人数がサイトに送られるのは、登録してログインし、マイページへの記録や履歴の引き継ぎを使うときだけです。' },
    { q: '「基本料金の1.2倍」のような表示は何ですか？', a: '参加者1人の金額が「基本料金」の何倍かを示しています。基本料金は、費用を総人数で割り、金額のきざみで切り上げた額です。初めの設定では、1.2倍以上になると注意が出ます。1.2倍はこのサイトが決めた目安で、超えてはいけないという意味ではありません。' },
    { q: '参加者は切り上げで、幹事は切り捨てなのはなぜですか？', a: '集めたお金が費用より少なくならないようにするためと、幹事の割引を減らさないためです。幹事の分を切り捨てて足りなくなるときは、参加者の金額を1きざみ上げて計算し直します。' },
    { q: '入れた利益より、結果の利益が多いのはなぜですか？', a: '金額を100円単位などにそろえるためです。費用30,000円・10人・幹事1人が無料・利益3,000円なら、参加者は1人3,700円で、集まるお金は33,300円、利益は3,300円になります。' },
    { q: '上司だけ多めに払う計算はできますか？', a: '人ごとに倍率を変える入力欄はありません。上司の金額を先に決め、費用からその金額を引き、人数からも上司を引いて、残りを計算してください。早見表は「上司がお金を多めに払う割合」の記事にあります。' },
    { q: '何人まで計算できますか？', a: '幹事をふくめて2人から999人まで、費用は1億円までです。幹事は30人までで、全員を幹事にすることはできません。' },
    { q: '外国のお金でも計算できますか？', a: 'できます。画面の言語と通貨は別々に選べます。通貨を変えると、金額のきざみもその通貨に合わせて変わります。' },
    { q: '計算の結果はそのまま使えますか？', a: '決め方の一例です。割引の額や余りの使い道は、集める前に参加者へ伝えてください。' },
  ],
  en: [
    { q: 'Is Kanji Warikan free to use?', a: 'Yes. You do not need an account just to calculate.' },
    { q: 'Are the amounts I enter sent anywhere?', a: 'The calculation runs only on your phone or computer. Amounts and head counts are sent to the site only when you are signed in and use My Page records or history sync.' },
    { q: 'What does “1.2 times the basic share” mean?', a: 'It shows how many times the basic share each participant pays. The basic share is the total divided by all people, rounded up to the chosen step. By default, a notice appears at 1.2 times or more. That line is this site’s own guide, not a rule you must not cross.' },
    { q: 'Why are participants rounded up and organizers rounded down?', a: 'So that the money collected never falls below the bill, and the organizer’s discount is not reduced. If rounding the organizer down leaves a gap, the participants’ price goes up one step and is recalculated.' },
    { q: 'Why is the profit in the result larger than the one I entered?', a: 'Because prices are aligned to a step such as 100 yen. With a 30,000 yen bill, 10 people, one free organizer and a 3,000 yen profit, participants pay 3,700 yen, 33,300 yen is collected and the profit is 3,300 yen.' },
    { q: 'Can I make only the boss pay more?', a: 'There is no field for a different ratio per person. Decide the boss’s amount first, subtract it from the bill, subtract the boss from the head count, and calculate the rest. The article “When the boss pays more” has a table.' },
    { q: 'How many people can it handle?', a: 'From 2 to 999 people including organizers, with a bill of up to 100 million. There can be up to 30 organizers, and not everyone can be an organizer.' },
    { q: 'Can I use other currencies?', a: 'Yes. Language and currency are chosen separately. Changing the currency also changes the rounding steps.' },
    { q: 'Can I use the result as it is?', a: 'It is one example of how to split. Tell your group about the discount and what happens to the leftover before you collect.' },
  ],
  ko: [
    { q: '간사 더치페이는 무료로 쓸 수 있나요?', a: '네, 무료입니다. 계산만 한다면 가입도 필요 없습니다.' },
    { q: '입력한 금액이나 인원은 어딘가로 전송되나요?', a: '계산은 사용하는 휴대폰이나 컴퓨터 안에서만 이루어집니다. 가입해 로그인한 상태에서 마이페이지 기록이나 이력 이어받기를 쓸 때만 금액과 인원이 사이트로 전송됩니다.' },
    { q: '「기본 요금의 1.2배」 같은 표시는 무엇인가요?', a: '참가자 1명의 금액이 「기본 요금」의 몇 배인지 보여 줍니다. 기본 요금은 비용을 총 인원으로 나누고 금액 단위로 올린 값입니다. 처음 설정에서는 1.2배 이상이면 주의가 나옵니다. 1.2배는 이 사이트가 정한 기준이며, 넘으면 안 된다는 뜻은 아닙니다.' },
    { q: '참가자는 올림, 간사는 내림인 이유는 무엇인가요?', a: '모은 돈이 비용보다 적어지지 않게 하고, 간사의 할인을 줄이지 않기 위해서입니다. 간사 몫을 내려서 모자라면 참가자 금액을 한 단위 올려 다시 계산합니다.' },
    { q: '입력한 이익보다 결과의 이익이 많은 이유는 무엇인가요?', a: '금액을 100엔 단위 등으로 맞추기 때문입니다. 비용 30,000엔·10명·간사 1명 무료·이익 3,000엔이면 참가자는 1인 3,700엔, 모이는 돈은 33,300엔, 이익은 3,300엔입니다.' },
    { q: '상사만 더 내는 계산도 할 수 있나요?', a: '사람마다 배율을 바꾸는 입력란은 없습니다. 상사의 금액을 먼저 정하고, 비용에서 그 금액을 빼고, 인원에서도 상사를 뺀 뒤 나머지를 계산하세요. 빠른 표는 상사가 더 내는 비율을 다룬 기사에 있습니다.' },
    { q: '몇 명까지 계산할 수 있나요?', a: '간사를 포함해 2명부터 999명까지, 비용은 1억까지입니다. 간사는 30명까지이며, 전원을 간사로 할 수는 없습니다.' },
    { q: '다른 나라 돈으로도 계산할 수 있나요?', a: '네. 화면 언어와 통화를 따로 고를 수 있습니다. 통화를 바꾸면 금액 단위도 그 통화에 맞게 바뀝니다.' },
    { q: '계산 결과를 그대로 써도 되나요?', a: '정하는 방법의 한 예입니다. 할인액과 남은 돈의 쓰임은 걷기 전에 참가자에게 알려 주세요.' },
  ],
  zh: [
    { q: '组织者AA计算器可以免费使用吗？', a: '可以，免费。只做计算的话也不需要注册。' },
    { q: '输入的金额和人数会被发送到别处吗？', a: '计算只在您的手机或电脑里进行。只有注册并登录后，使用“我的页面”记录或历史同步时，金额和人数才会发送到本网站。' },
    { q: '「基本费用的1.2倍」这样的显示是什么意思？', a: '表示每位参加者的金额是「基本费用」的几倍。基本费用是费用除以总人数后，按取整单位向上取整的金额。初始设置下，达到1.2倍以上时会出现提醒。1.2倍是本网站定的参考，并不是不能超过。' },
    { q: '为什么参加者向上取整，组织者向下取整？', a: '这是为了让收到的钱不少于费用，也不减少组织者的优惠。如果组织者向下取整后不够，就把参加者的金额提高一档再计算。' },
    { q: '为什么结果的利润比输入的多？', a: '因为金额要按100日元等单位对齐。费用30,000日元、10人、1名组织者免费、利润3,000日元时，参加者每人3,700日元，共收33,300日元，利润为3,300日元。' },
    { q: '可以只让上司多付吗？', a: '没有按人设置倍数的输入栏。请先定好上司的金额，从费用中减去它，人数也减去上司，再计算剩下的部分。速查表在介绍上司多付比例的文章里。' },
    { q: '最多可以计算多少人？', a: '包括组织者在内2人到999人，费用最多1亿。组织者最多30人，不能让所有人都是组织者。' },
    { q: '可以用其他货币计算吗？', a: '可以。界面语言和货币可以分别选择。更换货币后，取整单位也会随之改变。' },
    { q: '计算结果可以直接使用吗？', a: '这只是确定方式的一个例子。优惠金额和余额的用途，请在收钱之前告诉参加者。' },
  ],
};
