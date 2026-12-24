// Cloudflare D1 / Pages Functions の最小限の型(外部型パッケージを増やさないため自前定義)
export interface D1Result<T = unknown> { results?: T[]; success: boolean; meta?: { changes?: number } }
export interface D1PreparedStatement {
  bind(...v: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}
export interface D1Database { prepare(q: string): D1PreparedStatement; batch(s: D1PreparedStatement[]): Promise<D1Result[]> }
export interface Env {
  DB: D1Database;
  /** いもむし(別アプリ)のDB。週次メールの集計で読むだけ。書き込み禁止 */
  HABITAT_DB?: D1Database;
  /** 管理者メール(カンマ区切り)。Cloudflareのシークレットで設定 */
  ADMIN_EMAILS?: string;
  /** 'brevo' | 'console'(開発・テスト専用) 。未設定ならメール送信無効 */
  MAIL_PROVIDER?: string;
  BREVO_API_KEY?: string;
  MAIL_FROM?: string;
  /** Brevo APIキーの有効期限(YYYY-MM-DD)。wrangler.toml の [vars] */
  MAIL_KEY_EXPIRES?: string;
  /** 週次メールの宛先(管理者の個人アドレス)。Cloudflare のシークレット */
  ALERT_EMAIL?: string;
  /** Googleログイン(Google Cloud の OAuth クライアント)。Cloudflareのシークレット。未設定ならボタンを出さない */
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
}
export interface Ctx { request: Request; env: Env; params: Record<string, string | string[]> }
export type Handler = (c: Ctx) => Promise<Response> | Response;
