# 環境変数（実値はコミット禁止）
SITE_URL / PUBLIC_CF_ANALYTICS_TOKEN / PUBLIC_ADSENSE_CLIENT（.env.example参照、ビルド時に埋込）。CI用Secrets: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID。Variable: SITE_URL。

実行時(Cloudflare Pages Secret): ADMIN_EMAILS(管理者メール,カンマ区切り), BREVO_API_KEY と MAIL_FROM(サービス専用の送信元。両方そろうとBrevo送信が有効)/MAIL_PROVIDER(任意。console は開発用), ALERT_EMAIL(週次メールの宛先)。DBの接続は wrangler.toml の DB と HABITAT_DB(いもむしのDB、読むだけ)。詳細は functions/_lib/mail.ts, admin.ts。
管理画面の画面一覧は src/features/admin/screens.ts が元データ。画面追加時は必ず更新。
