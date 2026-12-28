/**
 * 画面管理の定義(画面一覧・遷移図の元データ)。
 * 画面を追加・変更・遷移を変えたら、ここも必ず更新する(docs/UI_SPEC.md 参照)。
 * src/pages の各ページがここに載っているかは tests/unit/admin.test.ts で確かめている。
 */
export interface Screen { id: string; title: string; path: string; note: string; group: string }
export interface Group { id: string; title: string; x: number; y: number; cols?: number }
export interface Edge { a: string; b: string; label?: string }

/** 画面のまとまり(遷移図の枠)。x, y は枠の左上 */
export const GROUPS: Group[] = [
  { id: 'start', title: '最初に開く画面', x: 20, y: 250 },
  { id: 'header', title: 'ヘッダー(全ページ共通)', x: 290, y: 30 },
  { id: 'footer', title: 'フッター(全ページ共通)', x: 290, y: 300, cols: 2 },
  { id: 'mail', title: 'メールのリンクから', x: 790, y: 30 },
  { id: 'admin', title: '管理者だけ', x: 790, y: 200 },
  { id: 'error', title: '存在しないURLを開いたとき', x: 790, y: 400 },
];

export const SCREENS: Screen[] = [
  { id: 'home', title: 'トップ(計算)', path: '/', note: '費用・人数・幹事の利益・割引を入れて計算。結果・計算履歴・(ログイン中は)記録。', group: 'start' },
  { id: 'guide', title: '使い方', path: '/guide/', note: '実際の画面に番号付きの吹き出しで操作を説明。特長の紹介。', group: 'header' },
  { id: 'calc', title: '計算方法', path: '/guide/calculation/', note: '金額が決まるまでの流れと計算例。', group: 'header' },
  { id: 'account', title: 'マイページ', path: '/account/', note: 'ログイン・登録、記録した飲み会、集計、初期設定、アカウント。', group: 'header' },
  { id: 'lang', title: 'ほかの言語のトップ', path: '/en/', note: '言語メニューから。英語など19言語(使い方・計算方法つき。記事・よくある質問は英語・韓国語・中国語だけ)。', group: 'header' },
  { id: 'column', title: '解説記事', path: '/column/', note: '解説記事25本(図・計算例・出典つき)。記事ページは /column/記事名/。', group: 'footer' },
  { id: 'faq', title: 'よくある質問', path: '/faq/', note: 'ツールと記事のよくある質問。', group: 'footer' },
  { id: 'tips', title: '飲み会代の決め方', path: '/guide/tips/', note: '飲み会代の決め方の解説(日本語のみ)。', group: 'footer' },
  { id: 'about', title: '運営者情報', path: '/about/', note: '運営者と連絡先。', group: 'footer' },
  { id: 'privacy', title: 'プライバシー', path: '/privacy/', note: '個人情報・Cookie・計測・アカウントの扱い。', group: 'footer' },
  { id: 'terms', title: '利用規約', path: '/terms/', note: '免責・アカウントの決まり。', group: 'footer' },
  { id: 'contact', title: 'お問い合わせ', path: '/contact/', note: '問い合わせ先の案内。', group: 'footer' },
  { id: 'verify', title: 'メールアドレスの確認', path: '/account/verify/', note: '登録時のメールのリンクから開く。確認できたらマイページへ。', group: 'mail' },
  { id: 'reset', title: 'パスワード再設定', path: '/account/reset/', note: '再設定メールのリンクから開き、新しいパスワードを決める。', group: 'mail' },
  { id: 'admin', title: '管理画面', path: '/admin/', note: '概要・登録者・操作の記録・エラーと通信・画面一覧(この遷移図)のタブ(管理者だけ)。', group: 'admin' },
  { id: 'notfound', title: 'ページが見つかりません', path: '/404/', note: 'どのリンクからも行かない。URLを打ち間違えたときに出る。', group: 'error' },
];

/** 枠どうしの主なつながり(a から b へ移動できる) */
export const EDGES: Edge[] = [
  { a: 'start', b: 'header' },
  { a: 'start', b: 'footer' },
  { a: 'header', b: 'mail', label: '登録・再設定' },
  { a: 'header', b: 'admin', label: 'マイページから' },
];

export const NODE_W = 200;
export const NODE_H = 40;
export const GAP = 10;
export const PAD = 30;
