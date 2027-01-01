import type { Env } from './types';
import { keyDaysLeft, mailEnabled, sendMail } from './mail';
import { FAILED, habitatReport, retry } from './habitat';
import type { Wait } from './habitat';
import { weeklyReport } from './report';
import { LINE, clip } from './text';
import { videoReport } from './video';

// 週次の分析メール。毎週金曜 9:00(日本時間 = 金曜 0:00 UTC)に1通だけ送る。
// 起動するのは workers/weekly-mail(Cloudflare の定期実行)。GitHub の Healthcheck が予備として後から呼ぶ。
const HOUR = 3600, DAY = 86400, WEEK = 7 * DAY;
/** 9時に送れなかったとき、あとから送り直してよい時間 */
const LATE = 24 * HOUR;
/** 欠けたデータがあるとき、ここまでは送らずに次の定期実行(10分おき)でやり直す。過ぎたら取れた分だけ送る */
const PARTIAL = 50 * 60;
/** アフィリ動画の欄だけが欠けたときは早めに切り上げる(送信自体が失敗したときの、やり直しの回を残すため) */
const PARTIAL_VIDEO = 20 * 60;

/** 直近の「金曜 0:00 UTC」。1970-01-01 は木曜なので、最初の金曜は 86400 秒 */
export const lastSlot = (now: number) => Math.floor((now - DAY) / WEEK) * WEEK + DAY;

type Habitat = (env: Env, now: number, store?: undefined, wait?: Wait) => ReturnType<typeof habitatReport>;
type VideoFn = typeof videoReport;

/** 1通分の件名と本文。errors が空なら全部そろっている。hold は、欠けたまま送らずに待つ秒数 */
export async function weeklyMail(env: Env, now: number, habitat: Habitat = habitatReport, wait?: Wait, video: VideoFn = videoReport): Promise<{ subject: string; text: string; errors: string[]; hold: number }> {
  const errors: string[] = [];
  const miss = (what: string) => (e: unknown) => { errors.push(`${what}: ${String(e)}`); return null; };
  const [w, h, v] = await Promise.all([
    retry(() => weeklyReport(env, now), wait).catch(miss('幹事ワリカンDB')),
    habitat(env, now, undefined, wait).catch(miss('いもむし')),
    video(now, wait).catch(miss('アフィリ動画')),
  ]);
  if (h) errors.push(...h.errors);
  const hold = !errors.length ? 0 : !v && errors.length === 1 ? PARTIAL_VIDEO : PARTIAL;
  const md = (sec: number) => { const d = new Date((sec + 9 * HOUR) * 1000); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`; };
  const left = keyDaysLeft(env, now * 1000);
  const text = [
    '週次レポート', `${md(now - WEEK)}〜${md(now)}`,
    // 期限が切れるとメール自体が止まるので、近いときだけここで知らせる(単独の警告メールは送らない)
    ...(left !== null && left <= 30 ? [`送信用の鍵の期限:あと${left}日`] : []),
    LINE, '【幹事ワリカン】', w?.text ?? FAILED,
    LINE, '【いもむし】', h?.text ?? FAILED,
    LINE, '【アフィリ動画】', v ? videoLines(v.text) : FAILED,
  ].join('\n');
  return { subject: '週次レポート', text, errors, hold };
}

/** アフィリ動画の欄は別の仕組みが作る文章。1文ずつ改行し、確認先の案内は落として、長い行は省略する */
const videoLines = (text: string) => text.split(/\n|(?<=。)/)
  .map((l) => l.trim().replace(/。$/, ''))
  .filter((l) => l && !/収益は|systeme|次の通り/i.test(l))
  .map((l) => clip(l)).join('\n');

export type WeeklyResult = 'sent' | 'already' | 'not_due' | 'disabled' | 'failed';
/**
 * 送る時間で、今週分をまだ送っていなければ送る。何度呼ばれても1週1通。
 * 印は、データがそろって送る直前に付ける(先に付けると、DBが止まったとき印だけ残り、やり直せなくなる)。
 */
export async function sendWeekly(env: Env, now = Math.floor(Date.now() / 1000), habitat: Habitat = habitatReport, wait?: Wait, video: VideoFn = videoReport): Promise<WeeklyResult> {
  // DBが止まっている場合も含め、理由は必ず残す(DBに書けないときも、実行ログには出る)
  const failed = async (why: string): Promise<WeeklyResult> => {
    console.error('weekly', why);
    await retry(() => env.DB.prepare("INSERT INTO logs (at, type, meta) VALUES (?, 'weekly_fail', ?)").bind(now, why.slice(0, 500)).run(), wait).catch(() => null);
    return 'failed';
  };
  try {
    return await run(env, now, failed, habitat, wait, video);
  } catch (e) {
    return failed(`幹事ワリカンDB: ${String(e)}`);
  }
}

async function run(env: Env, now: number, failed: (why: string) => Promise<WeeklyResult>, habitat: Habitat, wait: Wait | undefined, video: VideoFn): Promise<WeeklyResult> {
  const to = (env.ALERT_EMAIL ?? '').trim();
  if (!mailEnabled(env) || env.MAIL_PROVIDER === 'console' || !/@/.test(to)) return 'disabled';
  const slot = lastSlot(now);
  if (now - slot >= LATE) return 'not_due';
  const last = async (type: string) =>
    (await retry(() => env.DB.prepare('SELECT MAX(at) AS at FROM logs WHERE type = ?').bind(type).first<{ at: number | null }>(), wait))?.at ?? 0;
  if ((await last('weekly_report')) >= slot) return 'already';
  // 失敗の直後は繰り返さない(外から何度も呼ばれても、送信サービスやストアへ連続でつながない)
  if ((await last('weekly_fail')) > now - 5 * 60) return 'failed';
  const m = await weeklyMail(env, now, habitat, wait, video);
  if (now - slot < m.hold) return failed(m.errors.join(' / '));
  // 「今週分」の印を1文で付ける(同時に呼ばれても、印を付けられた1回だけが送る)
  // 印には自分の番号を入れ、取り消すときは自分の印だけを消す(同時に動いた別の回の印を消すと、二重に届くため)
  const id = crypto.randomUUID();
  const unmark = () => retry(() => env.DB.prepare("DELETE FROM logs WHERE type = 'weekly_report' AND at >= ? AND meta LIKE ?").bind(slot, `${id}%`).run(), wait);
  let marked = false;
  try {
    const r = await env.DB.prepare("INSERT INTO logs (at, type, meta) SELECT ?1, 'weekly_report', ?3 WHERE NOT EXISTS (SELECT 1 FROM logs WHERE type = 'weekly_report' AND at >= ?2)")
      .bind(now, slot, [id, ...m.errors].join(' / ').slice(0, 500)).run();
    marked = r.meta?.changes === 1;
  } catch (e) {
    // 書けたのに応答だけ届かなかった場合がある。印だけ残ると送り漏れるので消してから、次の回でやり直す
    await unmark();
    throw e;
  }
  if (!marked) return 'already';
  if (await sendMail(env, to, m.subject, m.text)) return 'sent';
  await unmark();
  return failed('送信サービスへの送信に失敗');
}
