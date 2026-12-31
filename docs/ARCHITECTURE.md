# 構成(2026-12-09 更新)
Astro 7 の静的サイト(`dist/` を Cloudflare Pages で配信)+ Pages Functions(`functions/api/*`)+ D1(SQLite)。すべて無料プラン。

## 画面(src/pages)
- 画面は20言語(追加16言語は計算画面のみ・`src/i18n/more.ts`)。記事系は4言語(ja は `/`、en/ko/zh は `/[lang]/`): トップ(計算) / guide(使い方) / guide/calculation(計算方法) / column(記事一覧) / column/[slug](記事25本。追加16言語にはない) / faq
- 日本語のみ: guide/tips / about / privacy / terms / contact / account(マイページ) / account/reset(再設定) / admin(管理画面・noindex)(画面一覧はタブ) / 404
- sitemap.xml は `src/pages/sitemap.xml.ts` が生成(多言語は hreflang つき)

## コード
- `src/features/calculator/`: 計算(calc)・警告・通貨。UI非依存でサーバーとも共有し、単体テストの対象
- `src/features/column/`: 記事・図(詳細は docs/CONTENT_GUIDE.md)
- `src/features/admin/screens.ts`: 管理画面の画面一覧の元データ(画面を足したら更新)
- `src/scripts/*.ts`: ブラウザ側の処理。DOM は textContent / DOM API で組み立てる
- `public/_headers`: セキュリティヘッダと CSP(インラインJSなし)

## API(functions/api)
| パス | 内容 | 認可 |
|---|---|---|
| POST auth/register・login・logout・forgot・reset | 登録・ログイン・ログアウト・再設定メール・再設定 | 同一オリジン+回数制限 |
| GET/DELETE me、POST me/password | 自分の情報・退会・パスワード変更 | ログイン |
| GET/POST events、PATCH/DELETE events/:id | 保存した会の一覧・保存・集金済み切替・削除 | ログイン・本人のみ |
| PUT/DELETE settings | 計算の初期値 | ログイン |
| GET rates | 為替(Frankfurter、6時間キャッシュ) | ログイン |
| POST track | 匿名の利用計測 | 同一オリジン+回数制限 |
| GET config | メール有効か | なし(詳細は返さない) |
| POST weekly | 週次メールの起動口。金曜9時から24時間以内に1通だけ送る | なし(回数制限・宛先は管理者のみ・結果の種類だけ返す) |
| admin/* | 利用者・ログ・アクセス・週次レポート・テストメール | ADMIN_EMAILS の管理者のみ |
`_middleware.ts` が全APIの応答を reqlog に記録(IP・本文は記録しない)し、例外は中身を出さず500にする。

## 週次メール(毎週金曜 9:00 日本時間)
Cloudflare Pages には定期実行がないため、小さな Worker `kanji-warikan-weekly`(workers/weekly-mail、`0,10,20,30,40,50 0 * * FRI` UTC)が `/api/weekly` を呼ぶ。1回目で送り、残りは失敗時のやり直し(送信済みなら何もしない)。予備は Healthcheck。
本文は functions/_lib/weekly.ts が作り、「幹事ワリカン」(report.ts)・「いもむし」(habitat.ts)・「アフィリ動画」(video.ts)を分けて載せる。取得に失敗したら1回の中で最大4回読み直し、それでも欠けたら送らずに次の回でやり直す。9:50 の回になっても欠けているときだけ、「取得できませんでした。」と書いて取れた分を送る。失敗の理由は logs の weekly_fail に残る(管理画面「ログ」)。
いもむしの数字は、いもむしのDB(HABITAT_DB、読むだけ)と Chrome ウェブストアの公開ページから取る。いもむし側の licenses・activations の列を変えるときは habitat.ts も直す。
アフィリ動画の欄は、別のシステムが毎日更新する公開JSON(`generated_at`・`subject`・`text`)を読むだけ。型と長さ(本文2,000字・件名40字)を確かめ、48時間より古ければ更新が止まっていることを先頭に出す。この欄だけが欠けたときは9:20の回で切り上げ、取れた分を送る。
Worker の反映は手動: `cd workers/weekly-mail && npx wrangler@4 deploy`。

## DB(migrations/)
users / sessions / password_resets / events / user_settings / attempts(回数制限) / logs(90日で削除) / reqlog(30日で削除)。

## 認証
メール+パスワード(PBKDF2-SHA256 10万回)。セッションは256bit乱数のハッシュをD1に保存し、Cookie `kw_session`(HttpOnly/Secure/SameSite=Lax、30日)。変更系は Origin 同一ホスト必須+JSONのみ。金額は保存時にサーバーで再計算する。1人500件まで。
