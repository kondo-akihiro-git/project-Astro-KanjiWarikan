/** 記事の図(すべてこのサイト用に作ったオリジナルのSVG。写真や他サイトの画像は使わない)。4言語対応。 */
import type { Lang } from '../../i18n';
import { PACKS } from './packs';

type Core = 'ja' | 'en' | 'ko' | 'zh';

const P = '#0f766e';
const L = '#e6f2f0';
const T = '#1f2937';
const G = '#6b7280';
const W = (h: number, body: string) =>
  `<svg viewBox="0 0 600 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="18" fill="${T}">${body}</svg>`;
const box = (x: number, y: number, w: number, h: number, fill = L, stroke = P) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const tx = (x: number, y: number, s: string, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
const mid = 'text-anchor="middle"';
const B = `${mid} font-weight="700"`;

export interface Figure { svg: string; alt: string; caption: string }
export type FigId = 'keisha' | 'bonenkai' | 'shukin' | 'joshi' | 'zeikin' | 'otoshi' | 'world' | 'dutch' | 'history' | 'nomanai' | 'cancel' | 'sougaku' | 'alcohol' | 'cashless';

type S = string[];
type Build = (s: S) => string;

/** 各図: 本文(文字列の並び)を受け取ってSVGを返す。 */
const BUILD: Record<FigId, Build> = {
  // s: [title, organizer, footer]
  keisha: (s) => W(275, [
    tx(300, 30, s[0]!, B),
    ...Array.from({ length: 10 }, (_, i) => {
      const k = i < 2;
      const h = k ? 70 : 140;
      const x = 30 + i * 56;
      return `<rect x="${x}" y="${210 - h}" width="44" height="${h}" rx="6" fill="${k ? '#b45309' : P}"/>` + tx(x + 22, 210 - h + 22, k ? '1,700' : '3,400', `${mid} font-size="14" fill="#fff" font-weight="700"`) + tx(x + 22, 232, k ? s[1]! : '', `${mid} font-size="15"`);
    }),
    tx(300, 262, s[2]!, `${mid} fill="${G}" font-size="17"`),
  ].join('')),
  // s: [y1,a1,b1, y2,a2,b2, y3,a3,b3]
  bonenkai: (s) => W(150, [
    `<line x1="40" y1="70" x2="560" y2="70" stroke="${P}" stroke-width="4"/>`,
    ...[90, 300, 510].map((x, i) =>
      `<circle cx="${x}" cy="70" r="9" fill="${P}"/>` + tx(x, 45, s[i * 3]!, B) + tx(x, 100, s[i * 3 + 1]!, `${mid} font-size="17"`) + tx(x, 120, s[i * 3 + 2]!, `${mid} font-size="17"`)),
  ].join('')),
  // s: [title, cutT, cut1, cut2, cut3, upT, up1, up2, up3]
  shukin: (s) => W(190, [
    tx(300, 26, s[0]!, B),
    box(30, 44, 250, 120), box(320, 44, 250, 120),
    tx(155, 72, s[1]!, B), tx(155, 102, s[2]!, mid), tx(155, 128, s[3]!, `${mid} fill="#b45309"`), tx(155, 150, s[4]!, `${mid} font-size="17" fill="${G}"`),
    tx(445, 72, s[5]!, B), tx(445, 102, s[6]!, mid), tx(445, 128, s[7]!, `${mid} fill="${P}"`), tx(445, 150, s[8]!, `${mid} font-size="17" fill="${G}"`),
  ].join('')),
  // s: [title, l1, l2, l3]
  joshi: (s) => W(200, [
    tx(300, 26, s[0]!, B),
    ...[[s[1]!, 37], [s[2]!, 27], [s[3]!, 21]].map(([n, v], i) =>
      tx(20, 72 + i * 48, String(n), 'font-size="18"') + `<rect x="190" y="${52 + i * 48}" width="${Number(v) * 9}" height="30" rx="6" fill="${i === 0 ? P : '#7cb8b0'}"/>` + tx(190 + Number(v) * 9 + 8, 74 + i * 48, `${v}%`, 'font-weight="700"')),
  ].join('')),
  // s: [top, leftT, l1, l2, l3, rightT, r1, r2, r3]
  zeikin: (s) => W(230, [
    box(190, 14, 220, 44, '#fff'), tx(300, 42, s[0]!, B),
    `<path d="M260 58 L130 96 M340 58 L470 96" stroke="${P}" stroke-width="2" fill="none"/>`,
    box(20, 96, 260, 120), tx(150, 124, s[1]!, B), tx(150, 150, s[2]!, `${mid} font-size="17"`), tx(150, 172, s[3]!, `${mid} font-size="17"`), tx(150, 194, s[4]!, `${mid} font-size="17"`),
    box(320, 96, 260, 120), tx(450, 124, s[5]!, B), tx(450, 150, s[6]!, `${mid} font-size="17"`), tx(450, 172, s[7]!, `${mid} font-size="17"`), tx(450, 194, s[8]!, `${mid} font-size="17"`),
  ].join('')),
  // s: [lT, l0, l1, l2, l3, rT, r0, r1, r2, r3]
  otoshi: (s) => W(200, [
    box(20, 20, 270, 160), box(310, 20, 270, 160),
    tx(155, 50, s[0]!, B), tx(155, 84, s[1]!, `${mid} font-size="17" fill="${G}"`), tx(155, 112, s[2]!, `${mid} font-size="16"`), tx(155, 138, s[3]!, `${mid} font-size="16"`), tx(155, 164, s[4]!, `${mid} font-size="15" fill="${G}"`),
    tx(445, 50, s[5]!, B), tx(445, 84, s[6]!, `${mid} font-size="17" fill="${G}"`), tx(445, 112, s[7]!, `${mid} font-size="16"`), tx(445, 138, s[8]!, `${mid} font-size="16"`), tx(445, 164, s[9]!, `${mid} font-size="16"`),
  ].join('')),
  // s: [n1,a1,b1, n2,a2,b2, n3,a3,b3, n4,a4,b4]
  world: (s) => W(250, [
    ...[[20, 20], [310, 20], [20, 135], [310, 135]].map(([x, y], i) =>
      box(x!, y!, 270, 100) + tx(x! + 135, y! + 30, s[i * 3]!, B) + tx(x! + 135, y! + 58, s[i * 3 + 1]!, `${mid} font-size="16"`) + tx(x! + 135, y! + 80, s[i * 3 + 2]!, `${mid} font-size="16"`)),
  ].join('')),
  // s: [lT, l1, l2, l3, rT, r1, r2, r3]
  dutch: (s) => W(190, [
    box(20, 20, 270, 150, '#fff', '#b45309'), box(310, 20, 270, 150),
    tx(155, 50, s[0]!, B), tx(155, 84, s[1]!, `${mid} font-size="17"`), tx(155, 104, s[2]!, `${mid} font-size="17"`), tx(155, 140, s[3]!, `${mid} font-size="17" fill="#b45309"`),
    tx(445, 50, s[4]!, B), tx(445, 84, s[5]!, `${mid} font-size="17"`), tx(445, 104, s[6]!, `${mid} font-size="17"`), tx(445, 140, s[7]!, `${mid} font-size="17" fill="${P}"`),
  ].join('')),
  // s: [p1y, p1w, p2y, p2w, p3y, p3w, p4y, p4w, note]
  history: (s) => W(160, [
    `<line x1="40" y1="70" x2="560" y2="70" stroke="${P}" stroke-width="4"/>`,
    ...[60, 210, 380, 540].map((x, i) =>
      `<circle cx="${x}" cy="70" r="9" fill="${P}"/>` + tx(x, 44, s[i * 2]!, B) + tx(x, 108, s[i * 2 + 1]!, `${mid} font-size="16"`)),
    tx(300, 146, s[8]!, `${mid} font-size="17" fill="${G}"`),
  ].join('')),
  // s: [a, a1, a2, b, b1, b2, c, c1, c2]
  nomanai: (s) => W(190, [
    ...[20, 210, 400].map((x, i) =>
      box(x, 20, 180, 150) + tx(x + 90, 54, s[i * 3]!, `${B} font-size="17"`) + tx(x + 90, 96, s[i * 3 + 1]!, `${mid} font-size="15"`) + tx(x + 90, 124, s[i * 3 + 2]!, `${mid} font-size="15" fill="${G}"`)),
  ].join('')),
  // s: [title, d1, p1, d2, p2, d3, p3]
  cancel: (s) => W(200, [
    tx(300, 28, s[0]!, B),
    ...[20, 210, 400].map((x, i) =>
      box(x, 46, 180, 130, i === 2 ? '#fff' : L, i === 2 ? '#b45309' : P) + tx(x + 90, 82, s[1 + i * 2]!, `${B} font-size="17"`) + tx(x + 90, 134, s[2 + i * 2]!, `${B} font-size="26" fill="${i === 2 ? '#b45309' : P}"`)),
  ].join('')),
  // s: [okT, ok1, ok2, ok3, ngT, ng1, ng2]
  sougaku: (s) => W(200, [
    box(20, 20, 270, 160), box(310, 20, 270, 160, '#fff', '#b45309'),
    tx(155, 52, s[0]!, `${B} fill="${P}"`), tx(155, 90, s[1]!, mid), tx(155, 120, s[2]!, mid), tx(155, 150, s[3]!, `${mid} font-size="15"`),
    tx(445, 52, s[4]!, `${B} fill="#b45309"`), tx(445, 100, s[5]!, mid), tx(445, 134, s[6]!, `${mid} font-size="15" fill="${G}"`),
  ].join('')),
  // s: [title, l1, l2, l3, l4]  (値は固定: 20 / 19.6 / 28 / 21.6 g)
  alcohol: (s) => W(250, [
    tx(300, 28, s[0]!, B),
    ...[20, 19.6, 28, 21.6].map((v, i) => {
      const y = 50 + i * 48;
      return tx(20, y + 28, s[1 + i]!, 'font-size="16"') + `<rect x="250" y="${y}" width="${Math.round(v * 10)}" height="36" rx="6" fill="${i === 2 ? '#b45309' : P}"/>` + tx(250 + Math.round(v * 10) + 8, y + 26, `${v} g`, 'font-size="17" font-weight="700"');
    }),
  ].join('')),
  // s: [title, credit, debit, emoney, code]  (割合は固定: 82.9 / 3.1 / 4.4 / 9.6 %)
  cashless: (s) => {
    const parts = [82.9, 3.1, 4.4, 9.6];
    const cols = [P, '#0891b2', '#b45309', '#7c3aed'];
    let x = 40;
    const bars = parts.map((v, i) => { const w = (v / 100) * 520; const r = `<rect x="${x.toFixed(1)}" y="50" width="${w.toFixed(1)}" height="46" fill="${cols[i]}"/>`; x += w; return r; }).join('');
    const legend = parts.map((v, i) => `<rect x="40" y="${118 + i * 32}" width="18" height="18" rx="3" fill="${cols[i]}"/>` + tx(68, 133 + i * 32, `${s[1 + i]} ${v}%`, 'font-size="17"')).join('');
    return W(260, tx(300, 28, s[0]!, B) + bars + legend);
  },
};

/** 図ごとの文字: [alt, caption, ...本文] を言語別に持つ。 */
const TEXT: Record<FigId, Record<Core, S>> = {
  keisha: {
    ja: ['10人の棒グラフ。幹事2人は1,700円、ほかの8人は3,400円。', '30,000円・10人・幹事2人が半額のとき(100円単位に切り上げ)。', '1人あたりの金額(30,000円・10人)', '幹事', '幹事2人=半額 / ほかの8人=同額'],
    en: ['Bar chart of 10 people: 2 organizers pay ¥1,700 each, the other 8 pay ¥3,400 each.', '¥30,000 for 10 people, 2 organizers at half price (rounded up to ¥100).', 'Amount per person (¥30,000 / 10 people)', 'Org.', '2 organizers = half / other 8 = equal'],
    ko: ['10명의 막대그래프. 간사 2명은 1,700엔, 나머지 8명은 3,400엔.', '30,000엔·10명·간사 2명 반값일 때(100엔 단위로 올림).', '1인당 금액(30,000엔·10명)', '간사', '간사 2명=반값 / 나머지 8명=동일'],
    zh: ['10人的柱状图。2位组织者每人1,700日元，其余8人每人3,400日元。', '30,000日元、10人、2位组织者半价时(按100日元向上取整)。', '每人金额(30,000日元·10人)', '组织者', '2位组织者=半价 / 其余8人=相同'],
  },
  bonenkai: {
    ja: ['年表。1430年に「看聞日記」に「としわすれ」の記述。近世から明治に「忘年会」の呼び名が定着。', '「年忘れ」から「忘年会」へ。起源には鎌倉時代説もあり、はっきりしていません。', '1430年', '看聞日記に', '「としわすれ」', '近世〜明治', '「忘年会」の', '呼び名が定着', '今', '社内・仲間内の', '年末の行事'],
    en: ['Timeline: in 1430 the diary "Kanmon Nikki" mentions "toshiwasure"; the name "bonenkai" settled between the early-modern era and the Meiji era.', 'From "toshiwasure" to "bonenkai". Some say it began in the Kamakura era; the origin is unclear.', '1430', 'Kanmon Nikki', 'has "toshiwasure"', 'Early modern–Meiji', 'The name "bonenkai"', 'takes hold', 'Today', 'Year-end party for', 'coworkers, friends'],
    ko: ['연표. 1430년 「간몬닛키」에 「도시와스레」 기록. 근세~메이지 시대에 「송년회」라는 이름이 정착.', '「도시와스레」에서 「송년회」로. 가마쿠라 시대 기원설도 있어 확실하지 않습니다.', '1430년', '간몬닛키에', '「도시와스레」', '근세~메이지', '「송년회」라는', '이름이 정착', '오늘날', '회사·친구끼리', '연말 행사'],
    zh: ['年表。1430年《看闻日记》中出现“忘年”的记载；近世到明治时期，“忘年会”这一称呼固定下来。', '从“年忘れ”到“忘年会”。也有镰仓时代起源的说法，尚无定论。', '1430年', '《看闻日记》', '记有“年忘れ”', '近世~明治', '“忘年会”', '称呼固定', '现在', '公司或朋友间的', '年末聚会'],
  },
  shukin: {
    ja: ['10,000円を3人で分ける例。切り捨ては3,333円で1円不足、切り上げは3,334円で2円余る。', '10,000円を3人で割ると、3,333.33…円。端数の扱いは先に決めておきます。', '10,000円 ÷ 3人 の端数', '切り捨て', '3,333円 × 3人', '= 9,999円(1円 足りない)', '→ 幹事が1円かぶる', '切り上げ', '3,334円 × 3人', '= 10,002円(2円 余る)', '→ 幹事が受け取る/次回へ'],
    en: ['Splitting ¥10,000 among 3 people: rounding down gives ¥3,333 (¥1 short); rounding up gives ¥3,334 (¥2 extra).', '¥10,000 ÷ 3 = ¥3,333.33… Decide how to handle the fraction beforehand.', '¥10,000 ÷ 3 people: the fraction', 'Round down', '¥3,333 × 3', '= ¥9,999 (¥1 short)', '→ organizer covers ¥1', 'Round up', '¥3,334 × 3', '= ¥10,002 (¥2 extra)', '→ keep it / next time'],
    ko: ['10,000엔을 3명이 나누는 예. 내림은 3,333엔으로 1엔 부족, 올림은 3,334엔으로 2엔 남음.', '10,000엔을 3명으로 나누면 3,333.33…엔. 끝수 처리는 미리 정해 둡니다.', '10,000엔 ÷ 3명의 끝수', '내림', '3,333엔 × 3명', '= 9,999엔(1엔 부족)', '→ 간사가 1엔 부담', '올림', '3,334엔 × 3명', '= 10,002엔(2엔 남음)', '→ 간사가 받음/다음 모임으로'],
    zh: ['3人分摊10,000日元的例子。向下取整为3,333日元，少1日元；向上取整为3,334日元，多2日元。', '10,000日元除以3人为3,333.33…日元。尾数怎么处理，要事先定好。', '10,000日元 ÷ 3人 的尾数', '向下取整', '3,333日元 × 3人', '= 9,999日元(少1日元)', '→ 组织者垫1日元', '向上取整', '3,334日元 × 3人', '= 10,002日元(多2日元)', '→ 组织者收下/留到下次'],
  },
  joshi: {
    ja: ['会社の飲み会代の払い方の調査。割り勘37%、会社の経費27%、年上が払う21%。', '会社の飲み会代の払い方(ベースメントアップスの調査。実施時期は記事に明記なし)。', '会社の飲み会代、どう払う?', '割り勘', '会社の経費', '年上が払う'],
    en: ['Survey on how company drinking-party costs are paid: split evenly 37%, company expense 27%, older person pays 21%.', 'How company party costs are paid (a Basement Ups survey; the date is not stated in the article).', 'How is a company party paid for?', 'Split evenly', 'Company expense', 'Older person pays'],
    ko: ['회사 회식비 지불 방식 조사. 더치페이 37%, 회사 경비 27%, 연장자가 부담 21%.', '회사 회식비 지불 방식(베이스먼트업스 조사. 실시 시기는 기사에 명시 없음).', '회사 회식비, 어떻게 낼까?', '더치페이', '회사 경비', '연장자가 부담'],
    zh: ['公司聚餐费用支付方式调查。AA制37%，公司报销27%，年长者付款21%。', '公司聚餐费用的支付方式(Basement Ups的调查，文章未注明调查时间)。', '公司聚餐，费用怎么付？', 'AA制', '公司报销', '年长者付款'],
  },
  zeikin: {
    ja: ['参加者による分かれ道。社内だけなら福利厚生費になることがある。取引先が入ると交際費で、1人10,000円以下なら除外できる場合がある。', '考え方の流れ(一般的な説明です。最終判断は税理士や国税庁の資料で確認してください)。', '参加するのは誰?', '社内の人だけ', '全員が参加できて', '常識的な金額なら', '福利厚生費になることも', '取引先も参加', '交際費にあたる', '1人10,000円以下なら', '除外できる場合あり'],
    en: ['A fork by who attends. Internal-only parties can count as welfare expenses; with clients it is entertainment expense, which may be excluded if ¥10,000 or less per person.', 'The flow of thinking (general explanation only; confirm with a tax accountant or the National Tax Agency).', 'Who is attending?', 'Employees only', 'Open to everyone,', 'reasonable amount:', 'may be welfare expense', 'Clients attend too', 'Entertainment expense;', '¥10,000 or less per head', 'may be excluded'],
    ko: ['참석자에 따른 갈림길. 사내만이면 복리후생비가 될 수 있고, 거래처가 있으면 접대비로, 1인 10,000엔 이하면 제외될 수 있음.', '생각의 흐름(일반적 설명입니다. 최종 판단은 세무사나 국세청 자료로 확인하세요).', '참석하는 사람은?', '사내 사람만', '모두 참가할 수 있고', '상식적인 금액이면', '복리후생비가 될 수도', '거래처도 참석', '접대비에 해당', '1인 10,000엔 이하면', '제외될 수 있음'],
    zh: ['按参加者分岔。仅限公司内部时，可能算福利费；有客户参加则算交际费，人均10,000日元以下的可能被排除。', '思路流程(仅为一般性说明，最终请向税务师或国税厅资料确认)。', '谁来参加?', '仅公司内部', '全员均可参加，', '金额合乎常理时', '可能算福利费', '客户也参加', '属于交际费', '人均10,000日元以下', '可能被排除'],
  },
  otoshi: {
    ja: ['お通しは食べると合意したとみなされやすく、断れば払わなくてよいとされる。サービス料や席料は事前の表示が必要。', '弁護士などの解説をまとめた考え方です。迷ったら会計の前に店員さんに聞きます。', 'お通し', '席に出てきたら…', '食べる → 合意とみなされやすい', '断る → 払わなくてよいとされる', '(店が説明していることが前提)', '席料・サービス料', '会計でいきなり…', '事前に分かる表示があるか?', 'ない → 合意がない可能性', 'ある → 断るのは難しい'],
    en: ['If you eat the otoshi appetizer you are likely seen as agreeing to pay; if you refuse it, you reportedly need not pay. Service and seat charges need advance notice.', 'A summary of lawyers\' explanations. If unsure, ask the staff before paying.', 'Otoshi (appetizer)', 'If it appears at the table…', 'Eat it → seen as agreeing', 'Refuse → no need to pay', '(if the shop explained it)', 'Seat / service charge', 'Suddenly at the bill…', 'Was it shown beforehand?', 'No → maybe no agreement', 'Yes → hard to refuse'],
    ko: ['오토시는 먹으면 동의한 것으로 보기 쉽고, 거절하면 내지 않아도 된다고 함. 서비스료·자릿세는 사전 표시가 필요.', '변호사 등의 해설을 정리한 생각입니다. 헷갈리면 계산 전에 직원에게 물어보세요.', '오토시(기본 안주)', '자리에 나오면…', '먹으면 → 동의로 보기 쉬움', '거절하면 → 안 내도 된다고 함', '(가게가 설명했다는 전제)', '자릿세·서비스료', '계산할 때 갑자기…', '사전에 알 수 있는 표시가 있나?', '없다 → 합의 없을 가능성', '있다 → 거절하기 어려움'],
    zh: ['“お通し”小菜吃了容易被视为同意付费，拒绝则不必付。服务费和座位费需事先标明。', '这是对律师等解说的归纳。拿不准就在结账前问店员。', '“お通し”小菜', '上桌后…', '吃了 → 易被视为同意', '拒绝 → 据说不必付', '(以店家已说明为前提)', '座位费・服务费', '结账时突然出现…', '事先有明确标示吗?', '没有 → 可能未达成合意', '有 → 很难拒绝'],
  },
  world: {
    ja: ['4つの国の会計の考え方。韓国は目上が払うのが基本。中国はホストが払う。ドイツはチップが任意で端数を切り上げる。アメリカはチップが別に加わる。', '国や世代、場面でちがいます。あくまで傾向です。', '韓国', '目上や主催者が払う', '若い世代は割り勘が増加', '中国', 'ホストが払うのが基本', '割り勘は親しい間柄で', 'ドイツ', 'チップは任意', '端数を切り上げることが多い', 'アメリカ', 'チップが食事代に別加算', '含まれているか確認'],
    en: ['How four countries handle the bill. Korea: the senior person usually pays. China: the host pays. Germany: tipping is optional, rounding up is common. USA: tip is added on top.', 'It varies by country, generation and occasion. These are only tendencies.', 'Korea', 'Seniors / hosts pay', 'Young people split more', 'China', 'The host usually pays', 'Splitting: close friends', 'Germany', 'Tipping is optional', 'Rounding up is common', 'USA', 'Tip is added to the bill', 'Check if it is included'],
    ko: ['네 나라의 계산 방식. 한국은 윗사람이 내는 것이 기본. 중국은 호스트가 냄. 독일은 팁이 선택이고 끝수를 올림. 미국은 팁이 별도로 추가.', '나라, 세대, 상황에 따라 다릅니다. 어디까지나 경향입니다.', '한국', '윗사람·주최자가 냄', '젊은 세대는 더치페이 증가', '중국', '호스트가 내는 것이 기본', '더치페이는 친한 사이에서', '독일', '팁은 선택', '끝수를 올려 내는 경우 많음', '미국', '팁이 식사비에 별도 추가', '포함 여부 확인'],
    zh: ['四个国家的结账方式。韩国通常由长辈或上级付款；中国由请客的主人付款；德国小费自愿、常将尾数凑整；美国小费另外加在账单上。', '因国家、世代和场合而异，仅是倾向。', '韩国', '长辈或主办者付款', '年轻一代AA制增多', '中国', '一般由主人付款', 'AA制多见于亲近关系', '德国', '小费自愿', '常把尾数凑整', '美国', '小费另加在餐费上', '请确认是否已含'],
  },
  dutch: {
    ja: ['2つの説の比較。英蘭戦争の悪口という説は証拠が見つかっていない。19世紀アメリカの俗語という見方が有力。', '「Dutch treat」の初出は1873年、「go Dutch」は1914年の記録があるとされます。', 'よく聞く説', '英国とオランダの', '戦争中の悪口が由来', '→ 裏付けは見つからず', '有力とされる見方', '19世紀アメリカの俗語', '1873年の新聞に初出', '→ Dutchの意味は諸説'],
    en: ['Two theories compared. No evidence has been found for the Anglo-Dutch-war insult theory; a 19th-century American slang origin is considered more likely.', '"Dutch treat" is first recorded in 1873, and "go Dutch" in 1914.', 'The popular story', 'An insult from the', 'Anglo-Dutch wars', '→ no evidence found', 'The likelier view', '19th-century American slang', 'First seen in a 1873 paper', '→ meaning of "Dutch" is debated'],
    ko: ['두 가지 설 비교. 영국·네덜란드 전쟁 때 험담이라는 설은 증거가 없음. 19세기 미국 속어라는 견해가 유력.', '「Dutch treat」의 첫 기록은 1873년, 「go Dutch」는 1914년 기록이 있다고 합니다.', '자주 듣는 설', '영국과 네덜란드', '전쟁 중 험담이 유래', '→ 뒷받침 근거 없음', '유력한 견해', '19세기 미국 속어', '1873년 신문에 첫 등장', '→ Dutch의 뜻은 여러 설'],
    zh: ['两种说法对比。“英荷战争时的讥讽”一说尚无证据；19世纪美国俚语的看法更有力。', '“Dutch treat”最早见于1873年，“go Dutch”有1914年的记录。', '常听到的说法', '英国与荷兰', '战争期间的讥讽', '→ 未找到依据', '较有力的看法', '19世纪美国俚语', '1873年报纸首次出现', '→ “Dutch”所指有争议'],
  },
  history: {
    ja: ['年表。室町時代末期に各出、1737年に割前、1867年に割前勘定、1925年に割勘の記録。', '年は日本国語大辞典で確認できる最も古い例とされ、使われ始めた年そのものとは限りません。', '室町末期', '各出', '1737年', '割前', '1867年', '割前勘定', '1925年', '割勘', '「割勘」は「割前勘定」を縮めた言葉'],
    en: ['Timeline: "kakushutsu" in the late Muromachi period, "warimae" in 1737, "warimae kanjo" in 1867, "warikan" in 1925.', 'Years are the earliest examples confirmed in a major Japanese dictionary, not necessarily when the word began to be used.', '16th c.', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '"Warikan" is short for "warimae kanjo"'],
    ko: ['연표. 무로마치 말기 가쿠슈쓰, 1737년 와리마에, 1867년 와리마에 간조, 1925년 와리칸의 기록.', '연도는 일본국어대사전에서 확인되는 가장 오래된 예로, 쓰이기 시작한 해와 같다고는 할 수 없습니다.', '무로마치 말기', '가쿠슈쓰', '1737년', '와리마에', '1867년', '와리마에 간조', '1925년', '와리칸', '「와리칸」은 「와리마에 간조」의 줄임말'],
    zh: ['年表。室町时代末期有“各出”，1737年有“割前”，1867年有“割前勘定”，1925年有“割勘”的记录。', '年份是日本国语大辞典中可确认的最早用例，未必是开始使用的年份。', '室町末期', '各出', '1737年', '割前', '1867年', '割前勘定', '1925年', '割勘', '“割勘”是“割前勘定”的缩略'],
  },
  nomanai: {
    ja: ['3つのやり方。全員同額、飲まない人だけ少し安く、飲み物だけ別会計。', 'どれが正解ということはありません。先に決めて、案内に書いておきます。', '全員同額', '簡単', 'でも不満が出やすい', '飲まない人を安く', '500〜1,000円引き', '差額は先に伝える', '飲み物は別会計', '飲んだ分だけ払う', '手間は増える'],
    en: ['Three ways: everyone pays the same, non-drinkers pay a bit less, or drinks are billed separately.', 'There is no single right answer. Decide beforehand and put it in the invitation.', 'Same for all', 'Easy', 'but may cause grumbling', 'Cheaper for non-drinkers', '¥500–1,000 off', 'Tell them in advance', 'Drinks billed apart', 'Pay for what you drink', 'More work'],
    ko: ['세 가지 방법. 모두 같은 금액, 안 마시는 사람만 조금 싸게, 음료만 따로 계산.', '정답은 없습니다. 미리 정하고 안내문에 적어 둡니다.', '모두 같은 금액', '간단', '하지만 불만이 나오기 쉬움', '안 마시는 사람 할인', '500~1,000엔 할인', '차액은 미리 안내', '음료는 따로 계산', '마신 만큼만 지불', '손이 더 감'],
    zh: ['三种做法：人人同额、不喝酒的人便宜一点、饮料另算。', '没有标准答案。事先定好，写进通知里。', '人人同额', '简单', '但容易有怨言', '不喝酒的人少付', '便宜500~1,000日元', '差额事先告知', '饮料另算', '喝多少付多少', '更费事'],
  },
  cancel: {
    ja: ['キャンセル料の実務上の目安。前日は30〜50%、当日は50〜100%、連絡なしは100%。', '実務上の目安で、法律の決まりではありません。', 'キャンセル料の目安', '前日', '30〜50%', '当日', '50〜100%', '連絡なし', '100%'],
    en: ['Practical guideline for cancellation fees: 30–50% the day before, 50–100% on the day, 100% for a no-show.', 'This is a practical guideline, not a legal rule.', 'Cancellation fee guideline', 'Day before', '30–50%', 'Same day', '50–100%', 'No-show', '100%'],
    ko: ['취소 수수료의 실무상 기준. 전날은 30~50%, 당일은 50~100%, 무연락은 100%.', '실무상의 기준이며 법적인 규정은 아닙니다.', '취소 수수료 기준', '전날', '30~50%', '당일', '50~100%', '무연락', '100%'],
    zh: ['取消费的实务参考：前一天30~50%，当天50~100%，未联系则100%。', '这是实务上的参考，并非法律规定。', '取消费参考', '前一天', '30~50%', '当天', '50~100%', '未联系', '100%'],
  },
  sougaku: {
    ja: ['税込の総額で書く表示はよい例、税抜価格に「+税」だけ書くのは認められない例。', '税込価格の例(11,000円の場合)。メニューも総額表示の対象です。', 'OKな書き方', '11,000円', '11,000円(税込)', '11,000円(うち消費税額等1,000円)', 'NGな書き方', '10,000円+税', '総額が分からない'],
    en: ['Showing the tax-included total is fine; writing only the pre-tax price plus "+tax" is not allowed.', 'Examples for a ¥11,000 item. Menus are covered by the total-price rule too.', 'OK', '¥11,000', '¥11,000 (tax incl.)', '¥11,000 (incl. ¥1,000 tax)', 'Not OK', '¥10,000 + tax', 'The total is unclear'],
    ko: ['세금 포함 총액 표기는 괜찮지만, 세전 가격에 「+세금」만 쓰는 것은 인정되지 않음.', '세금 포함 가격 예(11,000엔인 경우). 메뉴도 총액 표시 대상입니다.', '괜찮은 표기', '11,000엔', '11,000엔(세금 포함)', '11,000엔(소비세 1,000엔 포함)', '안 되는 표기', '10,000엔+세금', '총액을 알 수 없음'],
    zh: ['标明含税总价是可以的，只写不含税价格再加“+税”则不被允许。', '含税价格示例(以11,000日元为例)。菜单也属于总价标示的对象。', '可以的写法', '11,000日元', '11,000日元(含税)', '11,000日元(含消费税1,000日元)', '不可以的写法', '10,000日元+税', '看不出总价'],
  },
  alcohol: {
    ja: ['お酒の純アルコール量の例。ビール5%の500mlは20g、缶チューハイ7%の350mlは19.6g、7%の500mlは28g、日本酒1合は21.6g。', '計算式: 量(ml)×度数÷100×0.8。度数は商品で違います。', '純アルコール量の例', 'ビール 5% 500ml', '缶チューハイ 7% 350ml', '缶チューハイ 7% 500ml', '日本酒 15% 1合(180ml)'],
    en: ['Examples of pure alcohol: 500 ml of 5% beer is 20 g, 350 ml of 7% chuhai is 19.6 g, 500 ml of 7% chuhai is 28 g, one go (180 ml) of 15% sake is 21.6 g.', 'Formula: volume (ml) × ABV ÷ 100 × 0.8. ABV differs by product.', 'Pure alcohol in common drinks', 'Beer 5% 500 ml', 'Chuhai can 7% 350 ml', 'Chuhai can 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
    ko: ['술의 순수 알코올량 예. 맥주 5% 500ml는 20g, 캔 츄하이 7% 350ml는 19.6g, 7% 500ml는 28g, 사케 1홉은 21.6g.', '계산식: 양(ml)×도수÷100×0.8. 도수는 제품마다 다릅니다.', '순수 알코올량 예', '맥주 5% 500ml', '캔 츄하이 7% 350ml', '캔 츄하이 7% 500ml', '사케 15% 1홉(180ml)'],
    zh: ['酒的纯酒精量示例。5%啤酒500ml为20g，7%罐装酎嗨350ml为19.6g，7%的500ml为28g，清酒1合为21.6g。', '计算式：量(ml)×度数÷100×0.8。度数因产品而异。', '纯酒精量示例', '啤酒 5% 500ml', '罐装酎嗨 7% 350ml', '罐装酎嗨 7% 500ml', '清酒 15% 1合(180ml)'],
  },
  cashless: {
    ja: ['2024年のキャッシュレス決済の内訳。クレジットカード82.9%、デビットカード3.1%、電子マネー4.4%、コード決済9.6%。', '金額ベースの内訳(経済産業省の発表)。', '2024年のキャッシュレス決済の内訳', 'クレジットカード', 'デビットカード', '電子マネー', 'コード決済'],
    en: ['Breakdown of cashless payments in 2024: credit cards 82.9%, debit cards 3.1%, e-money 4.4%, QR/code payments 9.6%.', 'Share by value (announced by Japan’s Ministry of Economy, Trade and Industry).', 'Cashless payments in Japan, 2024', 'Credit cards', 'Debit cards', 'E-money', 'QR/code payments'],
    ko: ['2024년 캐시리스 결제 내역. 신용카드 82.9%, 체크카드 3.1%, 전자화폐 4.4%, 코드 결제 9.6%.', '금액 기준 내역(일본 경제산업성 발표).', '2024년 일본의 캐시리스 결제 내역', '신용카드', '체크카드', '전자화폐', '코드 결제'],
    zh: ['2024年无现金支付的构成：信用卡82.9%，借记卡3.1%，电子货币4.4%，扫码支付9.6%。', '按金额计算的构成（日本经济产业省发布）。', '2024年日本无现金支付的构成', '信用卡', '借记卡', '电子货币', '扫码支付'],
  },
};

/** 記事内の追加図(計算例・流れ・棒グラフ)。文字は4言語、数値は共通。 */
export interface Extra { kind: 'calc' | 'flow' | 'bars'; values?: number[]; unit?: string; hi?: number; text: Record<Core, S> }

const calc = (s: S, hi: number) => {
  const rows = s.slice(1);
  const h = 58 + rows.length * 40;
  return W(h, tx(300, 30, s[0]!, B) + rows.map((r, i) => {
    const y = 50 + i * 40;
    const on = i === (hi < 0 ? -1 : hi >= rows.length ? rows.length - 1 : hi);
    return box(20, y, 560, 34, on ? P : i % 2 ? '#fff' : L, P) + tx(36, y + 23, r, `font-size="17"${on ? ' fill="#fff" font-weight="700"' : ''}`);
  }).join(''));
};
const flow = (s: S) => {
  const rows = s.slice(1);
  const h = 50 + rows.length * 58;
  return W(h, tx(300, 30, s[0]!, B) + rows.map((r, i) => {
    const y = 46 + i * 58;
    return box(20, y, 560, 42) + `<circle cx="46" cy="${y + 21}" r="14" fill="${P}"/>` + tx(46, y + 27, String(i + 1), `${B} fill="#fff" font-size="16"`) + tx(72, y + 27, r, 'font-size="17"') +
      (i < rows.length - 1 ? `<path d="M300 ${y + 43} l-7 0 l7 13 l7 -13 z" fill="${P}"/>` : '');
  }).join(''));
};
const bars = (s: S, v: number[], unit: string, hi: number) => {
  const max = Math.max(...v);
  const maxW = Math.min(250, 548 - 258 - Math.max(...v.map((n) => `${n}${unit}`.length)) * 11);
  return W(50 + v.length * 48, tx(300, 28, s[0]!, B) + v.map((n, i) => {
    const y = 46 + i * 48;
    const label = `${n}${unit}`;
    const w = Math.max(4, Math.round((n / max) * maxW));
    return tx(20, y + 26, s[1 + i]!, 'font-size="16"') + `<rect x="250" y="${y}" width="${w}" height="34" rx="6" fill="${i === hi ? '#b45309' : P}"/>` + tx(258 + w, y + 24, label, 'font-size="17" font-weight="700"');
  }).join(''));
};

const pick = (core: Partial<Record<Core, S>> | undefined, lang: Lang, key: string, kind: 'fig' | 'extra'): S => {
  const t = (core as Partial<Record<string, S>> | undefined)?.[lang] ?? PACKS[lang]?.[kind][key];
  if (!t) throw new Error(`figure text missing: ${key} (${lang})`);
  return t;
};

/** 棒グラフの単位は日本語で持っているので、言語ごとの表記に直す */
const UNIT: Partial<Record<Lang, Record<string, string>>> = { ko: { 倍: '배', 円: '엔', 年: '년' }, zh: { 倍: '倍', 円: '日元', 年: '年' } };
const unitOf = (u: string, lang: Lang) => (lang === 'ja' || u === '%' ? u : (UNIT[lang]?.[u] ?? ({ 倍: '×', 円: ' JPY', 年: ' y' } as Record<string, string>)[u] ?? u));

export function extraFigure(e: Extra, lang: Lang, key = ''): Figure {
  const t = pick(e.text, lang, key, 'extra');
  const s = t.slice(2);
  const svg = e.kind === 'calc' ? calc(s, e.hi ?? 99) : e.kind === 'flow' ? flow(s) : bars(s, e.values ?? [], unitOf(e.unit ?? '', lang), e.hi ?? -1);
  return { alt: t[0]!, caption: t[1]!, svg };
}

export function figure(id: FigId, lang: Lang): Figure {
  const t = pick(TEXT[id], lang, id, 'fig');
  return { alt: t[0]!, caption: t[1]!, svg: BUILD[id](t.slice(2)) };
}
