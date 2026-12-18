/** 運営者名とお問い合わせメール。変えるときはここだけ直す。 */
export const MAIL = { user: 'kanjiwarikan', domain: 'gmail.com' };
export const OPERATOR: Record<string, string> = {
  ja: '屋号「幹事の割り勘ラボ」', en: 'trade name “Kanji no Warikan Lab”', ko: '상호 “간사 더치페이 랩”', zh: '字号“干事AA实验室”',
};
/** メールの表示。文字列を分けて置き、script がクリックで mailto を開けるようにする */
export const mailHtml = () => `<a class="mail" href="#" data-u="${MAIL.user}" data-d="${MAIL.domain}" rel="nofollow">${MAIL.user}<span>@</span>${MAIL.domain}</a>`;
