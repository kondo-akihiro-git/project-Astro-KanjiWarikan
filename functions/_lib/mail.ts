import type { Env } from './types';
import { logEvent } from './log';
import { randomToken, sha256Hex } from './crypto';
import { weeklyReport } from './report';

/** 送信元: MAIL_FROM(サービス専用のアドレス。Brevoで送信元として確認済みのもの)。個人のアドレスを勝手に使わないよう、未設定なら送らない */
export const mailFrom = (env: Env) => (env.MAIL_FROM ?? '').trim();
/** BREVO_API_KEY があれば Brevo で送る(MAIL_PROVIDER は省略可)。console は開発・テスト専用 */
export const mailEnabled = (env: Env) =>
  env.MAIL_PROVIDER === 'console' || ((env.MAIL_PROVIDER ?? 'brevo') === 'brevo' && !!env.BREVO_API_KEY && /@/.test(mailFrom(env)));

const mask = (e: string) => e.replace(/^(.).*(@.*)$/, '$1***$2');

/** メール送信。未設定なら何もしない(false)。失敗してもログのみで例外は投げない */
export async function sendMail(env: Env, to: string, subject: string, text: string): Promise<boolean> {
  if (!mailEnabled(env)) return false;
  if (env.MAIL_PROVIDER === 'console') {
    // 開発・E2E専用: 本文をログに残す(本番では使わない)
    await logEvent(env, { type: 'mail', meta: JSON.stringify({ to, subject, text }) });
    return true;
  }
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY!, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: { email: mailFrom(env), name: '幹事ワリカン' }, to: [{ email: to }], subject, textContent: text }),
    });
    let why = '';
    if (!r.ok) try { why = ' ' + String(((await r.json()) as { message?: unknown }).message ?? '').slice(0, 120); } catch { /* 無視 */ }
    await logEvent(env, { type: r.ok ? 'mail_sent' : 'mail_fail', meta: `${subject} → ${mask(to)} (${r.status})${why}` });
    return r.ok;
  } catch {
    await logEvent(env, { type: 'mail_fail', meta: `${subject} → ${mask(to)} (network)` });
    return false;
  }
}

export const welcomeMail = (site: string) => ({
  subject: '【幹事ワリカン】ご登録ありがとうございます',
  text: `幹事ワリカンにご登録いただきありがとうございます。\n\nマイページ: ${site}/account/\n計算ページ: ${site}/\n\nマイページでは、計算結果の保存・飲み会ごとの利益の集計・分析、デフォルト設定が使えます。\nこのメールに心当たりがない場合は、お手数ですが破棄してください。\n\n幹事ワリカン`,
});
export const verifyMail = (site: string, token: string) => ({
  subject: '【幹事ワリカン】ご登録ありがとうございます(メールアドレスの確認)',
  text: `幹事ワリカンにご登録いただきありがとうございます。\n下記のリンクを24時間以内に開くと、登録が完了してログインできます。\n\n${site}/account/verify/#${token}\n\n心当たりがない場合は、このメールを破棄してください(7日後に自動で削除されます)。\n\n幹事ワリカン`,
});
/** 確認メールを作って送る(古いリンクは無効にする) */
export async function sendVerify(env: Env, site: string, userId: string, email: string): Promise<void> {
  const token = randomToken();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM email_verifications WHERE user_id = ?').bind(userId),
    env.DB.prepare('INSERT INTO email_verifications (token_hash, user_id, expires) VALUES (?, ?, ?)').bind(await sha256Hex(token), userId, Math.floor(Date.now() / 1000) + DAY),
  ]);
  const m = verifyMail(site, token);
  await sendMail(env, email, m.subject, m.text);
}
export const resetMail = (site: string, token: string) => ({
  subject: '【幹事ワリカン】パスワード再設定のご案内',
  text: `パスワード再設定のリクエストを受け付けました。\n下記のリンクから1時間以内に新しいパスワードを設定してください。\n\n${site}/account/reset/#${token}\n\n心当たりがない場合は、このメールを破棄してください(パスワードは変更されません)。\n\n幹事ワリカン`,
});
export const testMail = (site: string) => ({
  subject: '【幹事ワリカン】テストメール',
  text: `管理画面からのテスト送信です。このメールが届いていれば、登録完了メールとパスワード再設定メールも送れます。\n\n${site}/admin/\n\n幹事ワリカン`,
});

