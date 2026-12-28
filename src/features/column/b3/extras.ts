import type { Extra } from '../figures';

/** 第4弾の記事の図。数値は環境省・厚生労働省・国税庁・消費者庁のページと、自分で計算した値。 */
export const EXTRA_B3: Record<string, Extra> = {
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
};
