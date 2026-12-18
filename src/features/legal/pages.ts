/** 運営者情報・お問い合わせ・プライバシー・利用規約の英語・韓国語・中国語版。日本語版は src/pages/*.astro。
 *  本文の href は `@/` で始め、言語の接頭辞に置き換える。 */
export type LegalKey = 'about' | 'contact' | 'privacy' | 'terms';
export interface LegalPage { title: string; description: string; h1: string; lead?: string; sections: { h: string; p?: string[]; ul?: string[] }[]; foot?: string }
export type LegalLang = 'en' | 'ko' | 'zh';

const REPO = 'https://github.com/kondo-akihiro-git/project-Astro-KanjiWarikan';

export const LEGAL: Record<LegalLang, Record<LegalKey, LegalPage>> = {
  en: {
    about: {
      title: 'About the Operator | Kanji Warikan', description: 'About Kanji Warikan: its purpose, how articles are written and sourced, how corrections are handled, and the update policy.',
      h1: 'About the Operator', lead: 'Kanji Warikan is a free service that helps organizers of parties and events handle the money calculation and explain it to others.',
      sections: [
        { h: 'The service', ul: ['Service name: Kanji Warikan', `Operation: run by an individual (the source code is <a href="${REPO}" rel="noopener">public on GitHub</a>)`, 'Contact: {{MAIL}} (<a href="@/contact/">Contact page</a>)', 'Launched: December 2026'],
          p: ['Enter the cost and the number of people, and the tool decides each guest’s share and the organizer’s share. Its strength is that organizers can check whether they are collecting too much, through the multiple of the base price and the organizer’s profit. See <a href="@/guide/">How to use</a> and <a href="@/guide/calculation/">How it works</a>.'] },
        { h: 'Why it was made', p: ['An organizer takes on everything from booking the restaurant to collecting money. When the per-person amount does not divide evenly, or when the organizer may pay a little less, the questions begin. Many bill-splitting apps exist, but few help explain to guests why an amount is what it is. This service aims to calculate the amount and provide material to explain it.'] },
        { h: 'How articles are written', ul: ['Official sources (ministries, courts, local governments, laws) come first; otherwise reliable news or expert explanations are used.', 'Figures follow the source, including the survey year and target.', 'Values calculated by us are labeled as examples, and the numbers in the text and diagrams match.', 'Anything we could not confirm is not written. For legal or tax topics, please also check official sources.', 'No photos or images from other sites are used; every diagram is original.'],
          p: ['The list of articles is on the <a href="@/column/">Articles</a> page. Each article shows its sources and the date it was checked.'] },
        { h: 'Corrections and updates', p: ['If you find a mistake or outdated information, please tell us through the <a href="@/contact/">Contact page</a>. After checking, we correct the article and update its checked date. Topics that change often, such as taxes, laws and discount schemes, have their sources reviewed regularly.'] },
        { h: 'Using the service', p: ['This service gives a guide for calculation; the final decision about the amount to collect is yours. See the <a href="@/privacy/">Privacy Policy</a> for how personal data is handled and the <a href="@/terms/">Terms of Use</a> for the conditions.'] },
      ] },
    contact: {
      title: 'Contact | Kanji Warikan', description: 'How to contact Kanji Warikan: where to report bugs, requests and article errors, and what to include.',
      h1: 'Contact', lead: 'Please send bug reports, requests and reports of article errors through GitHub Issues.',
      sections: [
        { h: 'How to contact us', p: ['Email: {{MAIL}}', 'We accept inquiries through Issues in our public GitHub repository (a GitHub account is required).', `<a class="cta" href="${REPO}/issues" rel="noopener">Open GitHub Issues</a>`, 'Issues are public. You do not need to write an email address. We reply inside the Issue. Because this is run by an individual, replies may take some time.'] },
        { h: 'What to include', ul: ['Bug: your device (phone or PC), browser, the steps you took, and what happened.', 'Calculation question: the conditions you entered (cost, people, organizers, discount, rounding unit) and the result you expected.', 'Article error: the article title, the sentence in question, and a source for what you believe is correct.', 'Request: the situation in which you had trouble.'] },
        { h: 'Please do not include', p: ['Do not post participants’ names, itemized real amounts, passwords or anything that identifies a person. Anyone can read Issues.'] },
        { h: 'Related pages', p: ['Common questions are in the <a href="@/faq/">FAQ</a>, usage in <a href="@/guide/">How to use</a>, and the calculation steps in <a href="@/guide/calculation/">How it works</a>. For data handling, see the <a href="@/privacy/">Privacy Policy</a>.'] },
      ] },
    privacy: {
      title: 'Privacy Policy | Kanji Warikan', description: 'The privacy policy of Kanji Warikan: how input, accounts, email, usage records, analytics and advertising are handled.',
      h1: 'Privacy Policy',
      sections: [
        { h: 'Input data', p: ['The cost, number of people and other values you enter, and the calculation, are processed entirely in your browser and are not sent to our servers (except when you record them in My Page). Calculation history (up to 20 entries) is stored in your browser’s localStorage. It is per device and browser, is not synced, and can be deleted in your browser settings.'] },
        { h: 'Account (optional)', p: ['Only if you use My Page, we store your email address, your password (stored hashed; the original is never stored) and the calculations you save (name, date, amounts, number of people, discount and so on) on an external cloud service provided by a U.S. company. The purposes are login and displaying, totaling and analyzing your saved data. A required cookie (kw_session) keeps you logged in. You can delete your account at any time from My Page; deleting it deletes all saved data. Recorded parties are deleted automatically five years after creation.'] },
        { h: 'Email', p: ['We send email to the registered address only to confirm registration and to guide password resets (an email delivery provider may be used). We do not send advertising or promotional email.'] },
        { h: 'Sign-in with Google (optional)', p: ['If you sign in or register with a Google account, the only thing we receive from Google is your email address (confirmed by Google). We do not receive your name, photo or contacts, and we never know your Google password.'] },
        { h: 'Usage records', p: ['To improve the service and prevent abuse, we record operations such as login, registration and password changes, page views (the page, which site you came from (site name only), phone or PC), and the number of calculations and link clicks, together with a random anonymous ID stored on your device (it does not identify you). We do not record the amounts or numbers of people you enter. Records are deleted automatically after 90 days. For troubleshooting, each request to our server is recorded with its time, type, result (success or failure), processing time and country or region (estimated from the connection). IP addresses are not stored, and this record is deleted after 30 days. No information about you is sent outside when exchange rates are fetched.'] },
        { h: 'Analytics', p: ['To understand usage, we may use an analytics service that does not use cookies. The amounts and numbers of people you enter are not sent.'] },
        { h: 'Advertising and affiliate links', p: ['This site may show ads from advertising providers such as Google AdSense. To show ads based on your interests, providers may use cookies and information about your past visits to this and other sites. You can read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information</a> and turn off personalized ads at any time in <a href="https://adssettings.google.com/" rel="noopener">Google’s ad settings</a>. The amounts and numbers of people you enter are not sent for advertising. Ads and affiliate links are labeled “Ad” or “PR”.'] },
        { h: 'Contact', p: ['Operator: {{OP}}. Email: {{MAIL}}. See also the <a href="@/contact/">Contact page</a>.'] },
      ], foot: 'Established: December 7, 2026 / Revised: December 18, 2026' },
    terms: {
      title: 'Terms of Use | Kanji Warikan', description: 'The terms of use of Kanji Warikan.',
      h1: 'Terms of Use', lead: 'These terms are the conditions for using Kanji Warikan (the “Service”). By using the Service you agree to them. See <a href="@/about/">About the Operator</a> and the <a href="@/privacy/">Privacy Policy</a> as well.',
      sections: [
        { h: 'Terms', ul: ['The Service is provided free of charge, and the accuracy and usefulness of results are not guaranteed. Please check the amount you collect yourself.', 'The operator is not liable for damage arising from use of the Service, except in cases of intent or gross negligence.', 'When explaining amounts to participants, do so without misleading them about the cost or profit.', 'Unauthorized access and actions that place excessive load are prohibited.', 'The Service may be changed or stopped without notice. These terms may be revised as needed.', 'Without logging in, calculation history is stored only in your browser and is not synced between devices.', 'My Page (optional) lets you register with an email address and password. You are responsible for managing your password and must not let others use it. A password can be reset only when email sending is available. The operator is not liable if data is lost. Registration may be deleted when misuse is suspected.'],
          p: ['Articles are general information, not advice for individual circumstances. For legal, tax and institutional decisions, check official materials or a professional.', 'For inquiries, see the <a href="@/contact/">Contact page</a>.'] },
      ] },
  },
  ko: {
    about: {
      title: '운영자 정보 | 간사 더치페이', description: '간사 더치페이의 운영자 정보. 사이트의 목적, 기사 작성과 출처 확인 방법, 정정 접수, 갱신 방침을 정리했습니다.',
      h1: '운영자 정보', lead: '간사 더치페이는 회식이나 행사의 간사가 돈 계산과 설명으로 곤란하지 않도록 돕는 무료 서비스입니다.',
      sections: [
        { h: '서비스 개요', ul: ['서비스 이름: 간사 더치페이', `운영 형태: 개인 운영(프로그램은 <a href="${REPO}" rel="noopener">GitHub에 공개</a>되어 있습니다)`, '연락처: {{MAIL}} (<a href="@/contact/">문의 페이지</a>)', '공개: 2026년 12월'],
          p: ['비용과 인원을 입력하면 참가자 1인의 금액과 간사의 금액을 정합니다. 간사가 너무 많이 걷고 있지 않은지를 기본 금액의 배율과 간사의 이익으로 확인할 수 있는 것이 특징입니다. <a href="@/guide/">사용법</a>과 <a href="@/guide/calculation/">계산 방법</a>에서 설명합니다.'] },
        { h: '만든 이유', p: ['회식 간사는 가게 예약부터 회비 걷기까지 맡습니다. 게다가 1인당 금액이 나누어떨어지지 않으면 우수리 처리나 ‘간사는 조금 싸게 해도 되는가’로 고민합니다. 더치페이 앱은 많지만 참가자에게 금액의 이유를 어떻게 설명할지까지 돕는 것은 적다고 생각해 금액 계산과 설명 자료를 갖추는 것을 목적으로 했습니다.'] },
        { h: '해설 기사를 쓰는 방법', ul: ['공적 자료(부처·법원·지자체·법령)를 우선하고, 없으면 신뢰할 수 있는 보도나 전문가 해설을 씁니다.', '숫자는 출처대로 쓰고 조사 연도와 대상의 차이도 씁니다.', '직접 계산한 값은 ‘계산 예’임을 알 수 있게 쓰고, 기사 안의 숫자는 본문과 그림을 맞춥니다.', '확인하지 못한 것은 쓰지 않습니다. 법률·세금 관련 기사는 공식 자료도 확인하세요.', '사진이나 다른 사이트의 이미지는 쓰지 않고 그림은 모두 직접 만든 것입니다.'],
          p: ['기사 목록은 <a href="@/column/">해설 기사</a>에 있습니다. 각 기사 아래에 출처와 내용을 확인한 날을 싣고 있습니다.'] },
        { h: '정정과 갱신', p: ['오류나 오래된 정보를 발견하시면 <a href="@/contact/">문의</a>로 알려 주세요. 확인한 뒤 기사를 고치고 확인한 날을 갱신합니다. 세금·법률·할인 제도처럼 바뀌기 쉬운 기사는 정기적으로 출처를 다시 확인합니다.'] },
        { h: '이용에 있어서', p: ['본 서비스는 계산의 기준을 제공하는 것이며 걷는 금액의 최종 판단은 이용자 본인이 하세요. 개인정보 취급은 <a href="@/privacy/">개인정보 처리방침</a>, 이용 조건은 <a href="@/terms/">이용약관</a>을 확인하세요.'] },
      ] },
    contact: {
      title: '문의 | 간사 더치페이', description: '간사 더치페이 문의 방법. 불편 사항·요청·기사 오류의 연락처와 적어 주실 내용을 정리했습니다.',
      h1: '문의', lead: '불편 사항, 요청, 기사 오류 지적은 GitHub Issue로 보내 주세요.',
      sections: [
        { h: '연락 방법', p: ['이메일: {{MAIL}}', '문의는 공개된 GitHub 저장소의 Issue에서 받습니다(GitHub 계정이 필요합니다).', `<a class="cta" href="${REPO}/issues" rel="noopener">GitHub Issues 열기</a>`, 'Issue는 공개됩니다. 이메일 주소 등 연락처는 적지 않아도 됩니다. 답변은 Issue 안에서 합니다. 개인 운영이라 답변까지 시간이 걸릴 수 있습니다.'] },
        { h: '적어 주실 내용', ul: ['불편 사항: 사용한 기기(스마트폰·PC), 브라우저, 조작 순서, 일어난 일.', '계산 의문: 입력한 조건(비용·인원·간사 인원·할인·단위)과 기대한 결과.', '기사 오류: 기사 제목, 신경 쓰인 문장, 올바르다고 생각하는 정보의 출처.', '요청: 어떤 상황에서 곤란했는지.'] },
        { h: '적지 말아 주세요', p: ['참가자 이름, 실제 금액 명세, 비밀번호, 개인을 특정할 수 있는 정보는 적지 마세요. Issue는 누구나 읽을 수 있습니다.'] },
        { h: '함께 읽을 페이지', p: ['자주 묻는 질문은 <a href="@/faq/">자주 묻는 질문</a>, 사용법은 <a href="@/guide/">사용법</a>, 계산 순서는 <a href="@/guide/calculation/">계산 방법</a>에 정리했습니다. 데이터 취급은 <a href="@/privacy/">개인정보 처리방침</a>을 확인하세요.'] },
      ] },
    privacy: {
      title: '개인정보 처리방침 | 간사 더치페이', description: '간사 더치페이의 개인정보 처리방침. 입력값, 계정, 이메일, 이용 기록, 분석, 광고의 취급을 설명합니다.',
      h1: '개인정보 처리방침',
      sections: [
        { h: '입력 정보의 취급', p: ['비용·인원 등 입력값과 계산은 모두 이용자의 브라우저 안에서 처리되며 당 사이트의 서버로 전송되지 않습니다(마이페이지에 기록하는 경우 제외). 계산 이력(최대 20건)은 브라우저의 localStorage에 저장됩니다. 이 저장은 기기·브라우저 단위이며 다른 기기와 동기화되지 않고 브라우저 설정에서 삭제할 수 있습니다.'] },
        { h: '계정(선택)', p: ['마이페이지를 사용하는 경우에 한해 이메일 주소, 비밀번호(해시화해 저장하며 원래 비밀번호는 저장하지 않음), 저장한 계산 내용(이름·날짜·금액·인원·할인율 등)을 미국 사업자가 제공하는 외부 클라우드 서비스에 저장합니다. 이용 목적은 로그인, 저장 데이터의 표시·집계·분석뿐입니다. 로그인 상태 유지를 위해 필수 쿠키(kw_session)를 사용합니다. 계정은 마이페이지에서 언제든 삭제할 수 있으며 삭제하면 저장 데이터도 모두 삭제됩니다. 기록한 회식은 작성 후 5년이 지나면 자동으로 삭제합니다.'] },
        { h: '이메일 발송', p: ['등록 완료 알림과 비밀번호 재설정 안내를 위해서만 등록된 이메일 주소로 메일을 보냅니다(메일 배송 사업자를 이용할 수 있습니다). 광고나 홍보 메일은 보내지 않습니다.'] },
        { h: 'Google 계정으로 로그인(선택)', p: ['Google 계정으로 로그인·등록하는 경우 Google에서 받는 것은 이메일 주소(Google이 확인한 것)뿐입니다. 이름·사진·연락처는 받지 않습니다. Google 비밀번호를 본 서비스가 알 수는 없습니다.'] },
        { h: '이용 기록', p: ['서비스 개선과 부정 이용 방지를 위해 로그인·등록·비밀번호 변경 등의 조작 기록, 페이지 열람(본 페이지, 어느 사이트에서 왔는지(사이트 이름만), 스마트폰인지 PC인지), 계산 버튼 실행 횟수와 링크 클릭을 기기에 저장한 무작위 익명 ID(개인을 특정하지 않음)와 함께 기록합니다. 입력한 금액·인원 등은 기록하지 않습니다. 기록은 90일이 지나면 자동 삭제합니다. 또한 장애 확인을 위해 서버 통신마다 일시·처리 종류·결과(성공/실패)·처리 시간·국가나 지역(통신에서 추정)을 기록합니다. IP 주소는 저장하지 않고 이 기록은 30일 만에 삭제합니다. 환율을 가져올 때 이용자 정보는 외부에 보내지 않습니다.'] },
        { h: '접속 분석', p: ['이용 상황 파악을 위해 쿠키를 쓰지 않는 접속 분석 서비스를 이용할 수 있습니다. 입력한 금액·인원은 전송하지 않습니다.'] },
        { h: '광고·제휴 링크', p: ['당 사이트는 Google AdSense 등 광고 배포 사업자의 광고를 표시할 수 있습니다. 광고 사업자는 이용자의 관심에 맞는 광고를 표시하기 위해 쿠키 등을 사용해 당 사이트나 다른 사이트의 과거 접속 정보를 이용할 수 있습니다. <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Google의 정보 사용 방식</a>은 여기에서 확인할 수 있습니다. 맞춤 광고는 <a href="https://adssettings.google.com/" rel="noopener">Google 광고 설정</a>에서 언제든 끌 수 있습니다. 입력한 금액·인원은 광고를 위해 전송하지 않습니다. 광고·제휴 링크에는 ‘광고’ ‘PR’을 표시합니다.'] },
        { h: '문의', p: ['운영자: {{OP}}. 이메일: {{MAIL}}. <a href="@/contact/">문의 페이지</a>도 확인하세요.'] },
      ], foot: '제정: 2026년 12월 7일 / 개정: 2026년 12월 18일' },
    terms: {
      title: '이용약관 | 간사 더치페이', description: '간사 더치페이의 이용약관.',
      h1: '이용약관', lead: '이 약관은 간사 더치페이(이하 ‘본 서비스’)를 사용할 때의 조건입니다. 사용을 시작한 시점에 이 약관에 동의한 것으로 봅니다. <a href="@/about/">운영자 정보</a>와 <a href="@/privacy/">개인정보 처리방침</a>도 확인하세요.',
      sections: [
        { h: '약관', ul: ['본 서비스는 무료로 제공되며 계산 결과의 정확성·유용성을 보증하지 않습니다. 걷는 금액은 이용자의 책임으로 확인하세요.', '본 서비스의 이용으로 생긴 손해에 대해 운영자는 고의 또는 중대한 과실이 있는 경우를 제외하고 책임지지 않습니다.', '참가자에게 금액을 설명할 때는 비용이나 이익을 오인시키지 않는 방식으로 하세요.', '부정 접근, 과도한 부하를 주는 행위를 금지합니다.', '본 서비스는 예고 없이 변경·중단될 수 있습니다. 본 약관은 필요에 따라 개정합니다.', '로그인하지 않은 상태의 계산 이력은 이용자의 브라우저에만 저장되며 기기 간에 동기화되지 않습니다.', '마이페이지(선택)에서는 이메일 주소와 비밀번호로 등록할 수 있습니다. 비밀번호 관리는 이용자의 책임이며 타인이 사용하게 해서는 안 됩니다. 비밀번호 재설정은 메일 발송이 가능한 경우에만 할 수 있습니다. 데이터가 사라진 경우 운영자는 책임지지 않습니다. 부정 이용의 우려가 있는 경우 등에는 등록을 삭제할 수 있습니다.'],
          p: ['해설 기사의 내용은 일반적인 정보이며 개별 사정에 대한 조언이 아닙니다. 법률·세금·각종 제도에 관한 판단은 공식 자료나 전문가의 확인을 받으세요.', '문의는 <a href="@/contact/">문의 페이지</a>로 부탁드립니다.'] },
      ] },
  },
  zh: {
    about: {
      title: '运营者信息 | 干事AA', description: '干事AA的运营者信息。整理网站目的、文章的写法与来源核实、更正受理和更新方针。',
      h1: '运营者信息', lead: '干事AA是一项免费服务，帮助聚餐和活动的组织者轻松处理费用计算与向大家说明。',
      sections: [
        { h: '服务概要', ul: ['服务名称：干事AA', `运营形式：个人运营(程序<a href="${REPO}" rel="noopener">在GitHub上公开</a>)`, '联系方式：{{MAIL}} (<a href="@/contact/">联系页面</a>)', '上线：2026年12月'],
          p: ['输入费用和人数，就会决定每位参与者和组织者各付多少。特点是可以通过相对基础金额的倍数和组织者的利润，确认组织者是否多收了钱。使用方法见<a href="@/guide/">使用方法</a>，计算步骤见<a href="@/guide/calculation/">计算方法</a>。'] },
        { h: '为什么做这个', p: ['聚餐的组织者要负责从订餐厅到收费的一切。人均金额除不尽时，零头怎么处理、组织者能否少付一点，都让人犯难。AA计算的应用很多，但帮助向参与者说明金额理由的很少，所以我们的目标是做好金额计算，并提供说明所需的材料。'] },
        { h: '解说文章的写法', ul: ['优先使用公共资料(各部委、法院、地方政府、法令)，没有的话使用可靠的报道或专家解说。', '数字按来源如实书写，并写明调查年份和对象的不同。', '自己计算的值会标明是“计算示例”，文章中的数字与图表保持一致。', '无法确认的内容不写。涉及法律、税金的文章，请同时核对官方资料。', '不使用照片或其他网站的图片，图表全部为原创。'],
          p: ['文章列表见<a href="@/column/">解说文章</a>。每篇文章下方都列有来源和核实日期。'] },
        { h: '更正与更新', p: ['如发现错误或过时的信息，请通过<a href="@/contact/">联系页面</a>告诉我们。确认后会修改文章并更新核实日期。税金、法律、优惠制度等容易变化的文章，会定期重新核对来源。'] },
        { h: '使用须知', p: ['本服务提供的是计算参考，收取金额的最终判断请由使用者自行决定。个人信息的处理见<a href="@/privacy/">隐私政策</a>，使用条件见<a href="@/terms/">使用条款</a>。'] },
      ] },
    contact: {
      title: '联系 | 干事AA', description: '联系干事AA的方法。整理了故障、需求、文章错误的联系渠道，以及请附上的内容。',
      h1: '联系', lead: '故障报告、需求、文章错误的指正，请通过GitHub Issue提交。',
      sections: [
        { h: '联系方式', p: ['邮箱：{{MAIL}}', '我们通过公开的GitHub仓库的Issue受理咨询(需要GitHub账号)。', `<a class="cta" href="${REPO}/issues" rel="noopener">打开 GitHub Issues</a>`, 'Issue是公开的。不需要写邮箱等联系方式。回复在Issue中进行。由于是个人运营，回复可能需要一些时间。'] },
        { h: '请写明的内容', ul: ['故障：使用的设备(手机或电脑)、浏览器、操作步骤、发生的情况。', '计算疑问：输入的条件(费用、人数、组织者人数、优惠、取整单位)和期望的结果。', '文章错误：文章标题、有疑问的句子、认为正确的信息的来源。', '需求：在什么场合遇到了困难。'] },
        { h: '请不要写', p: ['请不要写参与者姓名、实际金额明细、密码或能识别个人的信息。任何人都能看到Issue。'] },
        { h: '相关页面', p: ['常见问题见<a href="@/faq/">常见问题</a>，使用方法见<a href="@/guide/">使用方法</a>，计算步骤见<a href="@/guide/calculation/">计算方法</a>。数据的处理请看<a href="@/privacy/">隐私政策</a>。'] },
      ] },
    privacy: {
      title: '隐私政策 | 干事AA', description: '干事AA的隐私政策。说明输入内容、账号、邮件、使用记录、访问分析和广告的处理方式。',
      h1: '隐私政策',
      sections: [
        { h: '输入信息的处理', p: ['您输入的费用、人数等数值和计算，全部在您的浏览器内处理，不会发送到本网站的服务器(记录到“我的页面”时除外)。计算历史(最多20条)保存在浏览器的localStorage中。该保存以设备和浏览器为单位，不会与其他设备同步，可在浏览器设置中删除。'] },
        { h: '账号(可选)', p: ['仅在使用“我的页面”时，才会把您的邮箱地址、密码(经哈希处理后保存，不保存原密码)和保存的计算内容(名称、日期、金额、人数、优惠率等)保存到外部云服务(由美国企业提供)上。用途仅限登录以及保存数据的显示、汇总和分析。为保持登录状态，使用必需的Cookie(kw_session)。账号可随时在“我的页面”删除，删除后保存的数据也全部删除。记录的聚餐在创建5年后自动删除。'] },
        { h: '邮件发送', p: ['仅为注册完成通知和密码重设指引，向注册的邮箱地址发送邮件(可能使用邮件投递服务商)。不会发送广告或宣传邮件。'] },
        { h: '使用Google账号登录(可选)', p: ['使用Google账号登录或注册时，我们从Google获得的只有邮箱地址(经Google确认的)。不会获得姓名、照片、联系人等。本服务不会知道您的Google密码。'] },
        { h: '使用情况记录', p: ['为改进服务和防止滥用，我们会记录登录、注册、修改密码等操作，页面浏览(所看页面、从哪个网站来(仅网站名)、手机还是电脑)，计算按钮的执行次数和链接点击，并附带保存在设备上的随机匿名ID(不识别个人)。不记录输入的金额、人数等。记录在90天后自动删除。另外，为确认故障，每次与服务器的通信会记录时间、处理类型、结果(成功或失败)、处理时间和国家或地区(由通信推测)。不保存IP地址，此记录在30天后删除。获取汇率时，不会向外部发送使用者的信息。'] },
        { h: '访问分析', p: ['为了解使用情况，可能使用不使用Cookie的访问分析服务。不会发送输入的金额和人数。'] },
        { h: '广告与联盟链接', p: ['本网站可能展示Google AdSense等广告服务商的广告。广告服务商为展示符合您兴趣的广告，可能使用Cookie等，利用您过去访问本网站或其他网站的信息。<a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Google如何使用信息</a>可在此查看。个性化广告可随时在<a href="https://adssettings.google.com/" rel="noopener">Google广告设置</a>中关闭。输入的金额和人数不会为广告而发送。广告和联盟链接会标明“广告”或“PR”。'] },
        { h: '联系', p: ['运营者：{{OP}}。邮箱：{{MAIL}}。也请见<a href="@/contact/">联系页面</a>。'] },
      ], foot: '制定：2026年12月7日 / 修订：2026年12月18日' },
    terms: {
      title: '使用条款 | 干事AA', description: '干事AA的使用条款。',
      h1: '使用条款', lead: '本条款是使用干事AA(以下称“本服务”)的条件。开始使用即视为同意本条款。也请查看<a href="@/about/">运营者信息</a>和<a href="@/privacy/">隐私政策</a>。',
      sections: [
        { h: '条款', ul: ['本服务免费提供，不保证计算结果的准确性和有用性。收取的金额请由使用者自己负责确认。', '因使用本服务造成的损害，运营者除故意或重大过失外不承担责任。', '向参与者说明金额时，请以不让人误解费用或利润的方式进行。', '禁止未经授权的访问和造成过度负载的行为。', '本服务可能不经预告而变更或停止。本条款会根据需要修订。', '未登录时的计算历史仅保存在您的浏览器中，不会在设备之间同步。', '“我的页面”(可选)可用邮箱地址和密码注册。密码由使用者自行管理，不得让他人使用。仅在可以发送邮件时才能重设密码。数据丢失时运营者不承担责任。有滥用嫌疑等情况下，可能删除注册。'],
          p: ['解说文章的内容是一般性信息，不是针对个别情况的建议。涉及法律、税金和各类制度的判断，请查阅官方资料或向专业人士确认。', '咨询请通过<a href="@/contact/">联系页面</a>。'] },
      ] },
  },
};