const DAY = 86400;
export const keyDaysLeft = (env: Env, now = Date.now()): number | null => {
  const t = Date.parse(`${env.MAIL_KEY_EXPIRES ?? ''}T00:00:00+09:00`);
  return Number.isNaN(t) ? null : Math.floor((t - now) / 1000 / DAY);
};
export interface MailHealth { enabled: boolean; daysLeft: number | null; expires: string | null; lastOk: number | null; lastFail: number | null; alert: string | null }

/**
 * メールの健康状態。Brevo のキーは「有効期限」と「90日使われないと失効」があるため、
 * 7日に1回、送信元アドレスあてに確認メールを送って使用中の状態を保ち、送れるかも確かめる(healthチェックから呼ばれる)。
 */
export async function mailHealth(env: Env, keepAlive: boolean): Promise<MailHealth> {
  const enabled = mailEnabled(env) && env.MAIL_PROVIDER !== 'console';
  const daysLeft = enabled ? keyDaysLeft(env) : null;
  const last = async (type: string) =>
    (await env.DB.prepare('SELECT MAX(at) AS at FROM logs WHERE type = ?').bind(type).first<{ at: number | null }>())?.at ?? null;
  let lastOk = await last('mail_sent');
  const lastFail = await last('mail_fail');
  const now = Math.floor(Date.now() / 1000);
  if (enabled && keepAlive && (lastOk ?? 0) < now - 7 * DAY && (lastFail ?? 0) < now - DAY) {
    const ok = await sendMail(env, mailFrom(env), '【幹事ワリカン】送信の確認(週1回・自動)',
      'メール送信が使えるかを確かめるための自動送信です。返信は不要です。\nこれが届かなくなったら、管理画面の「概要」と docs/OPERATIONS.md を確認してください。\n\n幹事ワリカン');
    if (ok) lastOk = now;
  }
  const lf = await last('mail_fail');
  let alert: string | null = null;
  if (enabled && lf !== null && lf > (lastOk ?? 0) && lf > now - 7 * DAY) alert = 'メールが送れていません(APIキーの失効・送信元の設定などを確認)';
  else if (daysLeft !== null && daysLeft <= 30) alert = `メール送信用のAPIキーの期限が近いです(残り${daysLeft}日・${env.MAIL_KEY_EXPIRES})`;
  // 要対応のあいだは、1日1回 ALERT_EMAIL にお知らせを送り続ける(1回だけだと見逃すため)
  if (alert && keepAlive && env.ALERT_EMAIL && /@/.test(env.ALERT_EMAIL) && ((await last('mail_alert')) ?? 0) < now - DAY) {
    await logEvent(env, { type: 'mail_alert', meta: alert });
    await sendMail(env, env.ALERT_EMAIL.trim(), `【要対応】幹事ワリカン: ${alert}`,
      `${alert}。\n\n対応が終わるまで、このお知らせは毎日届きます。\n管理画面: https://kanji-warikan.pages.dev/admin/\n手順: GitHub の docs/OPERATIONS.md「メールのAPIキー」\n(Claude に「メールの要対応を直して」と頼めば対応できます)\n\n幹事ワリカン`);
  }
  // 週に1回、ALERT_EMAIL に週次レポート(閲覧・計算・登録・流入元・気づき)を送る
  if (enabled && keepAlive && env.ALERT_EMAIL && /@/.test(env.ALERT_EMAIL) && ((await last('weekly_report')) ?? 0) < now - 7 * DAY + 3600) {
    await logEvent(env, { type: 'weekly_report' });
    const r = await weeklyReport(env, now);
    await sendMail(env, env.ALERT_EMAIL.trim(), `【幹事ワリカン】週次レポート 閲覧${r.views}回 計算${r.calcs}回`, r.text);
  }
  return { enabled, daysLeft, expires: enabled ? env.MAIL_KEY_EXPIRES ?? null : null, lastOk, lastFail: lf, alert };
}
