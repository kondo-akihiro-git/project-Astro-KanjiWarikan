import type { Handler } from '../_lib/types';
import { clientIp, fail, json, noteAttempt, tooMany } from '../_lib/http';
import { sendWeekly } from '../_lib/weekly';

/**
 * 週次メールの起動口(workers/weekly-mail が金曜9時に呼ぶ。Healthcheck は予備)。
 * だれが呼んでも、送るのは金曜9時から24時間以内に1通だけで、宛先は管理者のみ。返すのは結果の種類だけ。
 */
export const onRequestPost: Handler = async (c) => {
  const ip = clientIp(c.request);
  if (await tooMany(c.env, 'weekly', ip, 30, 3600)) return fail(429, 'too_many');
  await noteAttempt(c.env, 'weekly', ip);
  const result = await sendWeekly(c.env);
  return result === 'failed' ? fail(502, 'mail_failed') : json({ ok: true, result });
};
