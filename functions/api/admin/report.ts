import type { Handler } from '../../_lib/types';
import { requireAdmin } from '../../_lib/admin';
import { json } from '../../_lib/http';
import { weeklyReport } from '../../_lib/report';

/** 管理画面「概要」の「直近7日のまとめ」(週次メールの「幹事ワリカン」の欄と同じ内容) */
export const onRequestGet: Handler = async (c) => {
  const a = await requireAdmin(c);
  if (a instanceof Response) return a;
  const r = await weeklyReport(c.env);
  return json({ text: r.text, key: r.key, hints: r.hints, lists: r.lists, range: r.range });
};
