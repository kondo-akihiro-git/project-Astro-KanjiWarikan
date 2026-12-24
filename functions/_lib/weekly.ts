import type { Env } from './types';
import { keyDaysLeft, mailEnabled, sendMail } from './mail';
import { FAILED, habitatReport } from './habitat';
import { weeklyReport } from './report';

// 週次の分析メール。毎週金曜 9:00(日本時間 = 金曜 0:00 UTC)に1通だけ送る。
// 起動するのは workers/weekly-mail(Cloudflare の定期実行)。GitHub の Healthcheck が予備として後から呼ぶ。
const HOUR = 3600, DAY = 86400, WEEK = 7 * DAY;
/** 9時に送れなかったとき、あとから送り直してよい時間 */
const LATE = 24 * HOUR;

/** 直近の「金曜 0:00 UTC」。1970-01-01 は木曜なので、最初の金曜は 86400 秒 */
export const lastSlot = (now: number) => Math.floor((now - DAY) / WEEK) * WEEK + DAY;

/** 1通分の件名と本文。どちらかの取得に失敗しても、もう片方は載せる */
export async function weeklyMail(env: Env, now: number, habitat = habitatReport): Promise<{ subject: string; text: string }> {
  const [w, h] = await Promise.all([weeklyReport(env, now).catch(() => null), habitat(env, now).catch(() => null)]);
  const md = (sec: number) => { const d = new Date((sec + 9 * HOUR) * 1000); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`; };
  const left = keyDaysLeft(env, now * 1000);
  const text = [
    '週次レポート', `${md(now - WEEK)}から${md(now)}までの様子です。`,
    // 期限が切れるとメール自体が止まるので、近いときだけここで知らせる(単独の警告メールは送らない)
    ...(left !== null && left <= 30 ? [`メール送信用の鍵の期限まで、あと${left}日です。`] : []),
    '', '【幹事ワリカン】', w?.text ?? FAILED,
    '', '【いもむし】', h?.text ?? FAILED,
  ].join('\n');
  const a = w ? `閲覧${w.views}回` : '取得できず';
  const b = h && h.bought !== null ? `購入${h.bought}件` : '取得できず';
  return { subject: `【週次レポート】幹事ワリカン ${a}、いもむし ${b}`, text };
}

export type WeeklyResult = 'sent' | 'already' | 'not_due' | 'disabled' | 'failed';
/** 送る時間で、今週分をまだ送っていなければ送る。何度呼ばれても1週1通 */
export async function sendWeekly(env: Env, now = Math.floor(Date.now() / 1000), habitat = habitatReport): Promise<WeeklyResult> {
  const to = (env.ALERT_EMAIL ?? '').trim();
  if (!mailEnabled(env) || env.MAIL_PROVIDER === 'console' || !/@/.test(to)) return 'disabled';
  const slot = lastSlot(now);
  if (now - slot >= LATE) return 'not_due';
  // 失敗の直後は送り直さない(外から何度も呼ばれても、送信サービスへ連続で送らない)
  const fail = await env.DB.prepare("SELECT MAX(at) AS at FROM logs WHERE type = 'weekly_fail'").bind().first<{ at: number | null }>();
  if ((fail?.at ?? 0) > now - 10 * 60) return 'failed';
  // 先に「今週分」の印を1文で付ける(同時に呼ばれても、印を付けられた1回だけが送る)
  const mark = await env.DB.prepare("INSERT INTO logs (at, type) SELECT ?1, 'weekly_report' WHERE NOT EXISTS (SELECT 1 FROM logs WHERE type = 'weekly_report' AND at >= ?2)").bind(now, slot).run();
  if (mark.meta?.changes !== 1) return 'already';
  let ok = false;
  try {
    const m = await weeklyMail(env, now, habitat);
    ok = await sendMail(env, to, m.subject, m.text);
  } finally {
    if (!ok) await env.DB.batch([
      env.DB.prepare("DELETE FROM logs WHERE type = 'weekly_report' AND at >= ?").bind(slot),
      env.DB.prepare("INSERT INTO logs (at, type) VALUES (?, 'weekly_fail')").bind(now),
    ]);
  }
  return ok ? 'sent' : 'failed';
}
