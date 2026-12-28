import { calculate, ceilTo } from '../calculator/calc';
import { money } from '../calculator/currency';
import type { Lang } from '../../i18n';

/** 記事とトップページの早見表。数字はすべて計算ツールと同じ処理でビルド時に計算する(手で書かない)。 */
export interface Table { caption: string; head: string[]; rows: string[][]; note: string }
type L4 = 'ja' | 'en' | 'ko' | 'zh';
type T4 = Record<L4, string>;
export const TABLES_DATE = '2026-12-23';

const run = (expense: number, people: number, organizers: number, discount: number, profit = 0) => {
  const r = calculate({ expense, people, organizers, discount, profit, profitMode: 'total', unit: 100 });
  if (!r.ok) throw new Error('早見表: 計算できない条件です');
  return r;
};
const people: Record<L4, (n: number) => string> = { ja: (n) => `${n}人`, en: (n) => `${n} people`, ko: (n) => `${n}명`, zh: (n) => `${n}人` };
const times: Record<L4, (r: number) => string> = { ja: (r) => `${r.toFixed(2)}倍`, en: (r) => `${r.toFixed(2)}x`, ko: (r) => `${r.toFixed(2)}배`, zh: (r) => `${r.toFixed(2)}倍` };
const y = (n: number, l: L4) => money('JPY', n, l);
const plus = (n: number, l: L4) => `+${y(n, l)}`;

/** 上司1人が基本の m 倍を払うとき。上司の分を先に100円単位で切り上げ、残りをほかの人で分ける */
export function bossSplit(expense: number, n: number, m: number) {
  const boss = ceilTo((expense * m) / (n - 1 + m), 100);
  return { boss, others: ceilTo((expense - boss) / (n - 1), 100) };
}

/** 1人分を100円単位で四捨五入したとき、費用(10円刻み)に届かない割合・平均・最大の不足額 */
export function roundingShort(n: number) {
  const lack: number[] = [];
  const steps = n * 10; // 100円×人数で同じ並びをくり返す
  for (let i = 1; i <= steps; i++) {
    const expense = 100_000 * n + i * 10;
    const d = expense - Math.round(expense / n / 100) * 100 * n;
    if (d > 0) lack.push(d);
  }
  return { rate: (lack.length / steps) * 100, avg: lack.reduce((a, b) => a + b, 0) / lack.length, max: Math.max(...lack) };
}

/** 1人分を unit 円単位で切り上げて集めたときの余り。1人3,000円以上6,000円未満の費用を10円刻みで全部計算する */
export function leftover(n: number, unit: number) {
  let sum = 0, max = 0, over = 0, cases = 0, maxRate = 0;
  for (let expense = 3000 * n; expense < 6000 * n; expense += 10) {
    const r = calculate({ expense, people: n, organizers: 1, discount: 0, profit: 0, profitMode: 'total', unit });
    if (!r.ok) throw new Error('余りの試算: 計算できない条件です');
    sum += r.actualProfit; max = Math.max(max, r.actualProfit); cases++;
    maxRate = Math.max(maxRate, r.actualProfit / expense);
    if (r.actualProfit * 10 >= expense) over++; // 費用の1割以上
  }
  return { avg: sum / cases, max, overRate: (over / cases) * 100, maxRate: maxRate * 100, cases };
}
export const KIZAMI = { people: [5, 8, 10, 15, 20, 30], units: [100, 500, 1000] } as const;

const pick = (l: L4, t: T4) => t[l];

