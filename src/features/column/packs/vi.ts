import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('vi');

/** Tiếng Việt. Nội dung chỉ nêu những gì nguồn trích dẫn nói; ví dụ tính bằng yên (¥) và làm tròn lên ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Bài viết', crumbLabel: 'Đường dẫn trang',
    tips: 'Điều nên biết', faq: 'Câu hỏi thường gặp', src: 'Nguồn', more: 'Bài liên quan', use: 'Mở máy tính', all: 'Tất cả bài viết', read: 'Đọc bài',
    checked: (d) => `Kiểm tra ngày ${d}. Số liệu và quy định có thể thay đổi. Với vấn đề thuế hoặc pháp lý, hãy hỏi thêm chuyên gia hoặc nguồn chính thức. Các biểu đồ được làm riêng cho trang này.`,
    idxTitle: 'Cẩm nang cho người tổ chức tiệc', idxDesc: 'Cẩm nang cho người tổ chức: chia tiền theo bậc, hệ số cho cấp trên, cách trả tiền ở các nước, nguồn gốc của «going Dutch» và nhiều hơn nữa. Có nguồn tham khảo.',
    idxLead: 'Nguồn được ghi ở cuối mỗi bài. Đây là ví dụ, không phải quy tắc: hãy cùng nhóm quyết định. Ví dụ tính bằng yên Nhật (¥) vì trang này xuất phát từ Nhật Bản.',
    faqTitle: 'Câu hỏi thường gặp: chia tiền và thu tiền', faqDesc: 'Giải đáp các câu hỏi thường gặp về chia tiền, thu tiền, làm tròn và cách dùng Kanji Warikan. Mỗi bài đều có nguồn.',
    faqLead: 'Các câu hỏi thường gặp của người tổ chức về chia tiền và thu tiền. Chi tiết nằm trong từng bài.', faqTool: 'Về công cụ này', faqBy: 'Câu hỏi từ từng bài',
    related: 'Liên quan', footer: 'Bài viết và câu hỏi thường gặp',
  },
  toolFaq: [
    { q: 'Kanji Warikan có miễn phí không?', a: 'Có, miễn phí.' },
    { q: 'Công cụ tính được gì?', a: 'Công cụ tính cách chia tiền theo bậc, trong đó mỗi người trả một số tiền khác nhau. Có hỗ trợ giảm giá cho người tổ chức và làm tròn lên theo đơn vị bạn chọn.' },
    { q: 'Tôi có thể dùng kết quả nguyên như vậy không?', a: 'Đó chỉ là một ví dụ cách chia. Hãy thống nhất với nhóm về mức giảm giá và việc xử lý số tiền dư.' },
  ],
  links: [['keisha-warikan', 'Cách chia tiền theo bậc'], ['kanji-shukin-tips', 'Năm mẹo thu tiền'], ['kaihi-takasugi', 'Cách kiểm tra mức đóng có quá cao không'], ['sekai-warikan', 'Cách trả tiền trên thế giới']],
  dict: {
    warnMore: 'Cách kiểm tra mức đóng có quá cao không',
    nav: { guide: 'Hướng dẫn', calc: 'Cách tính' },
    guidePage: {
      title: 'Hướng dẫn | Kanji Warikan', description: 'Hướng dẫn từng bước cho máy tính của người tổ chức, giải thích ngay trên màn hình thật.',
      h1: 'Hướng dẫn', lead: 'Khung đỏ cho biết mỗi bước áp dụng ở đâu. Chạm vào một vùng bất kỳ hoặc bấm «Tiếp» để xem lần lượt.',
      pins: ['Nhập tổng chi phí. «Làm tròn đến» đặt đơn vị làm tròn số tiền.', 'Dùng + và − để chọn tổng số người (gồm cả người tổ chức) và số người tổ chức.', 'Chọn khoản dư mà người tổ chức muốn: theo từng người tổ chức hoặc cho tất cả người tổ chức cộng lại.', 'Chọn mức giảm cho người tổ chức: 30%, một nửa, miễn phí hoặc phần trăm tùy ý. Chạm lần nữa để bỏ.', 'Bấm «Tính» để xem kết quả.', 'Xem số tiền khách và người tổ chức trả, tổng thu và khoản dư. Số tiền cao sẽ hiện một lưu ý nhỏ.'],
      tryIt: 'Mở máy tính', done: '✓ Đó là tất cả các bước', nav: ['Bước ', '◀ Quay lại', 'Tiếp ▶'],
    },
    calcPage: {
      title: 'Cách tính | Kanji Warikan', description: 'Cách Kanji Warikan xác định phần của mỗi người, giải thích bằng biểu đồ và ví dụ.',
      h1: 'Cách tính', lead: 'Chúng tôi tìm số tiền nhỏ nhất mỗi khách phải trả mà vẫn thu đủ số cần thiết.',
      stepsH: 'Bốn bước',
      steps: ['Xác định số tiền cần thu\nchi phí + khoản dư mong muốn', 'Tăng số tiền của khách\nmỗi lần một đơn vị làm tròn', 'Tính số tiền của người tổ chức\nsố tiền khách × (1 − giảm giá)\nlàm tròn xuống', 'Lấy số tiền khách đầu tiên\nmà thu đủ'],
      legend: { cost: 'Chi phí', profit: 'Khoản dư', guest: 'Số tiền khách', org: 'Số tiền người tổ chức' },
      exH: 'Ví dụ', exIntro: `Chi phí ${n.E}, 10 người (1 người tổ chức), người tổ chức miễn phí, khoản dư ${n.P}`,
      barCaption: 'Tổng thu = chi phí + khoản dư',
      exRows: [`Cần: ${n.E} + ${n.P} = ${n.need}`, `9 khách × ${n.prev} = ${n.prevSum} → chưa đủ`, `9 khách × ${n.g} = ${n.gSum} → đủ!`, `Người tổ chức trả ${n.f(0)}. Khoản dư = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Điều nên biết', notes: ['Tiền thu được không bao giờ thiếu so với chi phí.', 'Vì số tiền được làm tròn theo đơn vị đã chọn, khoản dư có thể cao hơn một chút so với số bạn nhập.'],
    },
  },
  fig: {
    keisha: ['Biểu đồ cột cho 10 người: 2 người tổ chức trả ¥1.700 mỗi người, 8 người còn lại trả ¥3.400 mỗi người.', '¥30.000 cho 10 người, 2 người tổ chức trả nửa giá (làm tròn lên ¥100).', 'Số tiền mỗi người (¥30.000 / 10 người)', 'NTC', '2 người tổ chức = một nửa / 8 người còn lại = như nhau'],
    shukin: ['Chia ¥10.000 cho 3 người: làm tròn xuống ¥3.333 (thiếu ¥1); làm tròn lên ¥3.334 (dư ¥2).', '¥10.000 ÷ 3 = ¥3.333,33… Hãy quyết định trước cách xử lý số lẻ.', '¥10.000 ÷ 3 người: phần lẻ', 'Làm tròn xuống', '¥3.333 × 3', '= ¥9.999 (thiếu ¥1)', '→ người tổ chức ứng ¥1', 'Làm tròn lên', '¥3.334 × 3', '= ¥10.002 (dư ¥2)', '→ giữ lại / để lần sau'],
    joshi: ['Khảo sát cách trả tiền tiệc công ty: chia đều 37%, công ty chi trả 27%, người lớn tuổi hơn trả 21%.', 'Cách trả tiền tiệc công ty (khảo sát của Basement Ups; bài viết không ghi ngày).', 'Tiệc công ty được trả như thế nào?', 'Chia đều', 'Công ty chi trả', 'Người lớn tuổi hơn trả'],
    world: ['Cách bốn nước xử lý hóa đơn. Hàn Quốc: người cấp trên thường trả. Trung Quốc: chủ tiệc trả. Đức: tiền boa tùy ý, làm tròn lên là phổ biến. Mỹ: tiền boa cộng thêm.', 'Khác nhau theo quốc gia, thế hệ và hoàn cảnh. Đây chỉ là xu hướng.', 'Hàn Quốc', 'Cấp trên / chủ tiệc trả', 'Người trẻ chia nhiều hơn', 'Trung Quốc', 'Thường chủ tiệc trả', 'Chia tiền: giữa bạn thân', 'Đức', 'Tiền boa tùy ý', 'Làm tròn lên là phổ biến', 'Mỹ', 'Tiền boa cộng vào hóa đơn', 'Kiểm tra xem đã tính chưa'],
    dutch: ['So sánh hai giả thuyết. Không tìm thấy bằng chứng cho giả thuyết lời lăng mạ từ các cuộc chiến Anh–Hà Lan; nguồn gốc từ tiếng lóng Mỹ thế kỷ 19 được cho là có khả năng hơn.', '«Dutch treat» được ghi nhận đầu tiên năm 1873 và «go Dutch» năm 1914.', 'Câu chuyện phổ biến', 'Lời lăng mạ từ các', 'cuộc chiến Anh–Hà Lan', '→ không tìm thấy bằng chứng', 'Quan điểm có khả năng hơn', 'Tiếng lóng Mỹ thế kỷ 19', 'Xuất hiện đầu tiên trên báo năm 1873', '→ nghĩa của «Dutch» còn tranh cãi'],
    history: ['Dòng thời gian: «kakushutsu» cuối thời Muromachi, «warimae» năm 1737, «warimae kanjo» năm 1867, «warikan» năm 1925.', 'Các năm là ví dụ cổ nhất được xác nhận trong một từ điển lớn của Nhật, chưa chắc là lúc từ bắt đầu được dùng.', 'thế kỷ 16', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» là cách nói tắt của «warimae kanjo»'],
    nomanai: ['Ba cách: mọi người trả như nhau, người không uống trả rẻ hơn một chút, hoặc tính đồ uống riêng.', 'Không có một đáp án đúng duy nhất. Hãy quyết định trước và ghi vào lời mời.', 'Như nhau cho mọi người', 'Đơn giản', 'nhưng có thể gây phàn nàn', 'Rẻ hơn cho người không uống', 'Giảm ¥500–1.000', 'Thông báo trước', 'Tính đồ uống riêng', 'Mỗi người trả phần mình uống', 'Mất công hơn'],
    alcohol: ['Ví dụ cồn nguyên chất: 500 ml bia 5% là 20 g, 350 ml chuhai 7% là 19,6 g, 500 ml chuhai 7% là 28 g và một go (180 ml) rượu sake 15% là 21,6 g.', 'Công thức: thể tích (ml) × nồng độ cồn ÷ 100 × 0,8. Nồng độ khác nhau tùy sản phẩm.', 'Cồn nguyên chất trong đồ uống thông thường', 'Bia 5% 500 ml', 'Lon chuhai 7% 350 ml', 'Lon chuhai 7% 500 ml', 'Sake 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Bốn bước của cách chia tiền theo bậc.', 'Các bước luôn như nhau. Nếu số người thay đổi, chỉ cần lặp lại theo thứ tự.', 'Cách tính', 'Xác định tổng chi phí', 'Xác định mức giảm của người tổ chức', 'Chia phần thiếu cho những người còn lại', 'Làm tròn lên ¥100 để đỡ tiền thối'],
    'keisha-warikan#2': ['Ví dụ tính: ¥30.000, 10 người, 2 người tổ chức trả nửa giá.', '8 người còn lại trả ¥3.400, người tổ chức trả ¥1.700. Thu dư ¥600.', 'Ví dụ tính (¥30.000, 10 người)', 'Cơ sở: ¥30.000 ÷ 10 = ¥3.000', 'Người tổ chức một nửa: ¥1.500 × 2 = ¥3.000', 'Còn lại: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Tổng: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['So sánh các cách xử lý số lẻ khi chia ¥10.000 cho ba người.', 'Cùng ¥10.000 nhưng mỗi quy tắc để lại phần thiếu hoặc dư khác nhau.', 'Chia ¥10.000 cho ba người', '¥10.000 ÷ 3 = ¥3.333,33…', 'Làm tròn xuống: ¥3.333 × 3 = ¥9.999 (thiếu ¥1)', 'Làm tròn lên: ¥3.334 × 3 = ¥10.002 (dư ¥2)', 'Lên ¥100: ¥3.400 × 3 = ¥10.200 (dư ¥200)'],
    'kanji-shukin-tips#2': ['Quy trình thu tiền để bạn không phải ứng trước cho mọi người.', 'Hãy thông báo số tiền trước và ghi lại để sau này không rắc rối.', 'Quy trình không phải ứng trước cho tất cả', 'Khi đặt chỗ, hỏi xem có tách hóa đơn được không', 'Thông báo trước số tiền và cách trả', 'Thu vào ngày hôm đó hoặc trước đó', 'Ghi lại ai đã trả bao nhiêu'],
    'joshi-futan#1': ['Khảo sát cách trả tiền tiệc công ty: chia đều 37%, công ty chi trả 27%, người lớn tuổi hơn trả 21%.', 'Khảo sát của Basement Ups (theo bài viết được trích dẫn).', 'Ai trả tiền tiệc công ty?', 'Chia hóa đơn', 'Công ty chi trả', 'Người lớn tuổi trả'],
    'joshi-futan#2': ['Ví dụ có hệ số: cấp trên ×1,5, nhân viên trẻ ×0,8, người tổ chức ×0,5.', 'Vì chia cho tổng các hệ số nên cùng các bước này dùng được với số người bất kỳ.', 'Ví dụ tính (¥30.000, 10 người)', 'Tổng: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Cơ sở: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Cấp trên (×1,5) ≈ ¥5.114 → ¥5.200', 'Nhân viên trẻ (×0,8) ≈ ¥2.727 → ¥2.800', 'Người tổ chức (×0,5) ≈ ¥1.705 → ¥1.800', 'Tổng: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Tổng quan cách trả tiền ở các nước.', 'Chỉ là xu hướng chung. Ngay trong một nước cũng khác nhau theo thế hệ và hoàn cảnh.', 'Cách trả tiền thường gặp', 'Hàn Quốc: cấp trên hoặc chủ tiệc trả (người trẻ cũng chia)', 'Trung Quốc: người mời (chủ tiệc) trả', 'Đức: tiền boa tùy ý; hóa đơn được làm tròn lên', 'Mỹ: tiền boa cộng thêm vào tiền ăn'],
    'sekai-warikan#2': ['Ví dụ tính: chia hóa đơn ở Mỹ có tiền boa cho bốn người.', 'Tiền boa 18% chỉ là ví dụ; mức thực tế khác nhau tùy nơi.', 'Chia có tiền boa (4 người, $100)', 'Tiền ăn: $100', 'Tiền boa (ví dụ 18%): $100 × 0,18 = $18', 'Tổng: $100 + $18 = $118', 'Mỗi người: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Dòng thời gian của cách nói «Dutch».', 'Giả thuyết về các cuộc chiến thế kỷ 17 là câu chuyện phổ biến nhưng chưa có bằng chứng.', 'Dòng thời gian của «Dutch»', 'Thế kỷ 17: từ các cuộc chiến Anh–Hà Lan? (chưa có bằng chứng)', '1873: «Dutch treat» đầu tiên (báo Mỹ)', '1914: «go Dutch» được ghi nhận', 'Ngày nay: «split the bill» cũng phổ biến'],
    'warikan-rekishi#1': ['Số năm từ lần ghi nhận đầu tiên của mỗi từ đến 2026.', 'Tính từ năm dùng đầu tiên theo từ điển; các từ có thể cổ hơn.', 'Các từ «cổ» đến mức nào (đến 2026)', 'Warimae: 2026 − 1737 = 289 năm', 'Warimae-kanjō: 2026 − 1867 = 159 năm', 'Warikan: 2026 − 1925 = 101 năm'],
    'nomanai-hito#1': ['Ví dụ tính: giảm ¥1.000 cho người không uống.', 'Phần giảm được chia cho những người uống.', 'Ví dụ tính (suất ¥5.000, 12 người)', 'Giảm: ¥1.000 × 3 = ¥3.000', 'Phụ thêm mỗi người uống: ¥3.000 ÷ 9 ≈ ¥333', 'Người uống: 5.000 + 333 = ¥5.333 → ¥5.400', 'Người không uống: 5.000 − 1.000 = ¥4.000', 'Tổng: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Cồn nguyên chất tính bằng công thức.', 'Công thức: ml × nồng độ (%) ÷ 100 × 0,8. Xem nồng độ trên nhãn.', 'Áp dụng công thức', 'Bia 5% 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7% 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15% 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Chuẩn bị để người không uống cũng yên tâm tham dự.', 'Điều quan trọng nhất là không ép ai uống.', 'Giúp người không uống thoải mái', 'Ghi «có đồ uống không cồn» vào lời mời', 'Khi vào bàn, hỏi trước mọi người muốn uống gì', 'Không ép uống hoặc tự rót cho người khác', 'Quyết định trước mức giảm cho người không uống'],
    'kousei-haibun#0': ['Ví dụ D’Hondt: 6 ghế cho 4 đảng.', 'Chia số phiếu cho 1, 2, 3… rồi lấy 6 kết quả lớn nhất.', 'Ví dụ D’Hondt (6 ghế)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 ghế', 'B 4.500: 4.500 / (2.250) → 1 ghế', 'C 3.000: 3.000 / (1.500) → 1 ghế', 'D 1.000: (1.000) → 0 ghế', 'Sáu số lớn nhất: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['Các bước của phương pháp D’Hondt.', 'Làm theo các bước thì ai cũng ra cùng một kết quả.', 'D’Hondt trong bốn bước', 'Chia số của mỗi nhóm cho 1, 2, 3…', 'Sắp xếp mọi kết quả từ lớn đến nhỏ', 'Lấy từ trên xuống đủ số cần chia', 'Số lấy được của mỗi nhóm là phần của nhóm đó'],
    'kousei-haibun#2': ['Ví dụ tính: 10 giải thưởng cho 3 phòng (12, 7 và 3 người).', 'Ở đây D’Hondt và phần dư lớn nhất đều cho 6, 3 và 1.', '10 giải thưởng (A 12, B 7, C 3 người)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Phần dư lớn nhất: 22 ÷ 10 = 2,2 người mỗi giải', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'Giải cuối cho A (phần thập phân lớn nhất ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['So sánh mỗi khách trả gấp bao nhiêu lần giá cơ sở khi khoản dư thay đổi.', 'Ví dụ: ¥30.000, 10 người (1 người tổ chức). Lưu ý hiện từ 1,2.', 'Gấp bao nhiêu lần giá cơ sở?', 'Mọi người như nhau', 'NTC miễn phí, dư ¥0', 'NTC miễn phí, dư ¥3.000', 'NTC miễn phí, dư ¥6.000'],
    'kaihi-takasugi#1': ['Ví dụ về giá cơ sở và bội số.', 'Với khoản dư ¥3.000, khách trả khoảng 1,23 lần giá cơ sở.', 'Ví dụ tính (¥30.000, 10 người, người tổ chức miễn phí)', 'Giá cơ sở: 30.000 ÷ 10 = ¥3.000', 'Dư ¥3.000: chia ¥33.000 cho 9 người', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Bội số: 3.700 ÷ 3.000 ≈ 1,23', 'Trên 1,2 nên hiện lưu ý'],
    'kaihi-takasugi#2': ['Nên ghi gì vào lời mời.', 'Người ta dễ chấp nhận số tiền hơn khi biết lý do.', 'Nên ghi gì vào lời mời', 'Ghi tổng chi phí và số người', 'Nêu mức giảm của người tổ chức nếu có', 'Nêu đơn vị làm tròn (ví dụ ¥100)', 'Nếu có khoản dư, nói rõ dùng vào việc gì'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Cách chia tiền theo bậc: giảm giá cho người tổ chức và làm tròn, có ví dụ',
      description: 'Chia tiền theo bậc («keisha warikan») là gì, cách tính từng bước bằng số thật, xử lý phần dư do làm tròn ra sao và từ «warikan» có từ bao lâu.',
      lead: 'Khi chia tiền theo bậc, mỗi người trả số tiền khác nhau. Thường gặp nhất là giảm giá cho người tổ chức (người «kanji»).',
      sections: [
        { h: 'Chia tiền theo bậc là gì?', p: [
          'Với cách chia thông thường, mọi người trả như nhau. Với cách chia theo bậc, số tiền tùy vai trò hoặc vị trí. Ví dụ, người tổ chức đã đặt chỗ và thu tiền sẽ trả ít hơn.',
          'Không có quy tắc cố định. «Người tổ chức trả một nửa» hoặc «sếp trả gấp 1,5 lần» là những trường hợp điển hình, nhưng hãy thống nhất điều mà mọi người đều thấy ổn.',
        ] },
        { h: 'Các bước', p: [
          '(1) Xác định tổng chi phí. (2) Xác định mức giảm cho người tổ chức. (3) Chia phần thiếu do giảm giá cho những người tham gia còn lại. (4) Làm tròn lên ¥100 hoặc tương tự để ít phải thối tiền.',
          'Bước (3) là chỗ tính tay hay sai, vì kết quả hiếm khi chia hết. Máy tính giúp tránh điều đó.',
        ] },
        { h: 'Ví dụ: ¥30.000, 10 người, 2 người tổ chức trả nửa giá', p: [
          'Số tiền cơ sở là ¥30.000 ÷ 10 = ¥3.000. Nếu 2 người tổ chức trả một nửa (¥1.500), hai người chỉ đóng góp ¥3.000. Phần còn lại ¥27.000 phải do 8 người kia trả: ¥3.375 mỗi người.',
          'Làm tròn lên ¥100, 8 người kia trả ¥3.400 mỗi người và người tổ chức trả ¥1.700 mỗi người (một nửa, làm tròn tương tự). Tổng là ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, tức dư ¥600 so với chi phí.',
          'Hãy quyết định trước khi thu tiền sẽ làm gì với ¥600 này: chuyển sang buổi sau hay để người tổ chức giữ.',
        ] },
        { h: 'Điều cần lưu ý', p: [
          'Hãy nói với mọi người về mức giảm trước khi thu tiền, kèm lý do ngắn gọn; như vậy sẽ dễ được chấp nhận hơn.',
          'Nếu chênh lệch lớn, một số người sẽ thấy không công bằng. Sau khi giảm giá, hãy kiểm tra những người còn lại trả gấp bao nhiêu lần số tiền cơ sở. Kanji Warikan hiển thị tỷ lệ này trong kết quả.',
        ] },
        { h: 'Chúng tôi tự tính: người khác trả thêm bao nhiêu khi người tổ chức trả một nửa hoặc miễn phí?', p: [
          'Chúng tôi dùng máy tính của trang này để tính một buổi tiệc ¥4.000 mỗi người (tổng = ¥4.000 × số người) với 1 người tổ chức, làm tròn lên ¥100.',
          'Khi người tổ chức trả một nửa, những người khác trả ¥4.600 với 4 người (1,15×), ¥4.400 với 6 (1,10×), ¥4.300 với 10 (1,07×) và ¥4.200 với 20 (1,05×). Khi người tổ chức miễn phí: ¥5.400 với 4 (1,35×), ¥4.800 với 6 (1,20×), ¥4.500 với 10 (1,13×) và ¥4.300 với 20 (1,07×).',
          'Chênh lệch thật sự rõ ở nhóm nhỏ. Từ hơn 10 người trở lên, kể cả khi người tổ chức miễn phí, mỗi người cũng chỉ thêm khoảng ¥500.'
        ] },
        { h: 'Quy tắc của chúng tôi: vượt 1,2× thì đổi cách giảm', p: [
          'Theo các con số trên, khi người tổ chức miễn phí, người khác lên tới 1,2 lần mức cơ bản nếu nhóm từ 6 người trở xuống. Lúc đó có người thấy hơi đắt cũng là chuyện dễ hiểu.',
          'Hãy đổi từ miễn phí sang nửa giá, hoặc chia vai trò tổ chức cho 2 người. Nhìn vào chỉ số "gấp bao nhiêu lần mức cơ bản" trong kết quả để quyết định sẽ giúp việc bàn bạc dễ hơn nhiều.'
        ] },
      ],
      tips: [
        { h: '«Warikan» là cách nói tắt của «warimae kanjo»', p: 'Từ điển cho biết «warikan» là viết tắt của «warimae kanjo». Các ví dụ đầu tiên được xác nhận trong Nihon Kokugo Daijiten được cho là năm 1737 với «warimae», 1867 với «warimae kanjo» và 1925 với «warikan». Như vậy từ này cổ hơn thời Showa.' },
        { h: 'Quyết định ai nhận phần dư trước khi phần dư xuất hiện', p: 'Khi làm tròn lên để lại vài trăm yên, người ta bắt đầu hỏi «số này của ai?». Một dòng trong thông báo thu tiền — «phần dư thuộc về người tổ chức» hoặc «chuyển sang lần sau» — sẽ tránh tranh cãi.' },
      ],
      faq: [
        { q: 'Từ bao nhiêu người thì chia theo bậc được?', a: 'Từ 2 người. Càng nhiều người thì phần giảm giá mỗi người gánh càng nhỏ.' },
        { q: 'Giảm giá cho người tổ chức bao nhiêu thì hợp lý?', a: 'Không có quy tắc. Một nửa hoặc miễn phí là các ví dụ thường gặp, nhưng hãy quyết định cùng người tham gia.' },
        { q: 'Làm gì với tiền dư do làm tròn lên?', a: 'Hãy quyết định trước khi thu tiền. Có thể chuyển sang sự kiện sau hoặc để người tổ chức giữ.' },
        { q: 'Có thể tính chia tiền theo bậc bằng ứng dụng hay công cụ trực tuyến không?', a: 'Có. Trong Kanji Warikan, bạn nhập chi phí, số người và mức giảm cho người tổ chức, công cụ sẽ tính phần khách và người tổ chức phải trả, làm tròn đến ¥100 hoặc tương tự. Không cần đăng ký.' },
      ],
      sources: ['MoneyForward: nguồn gốc từ «warikan» (nêu năm xuất hiện đầu tiên theo Nihon Kokugo Daijiten; bằng tiếng Nhật)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Năm mẹo để người tổ chức thu tiền dễ hơn: làm tròn và chia tiền không dùng tiền mặt',
      description: 'Năm mẹo để giảm số lẻ, tiền thối và việc phải ứng tiền túi. Kèm bốn cách xử lý số lẻ và kết quả khảo sát về chia tiền không dùng tiền mặt.',
      lead: 'Thu tiền là điều người tổ chức lo nhất. Một vài thói quen nhỏ có thể giảm gánh nặng.',
      sections: [
        { h: '1. Quyết định trước quy tắc làm tròn', p: [
          'Số lẻ có thể xử lý bốn cách: làm tròn xuống, làm tròn lên, người tổ chức bù, hoặc chia theo bậc. Chia ¥10.000 cho 3 người được ¥3.333,33…: làm tròn xuống (¥3.333) thiếu ¥1, làm tròn lên (¥3.334) dư ¥2.',
          'Chênh lệch chỉ vài yên đến vài trăm yên, nhưng nếu quyết định trước ai chịu và xử lý phần dư thế nào thì việc thu tiền trôi chảy hơn nhiều.',
        ] },
        { h: '2. Làm tròn đến ¥100', p: [
          'Làm tròn lên ¥100 gần như không còn tiền thối, nhưng sẽ dư vài trăm yên. Hãy ghi trong thông báo là phần dư chuyển sang sự kiện sau hay thuộc về người tổ chức.',
        ] },
        { h: '3. Thông báo trước số tiền', p: [
          'Nếu báo số tiền trước ngày diễn ra, mọi người có thể chuẩn bị. Nếu thu không dùng tiền mặt, hãy gửi kèm tài khoản hoặc ID thanh toán.',
        ] },
        { h: '4. Giảm việc ứng tiền trước', p: [
          'Nếu người tổ chức trả hết trước, gánh nặng lớn và còn chịu rủi ro nếu tiền không về. Với nhóm đông, hãy hỏi nhà hàng ngay khi đặt chỗ xem có tách hóa đơn được không.',
        ] },
        { h: '5. Giao việc tính và ghi chép cho công cụ', p: [
          'Chia theo bậc và giảm giá dễ sai nếu tính tay. Máy tính cho đáp án nhanh và đúng. Nếu lưu ai trả bao nhiêu trong Trang của tôi, lần sau bạn có thể xem lại.',
        ] },
        { h: 'Chúng tôi tự tính: làm tròn càng lớn thì tiền dư tăng bao nhiêu?', p: [
          'Với nhóm 10 người, chúng tôi tính mọi mức chi phí từ ¥20.000 đến ¥60.000, mỗi bước ¥10 (không giảm, làm tròn lên). Tiền dư trung bình là ¥45 với đơn vị ¥10, ¥495 với ¥100, ¥2.494 với ¥500 và ¥4.994 với ¥1.000.',
          'Với 20 người, trung bình ¥995 với ¥100 và ¥9.994 với ¥1.000. Nói gọn, tiền dư trung bình bằng "số người × đơn vị ÷ 2". Làm tròn ¥1.000 giúp thối tiền dễ, nhưng tiền dư có thể gần ¥10.000, nên hãy quyết trước sẽ dùng vào việc gì.'
        ] },
        { h: 'Mẹo nhỏ: số tiền tận cùng là 500 chỉ cần thối một đồng xu', p: [
          'Nếu ai cũng trả bằng tờ ¥1.000, mức ¥3.300 hay ¥4.300 cần thối ¥700: 3 đồng xu (một đồng ¥500 và hai đồng ¥100). Mức ¥3.400 cần 2. Mức ¥3.500 hay ¥4.500 chỉ cần một đồng ¥500.',
          'Với 10 người, chỉ cần chuẩn bị 10 đồng ¥500. Nếu ngân sách còn dư một chút, làm tròn đến ¥500 rất đáng cân nhắc.'
        ] },
      ],
      tips: [
        { h: 'Thu tiền không dùng tiền mặt vẫn là thói quen của số ít', p: 'Trong khảo sát của Ateam năm 2022 (người từ 15 tuổi trở lên, 645 phản hồi), 25,4% từng trả không dùng tiền mặt khi đưa tiền cho người thu — khoảng 1 trong 4 người. Cách phổ biến nhất là chuyển khoản cá nhân qua PayPay.' },
        { h: 'Kết quả khác nhau nhiều tùy người được hỏi', p: 'Trong khảo sát năm 2024 với nhân viên SoftBank, gần 70% chia hóa đơn bằng chuyển khoản PayPay. Ngược lại, Forbes JAPAN đưa tin «trên 80% vẫn trả tiền mặt». Các nhóm khác nhau cho kết quả khác nhau, nên đừng cho rằng nhóm của bạn dùng không tiền mặt. Hãy cho phép tiền mặt khi thu tiền.' },
      ],
      faq: [
        { q: 'Thu trước hay thu vào ngày diễn ra thì tốt hơn?', a: 'Với nhóm đông, thu trước bằng chuyển khoản có thể dễ hơn. Với nhóm nhỏ, thu vào ngày đó cũng được. Hãy chọn theo không khí của buổi tiệc.' },
        { q: 'Nếu có người không trả thì sao?', a: 'Hãy bình tĩnh và liên lạc riêng với người đó. Cho xem bảng chi tiết số tiền sẽ có ích.' },
        { q: 'Cách thu tiền tiện nhất là gì?', a: 'Báo trước số tiền rồi thu ở quầy lễ tân, hoặc nhờ mọi người chuyển trước qua ứng dụng thanh toán. Cách nào cũng vậy, làm tròn đến ¥100 hoặc tương tự sẽ giảm tiền thối.' },
      ],
      sources: ['Ateam: khảo sát chia tiền không dùng tiền mặt (tháng 6 năm 2022; bằng tiếng Nhật)', 'SoftBank News (29 tháng 1 năm 2024; bằng tiếng Nhật)', 'Forbes JAPAN: «Trên 80% việc chia tiền vẫn bằng tiền mặt» (bằng tiếng Nhật)', 'Curythm: cách xử lý số lẻ, so sánh 4 phương pháp (bằng tiếng Nhật)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Để cấp trên trả nhiều hơn ở tiệc công ty: định tỷ lệ bằng hệ số',
      description: 'Cách dùng hệ số để quyết định cấp trên hoặc đàn anh trả nhiều hơn bao nhiêu ở tiệc công ty, kèm ví dụ tính và kết quả khảo sát về cách trả tiền tiệc công ty.',
      lead: 'Ở tiệc công ty, cấp trên và người lớn tuổi hơn thường trả nhiều hơn. Không có tỷ lệ cố định, sau đây là vài cách suy nghĩ.',
      sections: [
        { h: 'Không có quy tắc cố định', p: [
          'Không có luật hay quy tắc nào nói cấp trên nên trả nhiều hơn bao nhiêu. Hãy quyết định theo thông lệ của công ty và phòng ban, theo số tiền và theo cảm nhận của người tham dự.',
        ] },
        { h: 'Hệ số giúp phép tính đơn giản khi số người thay đổi', p: [
          '(1) Xác định số tiền cơ sở. (2) Với mỗi vị trí, xác định trả gấp bao nhiêu lần số tiền cơ sở. (3) Chia chi phí cho tổng các hệ số. Khi số người thay đổi, chỉ cần lặp lại ba bước này.',
          'Ví dụ: ¥30.000, 10 người. 2 cấp trên ×1,5, 6 nhân viên trẻ ×0,8, 2 người tổ chức ×0,5. Tổng hệ số là 2×1,5 + 6×0,8 + 2×0,5 = 8,8. Số tiền cơ sở là ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'Cấp trên trả khoảng ¥5.114, nhân viên trẻ khoảng ¥2.727 và người tổ chức khoảng ¥1.705. Làm tròn lên ¥100: cấp trên ¥5.200, nhân viên trẻ ¥2.800, người tổ chức ¥1.800. Tổng là ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, tức dư ¥800.',
        ] },
        { h: 'Đừng quá tay với hệ số', p: [
          'Nếu chênh lệch lớn, buổi tiệc trở thành buổi chỉ người có điều kiện mới tham dự được. Bắt đầu từ khoảng ×1,2–1,5 cho cấp trên sẽ dễ điều chỉnh hơn. Đây chỉ là mức tham khảo, không phải quy tắc.',
        ] },
        { h: 'Báo trước', p: [
          'Hãy giải thích lý do của số tiền cho cả cấp trên lẫn nhân viên trẻ từ trước. Đến lúc thanh toán mới biết thì khó mà vui vẻ trả.',
        ] },
        { h: 'Chúng tôi tự tính: sếp trả 1,5× thì người khác chỉ đỡ được ¥200', p: [
          'Với bữa tối ¥40.000 cho 10 người có 1 sếp, mức cơ bản là ¥4.000 mỗi người. Ở 1,5× sếp trả ¥5.800, người khác ¥3.800; ở 2× là ¥7.300 và ¥3.700; ở 3× là ¥10.000 và ¥3.400.',
          'Sếp trả thêm ¥1.800 nhưng mỗi người còn lại chỉ đỡ được ¥200. Với 5 người là ¥300, với 20 người là ¥100. Ở nhóm đông, phần trả thêm của sếp mang ý nghĩa tấm lòng hơn là giảm giá, và cách nhờ cũng nên theo hướng đó.'
        ] },
        { h: 'Cảm ơn vì điều nó mang lại, chứ không phải vì số tiền', p: [
          'Chỉ nói "cảm ơn anh/chị đã trả nhiều hơn" nghe hơi khách sáo. Câu như "nhờ anh/chị mà các bạn mới chỉ phải trả ¥3.800, các bạn năm hai cũng thoải mái tham gia" sẽ chạm hơn nhiều.',
          'Làm trong 2 lần cũng hiệu quả: vài lời từ người tổ chức khi kết thúc buổi tiệc và một tin nhắn vào hôm sau.'
        ] },
      ],
      tips: [
        { h: 'Cách phổ biến nhất để trả tiền tiệc công ty là chia đều', p: 'Trong khảo sát của Basement Ups, tiệc công ty được trả như sau: chia đều 37%, công ty chi trả 27%, người lớn tuổi hơn trả 21% (bài viết giới thiệu khảo sát không ghi ngày). «Sếp trả cho tất cả» không phải mô hình chính.' },
        { h: 'Hơn một nửa muốn được cấp trên mời', p: 'Trong khảo sát của Mynavi News năm 2017 (303 người), 57,8% nói muốn được cấp trên mời và 42,2% nói không. Hơn 4 trên 10 người không mong đợi điều đó. Dù cấp trên trả nhiều hơn, giữ số tiền ở mức dễ nói «cảm ơn» sẽ đỡ ngại hơn.' },
      ],
      faq: [
        { q: 'Cấp trên thường trả gấp bao nhiêu lần?', a: 'Không có con số tiêu chuẩn. Có các ví dụ như ×1,2–1,5, nhưng hãy theo thông lệ của công ty bạn.' },
        { q: 'Kanji Warikan có hỗ trợ hệ số không?', a: 'Kanji Warikan cho bạn đặt mức giảm cho người tổ chức và khoản dư. Công cụ cũng hiển thị những người còn lại trả gấp bao nhiêu lần số tiền cơ sở.' },
        { q: 'Làm sao nhờ sếp trả nhiều hơn?', a: 'Thường người tổ chức hỏi trước: "Lần này anh/chị có thể góp thêm một chút được không ạ?" Đề xuất sẵn hệ số hoặc số tiền giúp sếp dễ quyết hơn.' },
      ],
      sources: ['Financial Field: «Cấp dưới của tôi trở thành sếp tôi…» (khảo sát của Basement Ups; bằng tiếng Nhật)', 'Mynavi News: «Bạn có muốn cấp trên mời không?» (2017; bằng tiếng Nhật)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Cách chia hóa đơn trên thế giới: Hàn Quốc, Trung Quốc, Đức và Mỹ',
      description: 'Ở Hàn Quốc người cấp trên trả, ở Trung Quốc chủ tiệc trả, ở Đức tiền boa tùy ý và làm tròn lên là phổ biến, ở Mỹ tiền boa cộng thêm. Khác biệt văn hóa khi trả tiền, có nguồn.',
      lead: 'Dù chia tiền là chuyện bình thường ở Nhật, quan niệm về «ai trả» rất khác nhau trên thế giới. Hữu ích trước chuyến công tác, du học hoặc bữa ăn cùng bạn bè nước ngoài.',
      sections: [
        { h: 'Hàn Quốc: thường cấp trên và chủ tiệc trả, nhưng đang thay đổi', p: [
          'Tiệc công ty ở Hàn Quốc gọi là «hoesik». Theo Korea JoongAng Daily, vẫn còn phổ biến việc người cấp trên hoặc chủ buổi gặp (nhất là trong kinh doanh) trả cho tất cả.',
          'Trong khi đó, người trẻ ngày càng chia tiền. Korea Times đưa tin Gen Z có xu hướng chỉ trả phần mình gọi, điều có thể khiến thế hệ lớn tuổi quen thay phiên nhau trả thấy lạnh nhạt.',
        ] },
        { h: 'Trung Quốc: chủ tiệc trả; chia tiền dành cho quan hệ thân thiết', p: [
          'Ở Trung Quốc, người mời (chủ tiệc) nhanh chóng trả mà không để ý số tiền, thể hiện sự chân thành. Một số giải thích cho rằng chia tiền (AA) có thể bị coi là tính toán, trừ khi rất thân.',
          'Giữa bạn bè, thay phiên nhau mời cũng phổ biến. Ở các thành phố như Bắc Kinh và Thượng Hải, người trẻ có chia tiền, nhờ tính năng chia hóa đơn của ứng dụng thanh toán. Tuy nhiên khác biệt theo thành phố và thế hệ rất lớn, nên an toàn hơn là đừng khái quát hóa.',
        ] },
        { h: 'Đức: tiền boa tùy ý; làm tròn lên là phổ biến', p: [
          'Thông tin du lịch chính thức của Berlin nói tiền boa là tùy ý — một tập quán, không phải nghĩa vụ. Nhà hàng thường không cộng phí phục vụ vào hóa đơn, nên ở nhà hàng và quán cà phê bình dân, thói quen là làm tròn lên số tiền kế tiếp.',
        ] },
        { h: 'Mỹ: tiền boa cộng vào tiền ăn', p: [
          'Ở nhà hàng Mỹ, tiền boa được cộng vào giá món ăn. Nhiều nơi cho bạn chọn mức boa trên màn hình thanh toán. «Gratuity» hoặc «service charge» có thể đã nằm trong hóa đơn, nên hãy kiểm tra.',
          'Khi chia tiền, hãy quyết định trước là chia tiền boa đều hay theo phần mỗi người đã ăn.',
        ] },
        { h: 'Chúng tôi tự tính: bữa tối ¥48.000 cho 8 người, trả theo cách của 4 nước', p: [
          'Chia đều kiểu Nhật là ¥6.000 mỗi người. Thêm 18% tiền tip như ở nhà hàng Mỹ, tổng thành ¥56.640, tức ¥7.080 mỗi người; với 20% là ¥7.200 mỗi người.',
          'Nếu 2 người lớn tuổi trả 1,5 phần như thường thấy ở Hàn Quốc, họ trả ¥8.000 và 6 người còn lại ¥5.400. Nếu ai gọi gì trả nấy như ở Đức thì tùy món đã gọi. Cùng một bữa ăn mà mỗi người có thể chênh hơn ¥1.000 tùy cách trả.'
        ] },
        { h: 'Với bạn bè nước ngoài, hãy thống nhất ngay câu đầu tiên', p: [
          'Với người có văn hóa trả tiền khác, thống nhất ngay khi vừa ngồi xuống sẽ đơn giản hơn. "Shall we split it evenly?" hay "Separate checks?" là cách hỏi dễ dàng.',
          'Ở nước có tip, nói ngay từ đầu "mình chia luôn cả tip nhé" để khỏi phải tính lại lúc cuối.'
        ] },
      ],
      tips: [
        { h: 'Ở Trung Quốc, ứng dụng giúp chia tiền', p: 'Các ứng dụng thanh toán của Trung Quốc có tính năng chia tiền. Theo các giải thích, Alipay có chức năng «AA» và WeChat có chức năng chia tiền trong nhóm chat. Ứng dụng làm giảm rào cản tâm lý khi chia tiền.' },
        { h: 'Ngay trong một nước, các thế hệ cũng khác nhau', p: 'Ở Hàn Quốc người trẻ chia tiền nhiều hơn, ở các thành phố Trung Quốc cũng vậy. Đừng cho rằng «nước này là như vậy»; hỏi «trả riêng hay chung?» là an toàn nhất.' },
      ],
      faq: [
        { q: 'Chia tiền ở nước ngoài có bất lịch sự không?', a: 'Tùy nước và hoàn cảnh. Ở Trung Quốc, có thể tránh chia tiền với người không thân. Nếu phân vân, hãy hỏi trước về thói quen ở đó.' },
        { q: 'Xử lý tiền boa khi chia tiền thế nào?', a: 'Có thể chia đều hoặc theo phần ăn. Quyết định trước sẽ giúp việc thanh toán trôi chảy hơn.' },
        { q: 'Người Hàn chia hóa đơn thế nào?', a: 'Thói quen người lớn tuổi hoặc người mời trả tiền vẫn còn mạnh, nhưng nghe nói chia tiền đang phổ biến hơn ở giới trẻ. Tùy mối quan hệ, nên hỏi là chắc chắn nhất.' },
      ],
      sources: ['Korea JoongAng Daily: «I’ll get it. My treat!»', 'Korea Times: Gen Z chia đúng chi phí', 'eChineseLearning: khi nào trả «AA» (chia hóa đơn)', 'Berlin.de: tiền boa', 'JAL Card: tiền boa ở Mỹ (bằng tiếng Nhật)'],
    },
    {
      slug: 'going-dutch',
      title: 'Vì sao chia tiền gọi là «going Dutch»? Huyền thoại và những gì đã biết',
      description: 'Nguồn gốc của «going Dutch». Câu chuyện phổ biến về lời lăng mạ từ các cuộc chiến Anh–Hà Lan có bằng chứng không? Từ điển và nguồn từ nguyên nói gì, giải thích đơn giản.',
      lead: 'Tiếng Anh gọi việc chia tiền là «going Dutch». Vì sao lại là người Hà Lan?',
      sections: [
        { h: 'Nghĩa: mỗi người trả phần của mình', p: [
          '«Dutch treat» và «going Dutch» nghĩa là mỗi người trả phần của mình thay vì một người trả cho tất cả. Tương đương với «warikan» trong tiếng Nhật.',
        ] },
        { h: 'Câu chuyện phổ biến: các cuộc chiến Anh–Hà Lan', p: [
          'Một câu chuyện được kể rộng rãi nói rằng trong các cuộc chiến thế kỷ 17 giữa Anh và Hà Lan, người Anh chế giễu người Hà Lan là keo kiệt, và cách nói này ra đời từ đó. Atlas Obscura, một tạp chí mạng, cũng nêu khả năng sự cạnh tranh ấy là nguồn gốc.',
        ] },
        { h: 'Quan điểm của từ điển: không tìm thấy bằng chứng', p: [
          'Dictionary.com cho biết không tìm thấy bằng chứng ủng hộ câu chuyện này. «Dutch treat» được ghi nhận đầu tiên trên một tờ báo ở Missouri năm 1873, và quan điểm mạnh nhất là đây là cách nói của Mỹ thế kỷ 19. Dạng động từ «go Dutch» được ghi nhận năm 1914.',
          'Dictionary.com giải thích rằng «Dutch» ở đây có thể không chỉ người Hà Lan mà là «Pennsylvania Dutch» (người nhập cư gốc Đức và Thụy Sĩ). Một nguồn khác giải thích «Dutch» từng được dùng với nghĩa «Đức». Như vậy ngay cả việc «Dutch» chỉ ai cũng có nhiều ý kiến khác nhau.',
        ] },
        { h: 'Lưu ý khi sử dụng', p: [
          'Khi nói chuyện với người nước ngoài, bạn có thể nói «Let’s split the bill.» mà không cần lo về nguồn gốc cách nói.',
        ] },
        { h: 'Mẫu tin nhắn thu tiền bằng tiếng Anh', p: [
          '"It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine." (Mỗi người từng này; gửi mình trước thứ Sáu, tiền mặt hay PayPay đều được.)',
          'Nếu người tổ chức được giảm, hãy thêm lý do để tránh hiểu lầm: "The organizers pay a little less, so it is 4,300 yen for everyone else."'
        ] },
        { h: 'Chia tiền theo bậc nói thế nào bằng tiếng Anh?', p: [
          'Không có một từ duy nhất cho kiểu chia mà mỗi người trả khác nhau. "Split it unevenly" hoặc "split it by ratio" là đủ ý.',
          'Nói rõ một người trả mấy phần, như "The boss pays 1.5 shares.", vừa cụ thể vừa dễ hiểu.'
        ] },
      ],
      tips: [
        { h: 'Còn có những cách nói khác trong tiếng Anh', p: '«Split the bill» và «Let’s split it» chỉ đơn giản là chia hóa đơn và ai cũng hiểu. Chúng không có «Dutch» nên bạn không cần lo về từ nguyên.' },
        { h: 'Cẩn thận với những từ nguyên thú vị', p: 'Những câu chuyện thú vị về nguồn gốc từ dễ lan truyền và thường thành niềm tin phổ biến mà không có bằng chứng. Như ở đây, các biên tập viên từ điển đôi khi viết «không có bằng chứng». Chính xác hơn là nói «nghe nói có giả thuyết rằng…».' },
      ],
      faq: [
        { q: '«Going Dutch» có phải là lời lăng mạ không?', a: 'Một trong các giả thuyết nguồn gốc cho rằng cách nói này chế giễu người Hà Lan, nên một số người để ý. Nguồn gốc thực sự không rõ, vì vậy «split the bill» là lựa chọn an toàn.' },
        { q: 'Được dùng từ khi nào?', a: 'Ví dụ cổ nhất của «Dutch treat» được cho là từ một tờ báo Mỹ năm 1873, và «go Dutch» được ghi nhận năm 1914.' },
        { q: 'Cụm tiếng Anh phổ biến nhất để chia hóa đơn là gì?', a: '"Split the bill" được dùng nhiều nhất. "Go Dutch" cũng hiểu được, nhưng có người thấy hơi cũ.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Lịch sử và nguồn gốc của «warikan»: từ «kakushutsu» đến «warikan»',
      description: 'Từ «warikan» có từ bao giờ? Chúng tôi lần theo năm xuất hiện đầu tiên trong từ điển: «kakushutsu» cuối thời Muromachi, «warimae» thời Edo và «warikan» đầu thời Showa.',
      lead: 'Từ «warikan» mà bạn dùng không cần nghĩ là dạng mới nhất của những từ có từ thời Muromachi (trước năm 1573).',
      sections: [
        { h: 'Cuối thời Muromachi: «kakushutsu»', p: [
          'Vào cuối thời Muromachi (thế kỷ 16), việc mỗi người góp một ít tiền hoặc vật phẩm được gọi là «kakushutsu». Nó không có nghĩa là chia đều; mỗi người cho những gì mình có thể.',
        ] },
        { h: '1737: «warimae»', p: [
          'Theo Nihon Kokugo Daijiten, ví dụ cổ nhất của «warimae», nghĩa là phần bằng nhau, là năm 1737 — giữa thời Edo. «Warimae» là phần được ấn định cho mỗi người khi thu hoặc chia tiền.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Ví dụ cổ nhất của «warimae kanjo» được cho là năm 1867 (những năm cuối thời Edo). Dạng ngắn «warikan» được cho là năm 1925 (cuối thời Taisho). Cách viết «割り勘» được cho là phổ biến vào đầu thời Showa.',
        ] },
        { h: '«Warikan» ngày nay có từ khoảng 100 năm trước', p: [
          'Từ «warikan» có thể lần theo các ghi chép khoảng 100 năm tuổi. Tuy nhiên, năm xuất hiện đầu tiên trong từ điển là «ví dụ cổ nhất được xác nhận», chưa chắc là năm từ bắt đầu được dùng. Nó có thể đã được dùng sớm hơn.',
        ] },
        { h: 'Đếm năm: từ này mất bao lâu để ngắn lại', p: [
          'Xếp các ví dụ sớm nhất trong từ điển cạnh nhau, từ "warimae" (1737) đến "warimae kanjo" (1867) mất 130 năm, rồi thêm 58 năm đến "warikan" (1925). Năm 2026, "warikan" tròn 101 năm có ghi chép.',
          'Có thể thấy một từ dài ngắn dần vì được dùng nhiều. Ngày nay nó cũng thường được viết bằng katakana.'
        ] },
        { h: 'Những từ khác thay cho warikan và lúc nên dùng', p: [
          'Chia đều thì "kinto-wari" hoặc "atama-wari"; ai ăn nấy trả thì "jippi seisan" hoặc "kakuji barai"; mức khác nhau theo vai trò thì "keisha warikan". Dùng đúng từ giúp tránh hiểu lầm.',
          'Trong tin nhắn thu tiền, chỉ ghi "warikan" thường được hiểu là "chia đều". Nếu số tiền khác nhau, hãy ghi "chia theo bậc" ngay từ đầu.'
        ] },
      ],
      tips: [
        { h: 'Giả thuyết cho rằng nó bắt nguồn từ «chia hóa đơn» chưa xác nhận được', p: 'Người ta hay đọc lời giải thích rằng «warikan bắt nguồn từ “chia hóa đơn”», nhưng trong phạm vi chúng tôi kiểm tra, không tìm thấy tuyên bố nào ủng hộ trực tiếp. Từ điển nói đây là viết tắt của «warimae kanjo».' },
        { h: 'Từ thời Edo đã có nhiều từ cho cùng một ý', p: 'Cùng một ý nghĩa được diễn đạt bằng «kakushutsu», «warimae» và «warimae kanjo», thay đổi đôi chút theo thời kỳ. Cách chia theo bậc ngày nay có thể xem là dạng mới thêm sự khác biệt về vị trí vào ý tưởng chia đều.' },
      ],
      faq: [
        { q: 'Chia tiền có phải là tập quán chỉ có ở Nhật không?', a: 'Không. Tiếng Anh có «going Dutch» và «split the bill». Tuy nhiên ai trả tiền thì khác nhau tùy nước.' },
        { q: '«Kan» trong «warikan» nghĩa là gì?', a: 'Từ điển nói đây là dạng ngắn của «warimae kanjo», và «kan» được cho là của «kanjo» (hóa đơn).' },
        { q: 'Những từ nào khác cũng có nghĩa là warikan?', a: '"Kinto-wari", "atama-wari", "kakuji barai", "jippi seisan" và "keisha warikan" là những từ phổ biến. Chọn từ hợp với cách chia giúp tránh nhầm lẫn khi thu tiền.' },
      ],
      sources: ['MoneyForward: nguồn gốc từ «warikan» (nêu năm xuất hiện đầu tiên theo Nihon Kokugo Daijiten; bằng tiếng Nhật)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Người không uống nên trả thế nào: như nhau, rẻ hơn hay tính riêng',
      description: 'Ba cách để người không uống trả tiền ở buổi tiệc có rượu, kèm ưu và nhược điểm. Trong một khảo sát, trên 30% không hài lòng với cách trả tiền ở tiệc công ty.',
      lead: 'Người uống và người không uống trả như nhau có công bằng không? Đây là chủ đề thường làm người tổ chức đau đầu.',
      sections: [
        { h: 'Ba cách', p: [
          '(1) Mọi người trả như nhau. Đơn giản nhất, nhưng người không uống hay không vui. (2) Người không uống trả rẻ hơn một chút. Giảm ¥500–1.000 là thường gặp. (3) Tính đồ uống riêng. Công bằng vì mỗi người trả phần mình uống, nhưng mất công hơn.',
        ] },
        { h: 'Ví dụ cho (2)', p: [
          'Ví dụ: suất uống thỏa thích ¥5.000 cho 12 người (9 người uống, 3 người không). 3 người không uống được giảm ¥1.000. Họ trả tổng cộng ít hơn ¥3.000, và 9 người uống chia phần chênh lệch đó. ¥3.000 ÷ 9 ≈ ¥333, nên người uống trả ¥5.333, làm tròn lên ¥5.400. Người không uống trả ¥4.000.',
          'Tổng là ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, tức dư ¥600 so với chi phí ¥60.000.',
        ] },
        { h: 'Quyết định trước và ghi vào lời mời', p: [
          'Nếu sau tiệc có người nói «người uống nên trả nhiều hơn» thì sẽ có tranh cãi. Nếu lời mời có một dòng — «người không uống được giảm ¥1.000» — người tham dự có thể tự lựa chọn.',
        ] },
        { h: 'Đừng ép ai uống', p: [
          'Có nhiều lý do để không uống: thể trạng, lái xe, sức khỏe. Dù không hỏi lý do, đưa ra lựa chọn «rẻ hơn» giúp người không uống tham dự thoải mái.',
        ] },
        { h: 'Chúng tôi tự tính: người không uống được giảm 30% hay nửa giá', p: [
          'Với bữa tối ¥50.000 cho 10 người, làm tròn ¥100: có 1 người không uống được giảm 30% thì người uống trả ¥5.200, người đó ¥3.600. Có 2 người là ¥5.400 và ¥3.700; có 3 người là ¥5.600 và ¥3.900.',
          'Nếu nửa giá, 2 người không uống thì người uống trả ¥5.600, họ ¥2.800; 3 người thì ¥5.900 và ¥2.900. Khi có từ 3 người không uống trở lên, giảm 30% thay vì nửa giá giữ phần trả thêm của người uống ở khoảng ¥600 mỗi người.'
        ] },
        { h: 'Một dòng để ghi vào tin nhắn thông báo', p: [
          '"Người không uống trả ¥3.600 (đã trừ phần đồ uống không giới hạn)." Ghi cả số tiền lẫn lý do thì không ai phải tự mở lời.',
          'Mỗi người có lý do riêng để không uống. Chỉ ghi "người không uống" là đủ để chọn mà không cần giải thích.'
        ] },
      ],
      tips: [
        { h: 'Trên 30% không hài lòng với cách trả tiền ở tiệc rượu', p: 'Trong khảo sát của pring năm 2018, trên 30% người không hài lòng với cách trả tiền ở tiệc công ty, và có báo cáo về các vấn đề như người bỏ về mà không trả tiền.' },
        { h: 'Vẫn còn nghe thấy sự bất mãn về việc «người không uống trả như nhau»', p: 'Một bài của Mynavi News năm 2026 cũng giới thiệu sự bất mãn khi người không uống trả như người uống, cùng ý kiến không thể chấp nhận đó là «kéo dài công việc» (không xác nhận được tỷ lệ phần trăm trong bài). Với các bữa tiệc ở Trung Quốc cũng có ý kiến rằng chia đều là không công bằng vì lượng rượu và thuốc lá lớn. Đây là mối lo vượt qua biên giới.' },
      ],
      faq: [
        { q: 'Đối xử thế nào với người chỉ uống đồ không cồn?', a: 'Với suất uống thỏa thích, có ví dụ giảm giá nhẹ cho người chỉ uống không cồn. Người tổ chức quyết định mức chênh lệch và ghi vào lời mời.' },
        { q: 'Nếu người tổ chức uống nhiều nhất thì sao?', a: 'Hãy xem mức giảm của người tổ chức riêng với khác biệt về lượng uống. Ghi cả hai vào lời mời sẽ dễ được chấp nhận hơn.' },
        { q: 'Người không uống có trả như nhau khi gọi gói đồ uống không giới hạn?', a: 'Nhiều quán tính gói cho cả bàn nên thường là như nhau. Nếu thấy áy náy, những người khác có thể mỗi người gánh một ít phần của người không uống.' },
      ],
      sources: ['Mynavi News (7 tháng 11 năm 2026; bằng tiếng Nhật)', 'pring: khảo sát cách trả tiền tiệc công ty (2018; bằng tiếng Nhật)', 'eChineseLearning: khi nào trả «AA» (chia hóa đơn)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Đếm đồ uống bằng «cồn nguyên chất»: 500 ml bia khoảng 20 g, còn một lon chuhai thì sao?',
      description: 'Một ly không phải lúc nào cũng là một ly. Bộ Y tế, Lao động và Phúc lợi Nhật Bản đếm cồn bằng gam cồn nguyên chất. Xem công thức và ví dụ cho bia, chuhai và sake.',
      lead: 'Chính phủ không đếm đồ uống theo ly, mà theo gam cồn nguyên chất. Đây là phép tính ít người biết.',
      sections: [
        { h: '«Cồn nguyên chất» là gì?', p: [
          'Hướng dẫn của Bộ Y tế, Lao động và Phúc lợi về uống rượu có ý thức sức khỏe nói rằng cần chú ý lượng cồn nguyên chất trong đồ uống và đặt giới hạn cho bản thân.',
          'Công thức là: thể tích (ml) × nồng độ cồn (%) ÷ 100 × 0,8. Số 0,8 là khối lượng riêng của cồn.',
        ] },
        { h: 'Hãy tính thử', p: [
          '500 ml bia 5% là 500 × 5 ÷ 100 × 0,8 = 20 g. Hướng dẫn nêu cùng giá trị này làm ví dụ.',
          'Với cùng công thức, một lon chuhai 350 ml 7% khoảng 19,6 g, lon 500 ml 7% là 28 g và một go (180 ml) sake 15% khoảng 21,6 g. Đây là giá trị tính theo công thức; nồng độ khác nhau tùy sản phẩm, nên hãy kiểm tra nhãn.',
        ] },
        { h: 'Hướng dẫn của Bộ', p: [
          'Hướng dẫn nói rằng lượng cồn nguyên chất trung bình mỗi ngày từ 40 g trở lên với nam, hoặc 20 g trở lên với nữ, làm tăng nguy cơ các bệnh liên quan đến lối sống.',
          'Đây không phải là ranh giới «đến đây là an toàn» và không cho biết mức chịu đựng của từng người. Tác động khác nhau theo tuổi, giới tính và thể trạng.',
        ] },
        { h: 'Điều người tổ chức nên nhớ', p: [
          'Kế hoạch cơ bản quốc gia của Nhật yêu cầu không thúc ép người vốn không uống rượu phải uống.',
          'Quấy rối liên quan đến rượu có thể xảy ra dù không cố ý, và việc ép uống đã gây ngộ độc rượu cấp, thậm chí tử vong. Hỏi trước về đồ uống không cồn giúp người không uống yên tâm, và đó là một phần việc của người tổ chức.',
        ] },
        { h: 'Bảng nhanh: một ly có bao nhiêu gam?', p: [
          'Với dung tích và nồng độ giả định cùng công thức "ml × nồng độ × 0,8": bia tươi cỡ vừa (350 ml, 5%) là 14,0 g, highball hoặc chanh sour (350 ml, 7%) là 19,6 g, một go sake (180 ml, 15%) là 21,6 g, một ly vang (120 ml, 12%) là 11,5 g.',
          'Dung tích và nồng độ mỗi quán một khác, nên đây chỉ là con số tham khảo. Dù vậy đã thấy bia và sour chênh nhau 1,4 lần.'
        ] },
        { h: 'Đến ly thứ mấy thì chạm 20 g?', p: [
          'Lấy 20 g làm mốc thì khoảng 1,4 ly bia vừa, gần như 1 highball hoặc sour, còn sake thì chỉ một go đã vượt.',
          'Ba hoặc bốn ly trong gói uống không giới hạn 2 tiếng là khoảng 40 g, dù uống gì. Sẽ tốt nếu người tổ chức giúp mọi người dễ gọi đồ không cồn.'
        ] },
      ],
      tips: [
        { h: '«Một ly» có thể chứa nhiều gấp 1,4 lần', p: 'Với cùng 500 ml, bia 5% là 20 g và chuhai 7% là 28 g. Vì 28 ÷ 20 = 1,4, lượng cồn gấp 1,4 lần. Ở tiệc uống thỏa thích, chú ý nồng độ cồn thay vì số ly sẽ giúp tránh uống quá nhiều.' },
        { h: 'Số «0,8» liên quan đến trọng lượng', p: 'Số 0,8 trong công thức là khối lượng riêng của cồn (trọng lượng so với nước cùng thể tích). Gam đo trọng lượng cồn, một cách đếm khác với mililit mà bạn uống.' },
      ],
      faq: [
        { q: 'Tính cồn nguyên chất thế nào?', a: 'Thể tích (ml) × nồng độ (%) ÷ 100 × 0,8. Ví dụ, 500 ml bia 5% là 20 g.' },
        { q: '40 g với nam và 20 g với nữ có phải là lượng an toàn không?', a: 'Không. Đó là lượng trung bình mỗi ngày mà nếu đạt hoặc vượt thì nguy cơ bệnh liên quan đến lối sống được cho là tăng. Đó không phải lượng an toàn và cũng không phải mức chịu đựng cá nhân.' },
        { q: 'Làm gì nếu có người không uống ở buổi tiệc?', a: 'Đừng thúc ép uống và hãy chuẩn bị đồ uống không cồn. Tác động khác nhau theo thể trạng, nên đừng bao giờ ép ai.' },
        { q: 'Một ly highball có bao nhiêu cồn nguyên chất?', a: 'Với 350 ml và 7% thì khoảng 19,6 g. Con số thay đổi theo cỡ ly và nồng độ, nên hãy xem là mức tham khảo.' },
      ],
      sources: ['Bộ Y tế, Lao động và Phúc lợi: hướng dẫn uống rượu có ý thức sức khỏe (bằng tiếng Nhật)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Cách chia khi không chia hết: dùng phương pháp D’Hondt của bầu cử cho giải thưởng',
      description: 'Chia giải thưởng hoặc tiền theo quy mô nhóm hầu như không bao giờ chia hết. Chúng tôi thử phương pháp D’Hondt và phần dư lớn nhất dùng để chia ghế trong bầu cử.',
      lead: 'Bạn muốn chia 10 giải thưởng bingo cho ba phòng có quy mô khác nhau. Cách chia ghế trong bầu cử có thể giúp ích.',
      sections: [
        { h: 'Bầu cử cũng có vấn đề «không chia hết»', p: [
          'Trong bầu cử đại diện tỷ lệ, ghế được chia theo số phiếu, nhưng các con số hầu như không bao giờ chia hết. Vì vậy người ta dùng một cách tính cố định.',
          'Hạ viện và Thượng viện Nhật Bản dùng phương pháp D’Hondt cho các ghế đại diện tỷ lệ.',
        ] },
        { h: 'D’Hondt hoạt động thế nào', p: [
          'Chia số của mỗi nhóm cho 1, 2, 3 và tiếp tục, rồi trao ghế cho các kết quả (thương số) lớn nhất cho đến khi hết.',
          'Trong một ví dụ bầu cử, chia 6 ghế cho bốn đảng với 10.000, 4.500, 3.000 và 1.000 phiếu cho kết quả 4, 1, 1 và 0 ghế.',
        ] },
        { h: 'Chia 10 giải thưởng', p: [
          'Giả sử phòng A có 12 người, B có 7 và C có 3 (tổng 22), và có 10 giải thưởng. Với D’Hondt, A nhận 6, B nhận 3 và C nhận 1.',
          'Với phương pháp phần dư lớn nhất, chia cho số người mỗi giải (22 ÷ 10 = 2,2), phát phần nguyên, rồi trao phần còn lại cho các phần dư lớn nhất. Trong ví dụ này kết quả cũng là 6 cho A, 3 cho B và 1 cho C.',
        ] },
        { h: 'Phương pháp có thể thay đổi kết quả', p: [
          'Phương pháp phần dư lớn nhất nổi tiếng với một hiệu ứng lạ: tăng tổng số có thể làm phần của một nhóm giảm («nghịch lý Alabama»).',
          'Hãy quyết định và công bố phương pháp trước khi chia, như vậy sẽ không có tranh cãi sau đó.',
        ] },
        { h: 'Chúng tôi tự tính: 5 phần quà cho các đội 6, 3 và 1 người', p: [
          'Theo phương pháp D’Hondt, đội 6 người được 4, đội 3 người được 1, đội 1 người được 0. Theo phương pháp số dư lớn nhất là 3, 2 và 0. Cùng số người mà phần của đội ở giữa thay đổi theo phương pháp.',
          'D’Hondt hơi có lợi cho đội đông. Thống nhất phương pháp trước sẽ bớt phàn nàn về kết quả.'
        ] },
        { h: 'Chúng tôi tự tính: chia ¥900 tiền dư cho 3 phòng ban', p: [
          'Với các phòng 12, 7 và 3 người, chúng tôi chia chín đồng ¥100 theo số người. Cả D’Hondt lẫn số dư lớn nhất đều cho ¥500, ¥300 và ¥100.',
          'Chia theo tỷ lệ như vậy thuyết phục phòng nhỏ hơn nhiều so với câu mơ hồ "tiền dư dành cho tăng hai của đội đông".'
        ] },
      ],
      tips: [
        { h: 'D’Hondt được đặt theo tên một học giả người Bỉ', p: 'Phương pháp này được đặt theo tên luật gia người Bỉ Victor D’Hondt. Ông được cho là đã đề xuất năm 1899 và năm sau nó được dùng trong cuộc bầu cử hạ viện Bỉ.' },
        { h: 'Cũng có thể dùng cho tiền dư', p: 'Khi một số người tổ chức chia nhau khoản dư do làm tròn lên ¥100, cùng ý tưởng vẫn áp dụng được. Coi phần gánh của mỗi người như «phiếu bầu», bạn sẽ có một cách chia có lý do.' },
      ],
      faq: [
        { q: 'Phương pháp D’Hondt là gì?', a: 'Chia số của mỗi nhóm cho 1, 2, 3… rồi trao cho các kết quả lớn nhất. Nó được dùng trong bầu cử đại diện tỷ lệ ở Nhật.' },
        { q: 'Khác gì phương pháp phần dư lớn nhất?', a: 'Phần dư lớn nhất chia cho một hạn ngạch chuẩn, phát phần nguyên rồi trao phần còn lại cho các phần dư lớn nhất. Kết quả có thể trùng hoặc khác.' },
        { q: 'Hóa đơn không chia đều được thì làm sao?', a: 'Thường làm tròn đến ¥100 hoặc tương tự rồi quyết định tiền dư dùng vào đâu. Nếu cần chia cho nhiều nhóm, có thể dùng D’Hondt và các phương pháp tương tự.' },
      ],
      sources: ['Ủy ban bầu cử tỉnh Shimane: chia ghế theo phương pháp D’Hondt (bằng tiếng Nhật)', 'Seijiyama: phương pháp D’Hondt cho ghế đại diện tỷ lệ (bằng tiếng Nhật)', 'All About: cách chia ghế đại diện tỷ lệ (bằng tiếng Nhật)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Cách kiểm tra mức đóng của bạn có quá cao không: bội số của giá cơ sở, số liệu khảo sát và nên ghi gì vào lời mời',
      description: 'Một cách kiểm tra mức đóng có quá cao không bằng cách hỏi «gấp bao nhiêu lần giá cơ sở?», có ví dụ tính. Kèm khảo sát về tiệc công ty và nên ghi gì vào lời mời.',
      lead: 'Khi người tổ chức cộng thêm khoản dư hoặc mức giảm, số tiền của những người còn lại tăng lên đôi chút. Sau đây là cách kiểm tra bằng con số xem có quá tay không.',
      sections: [
        { h: 'Đánh giá «quá cao» qua tỷ lệ với giá cơ sở', p: [
          'Ở đây, tổng chi phí chia cho tổng số người gọi là «giá cơ sở». Xem mỗi khách trả gấp bao nhiêu lần giá cơ sở sẽ thấy ngay mức phụ thêm.',
          'Kanji Warikan hiện lưu ý khi bội số này đạt 1,2 hoặc hơn. Đây là mức tham khảo do chúng tôi đặt, không phải tiêu chuẩn pháp lý hay dựa trên khảo sát.',
        ] },
        { h: 'Ví dụ: ¥30.000, 10 người, với khoản dư thay đổi', p: [
          'Với ¥30.000 và 10 người (1 người tổ chức), giá cơ sở là ¥30.000 ÷ 10 = ¥3.000. Nếu người tổ chức không trả và khoản dư là ¥0, ¥3.000 hoặc ¥6.000, mỗi khách trả ¥3.400, ¥3.700 hoặc ¥4.000 (làm tròn lên ¥100).',
          'Các bội số là 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 và 4.000 ÷ 3.000 ≈ 1,33. Dù khoản dư bằng không, việc người tổ chức không trả vẫn đẩy số tiền của những người còn lại lên khoảng 1,13 lần.',
        ] },
        { h: 'Số liệu khảo sát cũng hữu ích', p: [
          'Trong khảo sát của pring năm 2018, mức đóng «mong muốn» trung bình cho tiệc công ty là ¥2.636 với nhân viên thường và ¥16.186 với trưởng phòng trở lên. Khảo sát cũng chỉ ra chênh lệch lớn so với số tiền thực tế người ta trả.',
          'Cũng có báo cáo rằng trên 30% không hài lòng với cách trả tiền ở tiệc công ty. Tuy nhiên khảo sát này đã khoảng tám năm tuổi và khác nhau theo loại tiệc. Nó không phải mức giá phổ biến hiện nay, nên hãy coi là một tham chiếu trong số nhiều tham chiếu.',
        ] },
        { h: 'Ghi chi tiết vào lời mời', p: [
          'Nếu chỉ nghe số tiền, người ta thấy đắt. Thêm một dòng về mức giảm của người tổ chức hoặc khoản dư dùng vào việc gì sẽ giúp dễ được chấp nhận hơn.',
          '«Thông báo cho người tham dự» trong Kanji Warikan (bản tiếng Nhật) tự động ghi mức giảm của người tổ chức, đơn vị làm tròn và số tiền thu dư so với chi phí.',
        ] },
        { h: 'Chúng tôi tự tính: khoản lời lớn nhất mà không vượt 1,2×', p: [
          'Với 1 người tổ chức và không giảm, chúng tôi tìm khoản lời lớn nhất mà người khác trả tối đa 1,2 lần mức cơ bản: ¥6.000 với ¥30.000 và 10 người, ¥4.000 với ¥20.000 và 5, ¥10.000 với ¥50.000 và 10, ¥20.000 với ¥100.000 và 20.',
          'Lần nào cũng đúng 20% chi phí. "Phần lời của người tổ chức tối đa 20% chi phí" là quy tắc tiện dụng khi định mức phí.'
        ] },
        { h: 'Cách ghi để không ai nói "lấy nhiều quá"', p: [
          'Ghi rõ chi tiết trong ngoặc: "Phí ¥3.300 (quán ¥30.000 + ¥3.000 công sức người tổ chức, chia cho 10)".',
          'Nói ngay từ đầu dễ chịu cho mọi người hơn nhiều so với để lộ tiền dư sau đó.'
        ] },
      ],
      tips: [
        { h: 'Cùng khoản dư nhưng ít người thì nặng hơn', p: 'Chia khoản dư ¥3.000 cho 9 khách là khoảng ¥333 mỗi người, nhưng cho 4 người là ¥750. Ở tiệc nhỏ, cùng khoản dư cho bội số lớn hơn; vì vậy hãy xem bội số trước.' },
        { h: 'Bội số là dấu hiệu «chú ý», không phải lệnh cấm', p: 'Vượt 1,2 lần không có nghĩa là không được làm. Nếu bạn đã giải thích lý do từ trước và mọi người đồng ý thì không sao. Điều quan trọng là giải thích trước khi thu tiền.' },
      ],
      faq: [
        { q: 'Bội số bao nhiêu thì còn chấp nhận được?', a: 'Không có tiêu chuẩn cố định. Kanji Warikan hiện lưu ý từ 1,2, nhưng đó chỉ là mức tham khảo. Điều quan trọng là giải thích lý do trước.' },
        { q: 'Giá cơ sở là gì?', a: 'Là tổng chi phí chia cho tổng số người. Kanji Warikan làm tròn lên đến đơn vị như ¥100 và dùng nó để tính bội số.' },
        { q: 'Khoản dư bao nhiêu là bình thường?', a: 'Không có giá trị cố định. Hãy tính trước với khoản dư ¥0, rồi xem phần phụ thêm là gấp bao nhiêu lần giá cơ sở.' },
        { q: 'Người tổ chức được lấy bao nhiêu cho công sức của mình?', a: 'Không có quy định. Theo tính toán của trang này, để người khác trả tối đa 1,2 lần mức cơ bản thì phần lời tối đa là 20% chi phí.' },
      ],
      sources: ['Báo cáo khảo sát về tiệc rượu công ty (pring, 2018, qua @Press; bằng tiếng Nhật)'],
    },
  ],
};
