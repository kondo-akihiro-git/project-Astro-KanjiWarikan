import type { Extra } from '../figures';

/** 第3弾の記事の図。罰則の数字は警察庁のページ、計算例は自分で計算した値。 */
export const EXTRA_B2: Record<string, Extra> = {
  'insyu-shuhensha#0': { kind: 'calc', hi: -1, text: {
    ja: ['帰りの足の費用の計算例。乗る人で割ります。', 'タクシー代と代行代を、乗る人数で割った1人分です。', '帰りの費用の計算例', 'タクシー代 3,200円 ÷ 4人 = 800円', '代行代(例)6,000円 ÷ 3人 = 2,000円', '飲み会代とは別に、先に案内する'],
    en: ['Example of splitting the trip-home cost among the riders.', 'Taxi fare and designated-driver fee divided by the number of riders.', 'Trip-home cost examples', 'Taxi ¥3,200 ÷ 4 people = ¥800', 'Designated driver (example) ¥6,000 ÷ 3 = ¥2,000', 'Announce it apart from the party fee'],
    ko: ['귀가 비용을 타는 사람끼리 나누는 계산 예.', '택시비와 대리운전비를 타는 인원으로 나눈 1인분입니다.', '귀가 비용 계산 예', '택시비 3,200엔 ÷ 4명 = 800엔', '대리운전비(예) 6,000엔 ÷ 3명 = 2,000엔', '회식비와 별도로 미리 안내'],
    zh: ['按乘坐人数分摊回家费用的计算示例。', '出租车费和代驾费除以乘坐人数后的每人金额。', '回家费用计算示例', '出租车费3,200日元 ÷ 4人 = 800日元', '代驾费(示例)6,000日元 ÷ 3人 = 2,000日元', '与聚餐费分开，提前通知'],
  } },
  'insyu-shuhensha#1': { kind: 'bars', values: [5, 3], unit: '年', hi: 0, text: {
    ja: ['運転者が酒酔い運転をしたときの、拘禁刑の上限。車両を提供した人は5年、酒類を提供・同乗した人は3年。', '警察庁のページによる。罰金はそれぞれ100万円・50万円以下です。', '周りの人の拘禁刑の上限(酒酔い運転の場合)', '車両等を提供した人', '酒類を提供・同乗した人'],
    en: ['Maximum imprisonment for others when the driver was intoxicated: 5 years for providing a vehicle, 3 years for serving alcohol or riding along.', 'Per the National Police Agency. Fines are up to ¥1,000,000 and ¥500,000.', 'Maximum imprisonment for others (intoxicated driving)', 'Provided a vehicle', 'Served alcohol or rode along'],
    ko: ['운전자가 만취 운전을 했을 때 주변 사람의 구금형 상한. 차량 제공 5년, 술 제공·동승 3년.', '경찰청 페이지에 따릅니다. 벌금은 각각 100만 엔·50만 엔 이하입니다.', '주변 사람의 구금형 상한(만취 운전의 경우)', '차량 등을 제공한 사람', '술을 제공·동승한 사람'],
    zh: ['驾驶者醉酒驾驶时，周边人员拘禁刑的上限：提供车辆5年，提供酒或同乘3年。', '依据警察厅页面。罚款分别为100万、50万日元以下。', '周边人员拘禁刑上限(醉酒驾驶时)', '提供车辆等的人', '提供酒或同乘的人'],
  } },
  'insyu-shuhensha#2': { kind: 'flow', text: {
    ja: ['幹事が事前にできる4つのこと。', '案内と出欠の段階で決めておくと、当日に迷いません。', '幹事が事前にすること', '案内に「車で来たら飲まない」と書く', '出欠のときに帰りの手段を聞く', '飲まない人を決め、お店にも伝える', '帰りの足の費用を先に案内する'],
    en: ['Four things an organizer can do beforehand.', 'Decide them at the notice and attendance stage, so nobody is unsure on the day.', 'What an organizer does beforehand', 'Write “no drinking if you drive” in the notice', 'Ask how people get home when taking attendance', 'Pick a non-drinker and tell the restaurant', 'Announce the trip-home cost first'],
    ko: ['간사가 미리 할 수 있는 4가지.', '안내와 출석 단계에서 정해 두면 당일에 헤매지 않습니다.', '간사가 미리 할 일', '안내문에 ‘차로 오면 마시지 않기’ 쓰기', '출석을 받을 때 귀가 수단 묻기', '마시지 않을 사람을 정해 가게에도 전하기', '귀가 비용을 먼저 안내하기'],
    zh: ['组织者可以提前做的4件事。', '在通知和统计出席阶段就定好，当天就不会犹豫。', '组织者要提前做的事', '通知里写明“开车来就不喝酒”', '统计出席时询问回家方式', '定好不喝酒的人并告诉店家', '先通知回家的费用'],
  } },
  'kyusei-alcohol#0': { kind: 'calc', hi: -1, text: {
    ja: ['救急車を呼ぶ目安となるサイン。', '厚生労働省の説明に挙げられているサインです。迷ったら呼びます。', '救急車を呼ぶ目安のサイン', '大いびきで、痛みに反応しない', '揺すっても呼びかけても反応しない', '体が冷たくなっている', '倒れて口から泡を吐いている', '呼吸が不安定'],
    en: ['Signs that mean you should call an ambulance.', 'These signs are listed in the ministry’s explanation. If in doubt, call.', 'Signs to call an ambulance', 'Loud snoring, no reaction to pain', 'No reaction to shaking or calling', 'The body feels cold', 'Collapsed, foaming at the mouth', 'Unstable breathing'],
    ko: ['구급차를 부를 기준이 되는 신호.', '후생노동성 설명에 꼽힌 신호입니다. 망설여지면 부릅니다.', '구급차를 부를 기준 신호', '크게 코를 골며 통증에 반응 없음', '흔들고 불러도 반응 없음', '몸이 차가워짐', '쓰러져 입에서 거품을 뱉음', '호흡이 불안정'],
    zh: ['需要叫救护车的信号。', '这些是厚生劳动省说明中列出的信号。拿不准就叫。', '叫救护车的信号', '大声打鼾，对疼痛无反应', '摇晃、呼唤都没反应', '身体变冷', '倒下口吐白沫', '呼吸不稳定'],
  } },
  'kyusei-alcohol#1': { kind: 'bars', values: [0.3, 0.4], unit: '%', hi: 1, text: {
    ja: ['血中アルコール濃度の目安。0.3%を超えると泥酔期、0.4%を超えると昏睡期。', '厚生労働省の説明による。命に危険が及ぶことがあります。', '血中アルコール濃度の目安', '泥酔期(もうろう状態)', '昏睡期'],
    en: ['Blood alcohol guide: above 0.3% is the stupor stage, above 0.4% the coma stage.', 'Per the ministry’s explanation. Life can be at risk.', 'Blood alcohol levels', 'Stupor stage', 'Coma stage'],
    ko: ['혈중 알코올 농도 기준. 0.3% 초과 만취기, 0.4% 초과 혼수기.', '후생노동성 설명에 따릅니다. 생명에 위험이 미칠 수 있습니다.', '혈중 알코올 농도 기준', '만취기(몽롱 상태)', '혼수기'],
    zh: ['血液酒精浓度参考：超过0.3%为泥醉期，超过0.4%为昏睡期。', '依据厚生劳动省的说明。可能危及生命。', '血液酒精浓度参考', '泥醉期(朦胧状态)', '昏睡期'],
  } },
  'kyusei-alcohol#2': { kind: 'flow', text: {
    ja: ['周りの人にできる救護の5つ。', '意識が下がっている人を無理に吐かせてはいけません。', '救護の5つ', '絶対に1人にしない', '衣服をゆるめて楽にする', '毛布をかけて体温低下を防ぐ', '吐いたもので窒息しないよう横向きに寝かせる', '吐きそうなら、横向きのまま吐かせる'],
    en: ['Five things people nearby can do.', 'Do not force a person with reduced consciousness to vomit.', 'Five rescue steps', 'Never leave the person alone', 'Loosen their clothing', 'Cover with a blanket to keep warm', 'Lay them on their side to avoid choking', 'If they vomit, keep them on their side'],
    ko: ['주변 사람이 할 수 있는 구호 5가지.', '의식이 떨어진 사람을 억지로 토하게 해서는 안 됩니다.', '구호 5가지', '절대 혼자 두지 않기', '옷을 느슨하게 하기', '담요로 체온 저하 막기', '질식하지 않게 옆으로 눕히기', '토할 것 같으면 옆으로 누운 채로'],
    zh: ['周围的人能做的5个救护步骤。', '不能强迫意识下降的人呕吐。', '5个救护步骤', '绝不让他独自一人', '解开衣物让他舒适', '盖毯子防止体温下降', '侧卧避免被呕吐物窒息', '想吐时保持侧卧让他吐'],
  } },
  'tabenokoshi-3010#0': { kind: 'calc', hi: -1, text: {
    ja: ['3010運動を会の時間に当てはめた計算例。', '120分の会なら40分、会の3分の1です。', '3010運動の時間(120分の会)', '乾杯後の30分: 自分の席で料理を楽しむ', 'お開き前の10分: 自分の席で料理を楽しむ', '合計: 30 + 10 = 40分', '40 ÷ 120 = 約33%(3分の1)'],
    en: ['The 3010 campaign applied to the length of an event.', 'In a 120-minute party it is 40 minutes, a third of the event.', 'The 3010 minutes (120-minute party)', 'First 30 minutes after the toast: stay in your seat', 'Last 10 minutes: stay in your seat', 'Total: 30 + 10 = 40 minutes', '40 ÷ 120 = about 33% (one third)'],
    ko: ['3010 운동을 모임 시간에 대입한 계산 예.', '120분 모임이라면 40분, 모임의 3분의 1입니다.', '3010 운동의 시간(120분 모임)', '건배 후 30분: 자기 자리에서 음식 즐기기', '마무리 전 10분: 자기 자리에서 음식 즐기기', '합계: 30 + 10 = 40분', '40 ÷ 120 = 약 33%(3분의 1)'],
    zh: ['把3010运动套用到聚餐时长的计算示例。', '120分钟的聚餐是40分钟，占三分之一。', '3010运动的时间(120分钟的聚餐)', '干杯后30分钟：坐在自己座位享用料理', '散席前10分钟：坐在自己座位享用料理', '合计: 30 + 10 = 40分钟', '40 ÷ 120 = 约33%(三分之一)'],
  } },
  'tabenokoshi-3010#1': { kind: 'bars', values: [33, 44], unit: '%', hi: 1, text: {
    ja: ['会の長さ別に、3010運動の40分が占める割合。120分の会は約33%、90分の会は約44%。', '会が短いほど、40分の割合が大きくなります。', '40分が会の時間に占める割合', '120分の会', '90分の会'],
    en: ['Share of the 40 minutes by event length: about 33% of 120 minutes, 44% of 90.', 'The shorter the event, the bigger the share.', 'Share of event time taken by the 40 minutes', '120-minute party', '90-minute party'],
    ko: ['모임 길이별 3010 운동 40분의 비율. 120분 모임은 약 33%, 90분 모임은 약 44%.', '모임이 짧을수록 40분의 비율이 커집니다.', '40분이 모임 시간에서 차지하는 비율', '120분 모임', '90분 모임'],
    zh: ['按聚餐时长看3010运动40分钟的占比：120分钟约33%，90分钟约44%。', '聚餐越短，40分钟的占比越大。', '40分钟占聚餐时间的比例', '120分钟的聚餐', '90分钟的聚餐'],
  } },
  'tabenokoshi-3010#2': { kind: 'flow', text: {
    ja: ['幹事が料理の無駄を減らす4つの手順。', '人数が固まる日を決め、その日にお店へ連絡します。', '料理の無駄を減らす手順', '参加者に食べられないものを聞く', '人数が固まる日を決める', 'その日に、お店へ人数を連絡', '大皿は少なめに頼み、足りなければ追加'],
    en: ['Four steps for an organizer to cut wasted food.', 'Set a date when the head count is fixed and contact the restaurant then.', 'Steps to cut wasted food', 'Ask guests what they cannot eat', 'Set the date the head count is fixed', 'On that day, tell the restaurant the count', 'Order platters a bit short, then add more'],
    ko: ['간사가 음식 낭비를 줄이는 4단계.', '인원이 확정되는 날을 정해 그날 가게에 연락합니다.', '음식 낭비를 줄이는 순서', '참가자에게 못 먹는 음식 묻기', '인원이 확정되는 날 정하기', '그날 가게에 인원 연락', '큰 접시는 적게 주문하고 모자라면 추가'],
    zh: ['组织者减少浪费食物的4个步骤。', '定一个人数确定的日子，当天联系店家。', '减少浪费食物的步骤', '问参加者有什么不能吃', '定下人数确定的日子', '当天向店家通知人数', '大盘菜少点，不够再加'],
  } },
};
