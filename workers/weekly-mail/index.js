// 金曜9時(日本時間)に、サイト側の送信処理を呼ぶだけ。本文作成・宛先・二重送信の防止はサイト側(functions/_lib/weekly.ts)
export default {
  async scheduled(_event, env) {
    const r = await fetch(env.TARGET, { method: 'POST' });
    const t = (await r.text()).slice(0, 200);
    console.log(r.status, t);
    if (!r.ok) throw new Error(`weekly mail ${r.status}`);
  },
};
