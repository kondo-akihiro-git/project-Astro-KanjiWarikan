import { retry } from './habitat';
import type { Wait } from './habitat';

// 週次メールの「アフィリ動画」の欄。別のシステムが毎日書き出す公開JSONを読むだけ(鍵は不要)
export const VIDEO_URL = 'https://kondo-akihiro-git.github.io/youtube-affiliate-info/weekly.json';
const TEXT_MAX = 2000, SUBJECT_MAX = 40, BODY_MAX = 50_000;
/** これより古ければ、書き出しが止まっているとみなす */
const STALE = 48 * 3600;

export interface Video { subject: string; text: string }

/** 絵文字などを途中で切らないよう、文字単位で切る */
const cut = (s: string, max: number, end: string) => { const a = Array.from(s); return a.length > max ? a.slice(0, max).join('') + end : s; };
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g;

/** 外から来る文字列なので、型と長さを確かめ、制御文字を除いてから使う。形が違えば例外(「取得できませんでした」にする) */
export function parseVideo(body: string, now: number): Video {
  if (body.length > BODY_MAX) throw new Error('video too large');
  const j = JSON.parse(body) as { generated_at?: unknown; subject?: unknown; text?: unknown } | null;
  if (!j || typeof j.generated_at !== 'string' || typeof j.subject !== 'string' || typeof j.text !== 'string') throw new Error('video format');
  // 時差の書かれていない日時は、どこの時刻か決められないので受け取らない
  const at = /(Z|[+-]\d\d:?\d\d)$/.test(j.generated_at) ? Date.parse(j.generated_at) / 1000 : NaN;
  const subject = cut(j.subject.replace(/\s+/g, ' ').replace(CONTROL, '').trim(), SUBJECT_MAX, '…');
  const text = cut(j.text.replace(/\r\n?/g, '\n').replace(CONTROL, '').trim(), TEXT_MAX, '\n(長いため、以下は省略しました)');
  if (!Number.isFinite(at) || !subject || !text) throw new Error('video format');
  const d = new Date((at + 9 * 3600) * 1000); // 日本時間の日付
  const stale = now - at > STALE ? `Macからの更新が止まっています(最終 ${d.getUTCMonth() + 1}月${d.getUTCDate()}日)。\n` : '';
  return { subject, text: stale + text };
}

export function videoReport(now: number, wait?: Wait): Promise<Video> {
  return retry(async () => {
    const r = await fetch(VIDEO_URL, { signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error(`video ${r.status}`);
    return parseVideo(await r.text(), now);
  }, wait);
}