const MAKE: Record<string, (l: L4) => Table> = {
  'keisha-warikan': (l) => ({
    caption: pick(l, { ja: '早見表: 1人4,000円の会で、幹事1人を割引したときの「ほかの人」の金額', en: 'Table: what others pay when one organizer gets a discount (4,000 yen per person)', ko: '표: 1인 4,000엔 모임에서 간사 1명을 할인했을 때 다른 사람의 금액', zh: '速查表：人均4,000日元的聚会，给1名组织者优惠时其他人的金额' }),
    head: [pick(l, { ja: '総人数', en: 'Group size', ko: '총 인원', zh: '总人数' }), pick(l, { ja: '幹事が半額', en: 'Organizer pays half', ko: '간사 반액', zh: '组织者半价' }), pick(l, { ja: '幹事が無料', en: 'Organizer pays nothing', ko: '간사 무료', zh: '组织者免费' })],
    rows: [4, 5, 6, 8, 10, 15, 20, 30].map((n) => [people[l](n), ...[50, 100].map((d) => { const g = run(4000 * n, n, 1, d).guestPrice; return `${y(g, l)} (${times[l](g / 4000)})`; })]),
    note: pick(l, { ja: '100円単位の切り上げ。かっこの中は基本の4,000円に対する倍率です。', en: 'Rounded up to 100 yen. Brackets show the ratio to the basic 4,000 yen.', ko: '100엔 단위 올림. 괄호 안은 기본 4,000엔에 대한 배율입니다.', zh: '按100日元向上取整。括号内是相对基本金额4,000日元的倍数。' }),
  }),
  'bonenkai-kaihi': (l) => ({
    caption: pick(l, { ja: '早見表: 1人5,000円の会で幹事を無料にしたときの「ほかの人」の金額', en: 'Table: what others pay when organizers are free (5,000 yen per person)', ko: '표: 1인 5,000엔 모임에서 간사를 무료로 했을 때 다른 사람의 금액', zh: '速查表：人均5,000日元的聚会，组织者免费时其他人的金额' }),
    head: [pick(l, { ja: '総人数', en: 'Group size', ko: '총 인원', zh: '总人数' }), pick(l, { ja: '幹事1人が無料', en: '1 organizer free', ko: '간사 1명 무료', zh: '1名组织者免费' }), pick(l, { ja: '幹事2人が無料', en: '2 organizers free', ko: '간사 2명 무료', zh: '2名组织者免费' })],
    rows: [5, 8, 10, 12, 15, 20, 30].map((n) => [people[l](n), ...[1, 2].map((o) => { const g = run(5000 * n, n, o, 100).guestPrice; return `${y(g, l)} (${plus(g - 5000, l)})`; })]),
    note: pick(l, { ja: '100円単位の切り上げ。かっこの中は5,000円からの上乗せです。', en: 'Rounded up to 100 yen. Brackets show the increase from 5,000 yen.', ko: '100엔 단위 올림. 괄호 안은 5,000엔에서 늘어난 금액입니다.', zh: '按100日元向上取整。括号内是比5,000日元多出的金额。' }),
  }),
  'joshi-futan': (l) => ({
    caption: pick(l, { ja: '早見表: 1人4,000円の会で、上司1人が多めに払うとき(上司 / ほかの人)', en: 'Table: one boss pays more (4,000 yen per person; boss / others)', ko: '표: 1인 4,000엔 모임에서 상사 1명이 더 낼 때(상사 / 다른 사람)', zh: '速查表：人均4,000日元的聚会，1名上司多付时（上司 / 其他人）' }),
    head: [pick(l, { ja: '総人数', en: 'Group size', ko: '총 인원', zh: '总人数' }), ...[1.5, 2, 3].map((m) => pick(l, { ja: `上司${m}倍`, en: `Boss pays ${m}x`, ko: `상사 ${m}배`, zh: `上司${m}倍` }))],
    rows: [5, 8, 10, 15, 20].map((n) => [people[l](n), ...[1.5, 2, 3].map((m) => { const r = bossSplit(4000 * n, n, m); return `${y(r.boss, l)} / ${y(r.others, l)}`; })]),
    note: pick(l, { ja: '上司の分を先に100円単位で切り上げ、残りをほかの人で分けて切り上げた金額です。', en: 'The boss’s share is rounded up to 100 yen first; the rest is split and rounded up.', ko: '상사의 몫을 먼저 100엔 단위로 올리고, 나머지를 다른 사람이 나누어 올린 금액입니다.', zh: '先把上司的份额按100日元向上取整，其余由其他人平分后再取整。' }),
  }),
  'nomanai-hito': (l) => ({
    caption: pick(l, { ja: '早見表: 50,000円・10人の会で、飲まない人を割引したとき(飲む人 / 飲まない人)', en: 'Table: discount for non-drinkers (50,000 yen, 10 people; drinkers / non-drinkers)', ko: '표: 50,000엔·10명 모임에서 안 마시는 사람을 할인할 때(마시는 사람 / 안 마시는 사람)', zh: '速查表：50,000日元、10人的聚会，给不喝酒的人优惠时（喝酒 / 不喝酒）' }),
    head: [pick(l, { ja: '飲まない人', en: 'Non-drinkers', ko: '안 마시는 사람', zh: '不喝酒的人' }), ...[30, 50].map((d) => pick(l, { ja: d === 50 ? '半額' : '3割引', en: `${d}% off`, ko: `${d}% 할인`, zh: d === 50 ? '半价' : '7折' }))],
    rows: [1, 2, 3, 4, 5].map((k) => [people[l](k).replace('1 people', '1 person'), ...[30, 50].map((d) => { const r = run(50000, 10, k, d); return `${y(r.guestPrice, l)} / ${y(r.organizerPrice, l)}`; })]),
    note: pick(l, { ja: '飲む人の金額は100円単位で切り上げ、飲まない人の割引後の金額は切り捨てています。', en: 'Drinkers’ amounts are rounded up to 100 yen; discounted amounts are rounded down.', ko: '마시는 사람의 금액은 100엔 단위로 올리고, 할인된 금액은 내렸습니다.', zh: '喝酒的人按100日元向上取整，优惠后的金额向下取整。' }),
  }),
  'hasuu-shori': (l) => ({
    caption: pick(l, { ja: '早見表: 1人分を100円単位で四捨五入すると、どれくらい足りなくなるか', en: 'Table: how often rounding to the nearest 100 yen leaves you short', ko: '표: 1인분을 100엔 단위로 반올림하면 얼마나 모자라는가', zh: '速查表：每人金额按100日元四舍五入时，会差多少钱' }),
    head: [pick(l, { ja: '総人数', en: 'Group size', ko: '총 인원', zh: '总人数' }), pick(l, { ja: '足りなくなる割合', en: 'Chance of a shortfall', ko: '모자라는 비율', zh: '不够的比例' }), pick(l, { ja: '不足の平均', en: 'Average shortfall', ko: '평균 부족액', zh: '平均差额' }), pick(l, { ja: '不足の最大', en: 'Largest shortfall', ko: '최대 부족액', zh: '最大差额' })],
    rows: [5, 8, 10, 15, 20, 30].map((n) => { const r = roundingShort(n); return [people[l](n), `${r.rate.toFixed(1)}%`, y(r.avg, l), y(r.max, l)]; }),
    note: pick(l, { ja: '費用を10円刻みで変えて計算。平均は、足りなくなった場合だけの平均です。', en: 'Calculated for bills in 10-yen steps. The average covers only the cases with a shortfall.', ko: '비용을 10엔 단위로 바꾸어 계산. 평균은 모자란 경우만의 평균입니다.', zh: '费用以10日元为一档计算。平均值只统计不够的情况。' }),
  }),
  'kaihi-takasugi': (l) => ({
    caption: pick(l, { ja: '早見表: 30,000円・10人(幹事1人)で、幹事の利益を変えたときの参加者1人の金額', en: 'Table: price per participant by organizer’s profit (30,000 yen, 10 people, 1 organizer)', ko: '표: 30,000엔·10명(간사 1명)에서 간사의 이익을 바꿨을 때 참가자 1명의 금액', zh: '速查表：30,000日元、10人（1名组织者），改变组织者利润时每位参加者的金额' }),
    head: [pick(l, { ja: '幹事の利益', en: 'Profit', ko: '간사의 이익', zh: '组织者利润' }), pick(l, { ja: '幹事も同じ金額', en: 'Organizer pays the same', ko: '간사도 같은 금액', zh: '组织者付相同金额' }), pick(l, { ja: '幹事は無料', en: 'Organizer pays nothing', ko: '간사 무료', zh: '组织者免费' })],
    rows: [0, 1000, 2000, 3000, 4500, 6000].map((p) => [y(p, l), ...[0, 100].map((d) => { const g = run(30000, 10, 1, d, p).guestPrice; return `${y(g, l)} (${times[l](g / 3000)})`; })]),
    note: pick(l, { ja: '100円単位の切り上げ。かっこの中は基本料金3,000円に対する倍率です。', en: 'Rounded up to 100 yen. Brackets show the ratio to the basic 3,000 yen.', ko: '100엔 단위 올림. 괄호 안은 기본 요금 3,000엔에 대한 배율입니다.', zh: '按100日元向上取整。括号内是相对基本费用3,000日元的倍数。' }),
  }),
  'warikan-kizami': (l) => ({
    caption: pick(l, { ja: '早見表: 切り上げの単位ごとの、余りの平均', en: 'Table: average leftover by rounding step', ko: '표: 올림 단위별 남는 돈의 평균', zh: '速查表：不同取整单位的平均余额' }),
    head: [pick(l, { ja: '総人数', en: 'Group size', ko: '총 인원', zh: '总人数' }), ...KIZAMI.units.map((u) => pick(l, { ja: `${u.toLocaleString('en-US')}円単位`, en: `${y(u, l)} steps`, ko: `${y(u, l)} 단위`, zh: `${y(u, l)}单位` }))],
    rows: KIZAMI.people.map((n) => [people[l](n), ...KIZAMI.units.map((u) => y(leftover(n, u).avg, l))]),
    note: pick(l, { ja: '1人3,000円以上6,000円未満になる費用を、10円刻みで全部計算した平均です。最大は、平均の約2倍です。', en: 'Every bill in 10-yen steps where the share is 3,000 to under 6,000 yen. The largest is about twice the average.', ko: '1인 3,000엔 이상 6,000엔 미만이 되는 비용을 10엔 간격으로 모두 계산한 평균입니다. 최대는 평균의 약 2배입니다.', zh: '人均3,000日元以上、不满6,000日元的费用，以10日元为一档全部计算的平均值。最大值约为平均值的2倍。' }),
  }),
  home: (l) => ({
    caption: pick(l, { ja: '割り勘の早見表(1人分・100円単位で切り上げ)', en: 'Split-the-bill table (per person, rounded up to 100 yen)', ko: '더치페이 빠른 표(1인분, 100엔 단위 올림)', zh: 'AA制速查表（每人金额，按100日元向上取整）' }),
    head: [pick(l, { ja: '費用の合計', en: 'Total bill', ko: '비용 합계', zh: '费用合计' }), ...[5, 8, 10, 15, 20].map((n) => people[l](n))],
    rows: [20000, 30000, 40000, 50000, 60000, 80000, 100000].map((e) => [y(e, l), ...[5, 8, 10, 15, 20].map((n) => y(run(e, n, 1, 0).guestPrice, l))]),
    note: pick(l, { ja: '全員が同じ金額を払うときの表です。割引や幹事の利益を入れるときは、上の計算を使ってください。', en: 'For groups where everyone pays the same. Use the calculator above to add a discount or profit.', ko: '모두 같은 금액을 낼 때의 표입니다. 할인이나 간사의 이익을 넣을 때는 위의 계산을 이용하세요.', zh: '适用于每人付相同金额的情况。需要加入优惠或利润时，请使用上面的计算。' }),
  }),
};

export const TABLE_SLUGS = Object.keys(MAKE).filter((k) => k !== 'home');
/** その記事の早見表。表がない記事と、日英韓中以外の言語は null */
export const tableOf = (key: string, lang: Lang): Table | null => (['ja', 'en', 'ko', 'zh'].includes(lang) ? MAKE[key]?.(lang as L4) ?? null : null);
