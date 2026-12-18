import type { Extra } from '../figures';

/** 第4弾の記事の図。数値は環境省・厚生労働省・国税庁・消費者庁のページと、自分で計算した値。 */
export const EXTRA_B3: Record<string, Extra> = {
  'wbgt-event#0': { kind: 'calc', hi: -1, text: {
    ja: ['暑さ指数の5つの区分と運動の目安。', '環境省の熱中症予防情報サイトの表による。', '暑さ指数の区分(運動の目安)', '31以上 危険: 運動は原則中止', '28以上31未満 厳重警戒: 激しい運動は中止', '25以上28未満 警戒: 積極的に休息', '21以上25未満 注意: 積極的に水分補給', '21未満 ほぼ安全: 適時水分補給'],
    en: ['Five heat-index categories and exercise guidance.', 'From the Ministry of the Environment’s heatstroke site.', 'Heat index categories', '31+ Danger: stop exercise', '28 to <31 Severe warning: no hard exercise', '25 to <28 Warning: rest actively', '21 to <25 Caution: drink actively', 'Under 21 Almost safe: drink as needed'],
    ko: ['더위 지수의 5가지 구분과 운동 기준.', '환경성 열사병 예방 정보 사이트의 표에 따릅니다.', '더위 지수 구분(운동 기준)', '31 이상 위험: 운동 원칙 중지', '28~31 미만 엄중 경계: 격렬한 운동 중지', '25~28 미만 경계: 적극적으로 휴식', '21~25 미만 주의: 적극적으로 수분 보충', '21 미만 거의 안전: 수시 수분 보충'],
    zh: ['暑热指数的5个等级与运动参考。', '依据环境省中暑预防信息网站的表格。', '暑热指数等级(运动参考)', '31以上 危险: 原则上停止运动', '28至31未满 严重警戒: 停止剧烈运动', '25至28未满 警戒: 积极休息', '21至25未满 注意: 积极补水', '21未满 基本安全: 适时补水'],
  } },
  'wbgt-event#1': { kind: 'bars', values: [33, 35], unit: '', hi: 1, text: {
    ja: ['警戒アラートは33、特別警戒アラートは35(予測値)で発表。', '環境省のページによる。特別警戒は都道府県内の全地点が対象です。', '暑さ指数のアラートが出る数値(予測値)', '熱中症警戒アラート', '熱中症特別警戒アラート'],
    en: ['Alert at 33, special alert at 35 (forecast values).', 'Per the ministry’s pages. The special alert covers all points in a prefecture.', 'Heat index values for alerts (forecast)', 'Heatstroke alert', 'Special heatstroke alert'],
    ko: ['경계 알림은 33, 특별 경계 알림은 35(예측값)에서 발표.', '환경성 페이지에 따릅니다. 특별 경계는 도도부현 내 모든 지점이 대상입니다.', '더위 지수 알림이 나오는 수치(예측값)', '열사병 경계 알림', '열사병 특별 경계 알림'],
    zh: ['警戒预警在33、特别警戒预警在35(预测值)时发布。', '依据环境省页面。特别警戒针对都道府县内所有地点。', '暑热指数预警发布的数值(预测值)', '中暑警戒预警', '中暑特别警戒预警'],
  } },
  'wbgt-event#2': { kind: 'calc', hi: -1, text: {
    ja: ['飲み物の費用の計算例(12人)。', '1人1,000mLで見積もります。', '飲み物の見積もり(12人)', '1人1,000mL × 12人 = 12,000mL', '2Lボトル: 12,000 ÷ 2,000 = 6本', '1本150円(例): 6 × 150 = 900円', '1人あたり: 900 ÷ 12 = 75円'],
    en: ['Example of a drinks budget for 12 people.', 'Estimated at 1,000 mL per person.', 'Drinks estimate (12 people)', '1,000 mL × 12 = 12,000 mL', '2 L bottles: 12,000 ÷ 2,000 = 6', '¥150 each (example): 6 × 150 = ¥900', 'Per person: 900 ÷ 12 = ¥75'],
    ko: ['음료 비용 계산 예(12명).', '1인 1,000mL로 견적을 냅니다.', '음료 견적(12명)', '1인 1,000mL × 12명 = 12,000mL', '2L 병: 12,000 ÷ 2,000 = 6병', '1병 150엔(예): 6 × 150 = 900엔', '1인당: 900 ÷ 12 = 75엔'],
    zh: ['饮料费用的计算示例(12人)。', '按每人1,000mL估算。', '饮料估算(12人)', '每人1,000mL × 12人 = 12,000mL', '2升瓶: 12,000 ÷ 2,000 = 6瓶', '每瓶150日元(示例): 6 × 150 = 900日元', '人均: 900 ÷ 12 = 75日元'],
  } },
  'bbq-shokuchudoku#0': { kind: 'calc', hi: 0, text: {
    ja: ['肉の加熱と保存の温度の目安。', '厚生労働省のページに書かれた数字です。', '温度の目安', '加熱: 中心部75℃で1分間以上', '生のひき肉製品: 中心まで加熱', '冷蔵庫: 10℃以下', '冷凍庫: −15℃以下', '残り物の温め直し: 75℃以上'],
    en: ['Temperature guides for cooking and storage.', 'Figures from the Ministry of Health, Labour and Welfare’s pages.', 'Temperature guide', 'Cook: 75°C at the center for 1+ minute', 'Ground meat: cook to the center', 'Fridge: 10°C or below', 'Freezer: −15°C or below', 'Reheat leftovers: 75°C or more'],
    ko: ['고기 가열과 보관 온도 기준.', '후생노동성 페이지에 적힌 숫자입니다.', '온도 기준', '가열: 중심부 75℃에서 1분 이상', '생 다짐육 제품: 중심까지 가열', '냉장고: 10℃ 이하', '냉동고: −15℃ 이하', '남은 음식 데우기: 75℃ 이상'],
    zh: ['肉的加热与保存温度参考。', '这些数字来自厚生劳动省的页面。', '温度参考', '加热: 中心75℃保持1分钟以上', '生肉馅制品: 加热到中心', '冰箱: 10℃以下', '冷冻室: −15℃以下', '剩菜再加热: 75℃以上'],
  } },
  'bbq-shokuchudoku#1': { kind: 'flow', text: {
    ja: ['細菌による食中毒の予防の3原則を、BBQに当てはめた例。', '原則は「つけない」「増やさない」「やっつける」です。', '食中毒予防の3原則', 'つけない: 生肉の道具と食べる道具を分ける', '増やさない: 冷やして運び、長く置かない', 'やっつける: 中心まで加熱する'],
    en: ['The three principles for bacterial food poisoning, applied to a barbecue.', 'The principles are: keep it off, do not let it grow, kill it.', 'Three principles', 'Keep off: separate raw-meat and eating tools', 'Do not grow: carry cold, do not leave out', 'Kill: cook to the center'],
    ko: ['세균성 식중독 예방의 3원칙을 바비큐에 적용한 예.', '원칙은 ‘묻히지 않는다’, ‘늘리지 않는다’, ‘죽인다’입니다.', '식중독 예방 3원칙', '묻히지 않기: 날고기 도구와 먹는 도구 분리', '늘리지 않기: 차게 운반, 오래 두지 않기', '죽이기: 중심까지 가열'],
    zh: ['把细菌性食物中毒预防三原则套用到烧烤的示例。', '原则是不沾上、不繁殖、杀灭。', '预防食物中毒三原则', '不沾上: 生肉工具与吃的工具分开', '不繁殖: 冷藏运输，不长时间放置', '杀灭: 加热到中心'],
  } },
  'bbq-shokuchudoku#2': { kind: 'calc', hi: -1, text: {
    ja: ['肉の費用の計算例(12人)。', '単価の100gあたり300円は例です。', '肉の費用の見積もり(12人)', '肉の量: 200g × 12人 = 2,400g', '単価(例): 100gあたり300円', '肉の費用: 24 × 300 = 7,200円', '1人あたり: 7,200 ÷ 12 = 600円'],
    en: ['Example of the meat cost for 12 people.', '¥300 per 100 g is an example.', 'Meat cost estimate (12 people)', 'Amount: 200 g × 12 = 2,400 g', 'Price (example): ¥300 per 100 g', 'Cost: 24 × 300 = ¥7,200', 'Per person: 7,200 ÷ 12 = ¥600'],
    ko: ['고기 비용 계산 예(12명).', '100g당 300엔은 예입니다.', '고기 비용 견적(12명)', '고기 양: 200g × 12명 = 2,400g', '단가(예): 100g당 300엔', '고기 비용: 24 × 300 = 7,200엔', '1인당: 7,200 ÷ 12 = 600엔'],
    zh: ['肉类费用的计算示例(12人)。', '每100g 300日元是示例。', '肉类费用估算(12人)', '肉量: 200g × 12人 = 2,400g', '单价(示例): 每100g 300日元', '肉类费用: 24 × 300 = 7,200日元', '人均: 7,200 ÷ 12 = 600日元'],
  } },
  'invoice-ryoshusho#0': { kind: 'calc', hi: -1, text: {
    ja: ['インボイスの6つの記載事項。', '国税庁のページに挙げられた事項です。', 'インボイスの6つの記載事項', '1 交付先の氏名または名称', '2 売手の名称と登録番号', '3 取引年月日', '4 取引内容(軽減税率の対象の旨)', '5 税率ごとの対価の合計と適用税率', '6 税率ごとの消費税額等'],
    en: ['Six items an invoice must contain.', 'Items listed on the National Tax Agency’s page.', 'Six items on an invoice', '1 Name of the recipient', '2 Seller’s name and registration no.', '3 Date of the transaction', '4 Details (reduced-rate items noted)', '5 Total and rate for each tax rate', '6 Consumption tax for each rate'],
    ko: ['인보이스의 6가지 기재 사항.', '국세청 페이지에 나온 사항입니다.', '인보이스의 6가지 기재 사항', '1 교부받는 쪽의 이름 또는 명칭', '2 판매자의 명칭과 등록 번호', '3 거래 연월일', '4 거래 내용(경감세율 대상이라는 뜻)', '5 세율별 대가 합계와 적용 세율', '6 세율별 소비세액 등'],
    zh: ['发票的6项记载事项。', '国税厅页面列出的事项。', '发票的6项记载事项', '1 接收方的姓名或名称', '2 卖方名称与登记号码', '3 交易年月日', '4 交易内容(注明轻减税率品目)', '5 按税率列出的对价合计与税率', '6 按税率列出的消费税额等'],
  } },
  'invoice-ryoshusho#1': { kind: 'flow', text: {
    ja: ['会食のあと、領収書で確かめる順番。', '全部が書かれていれば、領収書でもインボイスになります。', '領収書で確かめる順番', '登録番号があるか', '取引年月日と、取引の内容', '税率ごとの合計と、税率', '消費税額等と、宛名(会社名)'],
    en: ['What to check on the receipt after a dinner.', 'If everything is written, a receipt can be an invoice.', 'Order of checks on a receipt', 'Is there a registration number?', 'Date and details of the transaction', 'Total and rate for each tax rate', 'Consumption tax and the recipient’s name'],
    ko: ['회식 후 영수증에서 확인할 순서.', '모두 적혀 있으면 영수증도 인보이스가 됩니다.', '영수증 확인 순서', '등록 번호가 있는가', '거래 연월일과 거래 내용', '세율별 합계와 세율', '소비세액 등과 수신처(회사 이름)'],
    zh: ['聚餐后在收据上确认的顺序。', '全部写齐的话，收据也可以是发票。', '收据确认顺序', '有没有登记号码', '交易年月日与交易内容', '按税率列出的合计与税率', '消费税额等与接收方(公司名)'],
  } },
  'invoice-ryoshusho#2': { kind: 'calc', hi: -1, text: {
    ja: ['領収書の合計と、集めた金額を合わせる計算例。', '8人で割り切れる金額の例です。', '領収書の合計と集めた金額', '領収書の合計: 52,800円', '1人あたり: 52,800 ÷ 8人 = 6,600円', '集めた金額: 6,600 × 8 = 52,800円', '一致していれば、確認は完了'],
    en: ['Matching the receipt total with the amount collected.', 'An example that divides evenly among 8 people.', 'Receipt total vs amount collected', 'Receipt total: ¥52,800', 'Per person: 52,800 ÷ 8 = ¥6,600', 'Collected: 6,600 × 8 = ¥52,800', 'If they match, the check is done'],
    ko: ['영수증 합계와 걷은 금액을 맞추는 계산 예.', '8명으로 나누어떨어지는 금액의 예입니다.', '영수증 합계와 걷은 금액', '영수증 합계: 52,800엔', '1인당: 52,800 ÷ 8명 = 6,600엔', '걷은 금액: 6,600 × 8 = 52,800엔', '일치하면 확인 완료'],
    zh: ['核对收据合计与收到金额的计算示例。', '这是8人刚好除尽的金额示例。', '收据合计与收到金额', '收据合计: 52,800日元', '人均: 52,800 ÷ 8人 = 6,600日元', '收到金额: 6,600 × 8 = 52,800日元', '一致即核对完毕'],
  } },
  'allergy-kanji#0': { kind: 'calc', hi: -1, text: {
    ja: ['アレルギー表示の品目の主な変更。', '消費者庁のお知らせに書かれた日付です。', '品目の主な変更(消費者庁のお知らせ)', '2023年3月9日: くるみを追加', '2026年4月1日: カシューナッツを追加', '準ずるもの 2019年9月19日: アーモンド追加', '準ずるもの 2024年3月28日: マカダミア追加', '準ずるもの 2024年3月28日: まつたけ削除'],
    en: ['Main changes to the allergen list.', 'Dates from the Consumer Affairs Agency’s notices.', 'Main changes (agency notices)', 'Mar 9, 2023: walnuts added', 'Apr 1, 2026: cashew nuts added', 'Equivalent items Sep 19, 2019: almonds added', 'Equivalent items Mar 28, 2024: macadamia added', 'Equivalent items Mar 28, 2024: matsutake removed'],
    ko: ['알레르기 표시 품목의 주요 변경.', '소비자청 공지에 적힌 날짜입니다.', '품목의 주요 변경(소비자청 공지)', '2023년 3월 9일: 호두 추가', '2026년 4월 1일: 캐슈넛 추가', '준하는 것 2019년 9월 19일: 아몬드 추가', '준하는 것 2024년 3월 28일: 마카다미아 추가', '준하는 것 2024년 3월 28일: 송이버섯 삭제'],
    zh: ['过敏标识品目的主要变更。', '日期来自消费者厅的通知。', '品目的主要变更(消费者厅通知)', '2023年3月9日: 追加核桃', '2026年4月1日: 追加腰果', '相当品目 2019年9月19日: 追加杏仁', '相当品目 2024年3月28日: 追加澳洲坚果', '相当品目 2024年3月28日: 删除松茸'],
  } },
  'allergy-kanji#1': { kind: 'flow', text: {
    ja: ['幹事が事前に聞く4つのこと。', '聞いた内容は、必要なお店の人にだけ伝えます。', '幹事が事前にすること', '出欠のとき、食べられないものを聞く', '症状の重さと、少量でもだめかを聞く', '必要なお店の人にだけ伝える', '予約のとき、食品名と人数を伝える'],
    en: ['Four things an organizer asks beforehand.', 'Share the answers only with the restaurant staff who need them.', 'What an organizer does beforehand', 'Ask what people cannot eat', 'Ask severity and whether a little is a problem', 'Tell only the staff who need to know', 'When booking, give food names and number'],
    ko: ['간사가 미리 묻는 4가지.', '들은 내용은 필요한 가게 사람에게만 전합니다.', '간사가 미리 할 일', '출석 때 먹지 못하는 것 묻기', '증상의 정도와 소량도 안 되는지 묻기', '필요한 가게 사람에게만 전하기', '예약 때 식품 이름과 인원 전하기'],
    zh: ['组织者事先要问的4件事。', '问到的内容只告诉需要的店员。', '组织者事先要做的事', '统计出席时问不能吃什么', '问症状轻重和少量是否也不行', '只告诉需要的店员', '预约时告知食品名称与人数'],
  } },
  'allergy-kanji#2': { kind: 'calc', hi: -1, text: {
    ja: ['別メニューの追加費用を全員で分ける例。', '本人が払うか全員で分けるかは、先に決めます。', '追加費用を分ける例', '追加の費用: 1,000円', '全員で分ける(10人): 1,000 ÷ 10 = 100円', '分け方は、案内に書いておく'],
    en: ['Example of sharing the extra cost of a separate dish.', 'Decide in advance whether the person pays or everyone shares.', 'Sharing the extra cost', 'Extra cost: ¥1,000', 'Shared by 10 people: 1,000 ÷ 10 = ¥100', 'Put the split in the notice'],
    ko: ['별도 메뉴의 추가 비용을 모두가 나누는 예.', '본인이 낼지 모두가 나눌지 미리 정합니다.', '추가 비용을 나누는 예', '추가 비용: 1,000엔', '모두가 나눔(10명): 1,000 ÷ 10 = 100엔', '나누는 방법은 안내문에 쓰기'],
    zh: ['全员分摊单独菜品额外费用的示例。', '由本人承担还是大家分摊，要提前定好。', '分摊额外费用的示例', '额外费用: 1,000日元', '全员分摊(10人): 1,000 ÷ 10 = 100日元', '分摊方法写进通知'],
  } },
};
