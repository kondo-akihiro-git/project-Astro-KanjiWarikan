import type { Handler } from '../../_lib/types';
import { requireAdmin } from '../../_lib/admin';
import { fail, json, noteAttempt, sameOrigin, tooMany } from '../../_lib/http';
import { mailEnabled, mailFrom, mailHealth, sendMail, testMail } from '../../_lib/mail';

/** メールの設定状態(送信元は一部を伏せる) */
export const onRequestGet: Handler = async (c) => {
  const a = await requireAdmin(c);
  if (a instanceof Response) return a;
  const f = mailFrom(c.env);
  const h = await mailHealth(c.env);
  return json({ ...h, enabled: mailEnabled(c.env), provider: c.env.MAIL_PROVIDER === 'console' ? 'console' : 'brevo', hasKey: !!c.env.BREVO_API_KEY, from: f.replace(/^(.{2}).*(@.*)$/, '$1***$2') });
};

/** 管理者自身にテストメールを送る(1時間に5回まで) */
export const onRequestPost: Handler = async (c) => {
  if (!sameOrigin(c.request)) return fail(403, 'forbidden');
  const a = await requireAdmin(c);
  if (a instanceof Response) return a;
  if (!mailEnabled(c.env)) return fail(503, 'mail_disabled');
  if (await tooMany(c.env, 'mailtest', a.id, 5, 3600)) return fail(429, 'too_many');
  await noteAttempt(c.env, 'mailtest', a.id);
  const ok = await sendMail(c.env, a.email, testMail(new URL(c.request.url).origin).subject, testMail(new URL(c.request.url).origin).text);
  return ok ? json({ ok: true }) : fail(502, 'mail_failed');
};
