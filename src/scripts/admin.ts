import { $, ERR, api, fmtDate, h, ready } from './common';
import { excluded, setExcluded } from './measure';
import { renderAnalysis, type Ev } from './analysis';
import { isCur, money } from '../features/calculator/currency';
// 通貨ごとの合計を「¥1,000 / $20」の形で表示(通貨は混ぜない)
const sums = (l: Array<{ currency: string; profit: number }> | undefined) =>
  l && l.length ? l.map((x) => money(isCur(x.currency) ? x.currency : 'JPY', x.profit)).join(' / ') : money('JPY', 0);

const TYPES: Record<string, string> = {
  register: '新規登録', login: 'ログイン', login_fail: 'ログイン失敗', logout: 'ログアウト', pw_change: 'パスワード変更', pw_reset_req: '再設定の申込',
  pw_reset: '再設定の完了', event_save: '保存', event_delete: '保存の削除', settings_save: '設定保存', account_delete: 'アカウント削除',
  calc: '計算実行', click: '広告/リンククリック', mail_sent: 'メール送信', mail_fail: 'メール失敗', mail_alert: '要対応のお知らせ', weekly_report: '週次レポート', weekly_fail: '週次レポートの失敗', view: 'ページ閲覧', mail: 'メール(テスト)',
};
const label = (t: string) => TYPES[t] ?? t;
/** ページ送り(前へ・次へ)。一覧APIは ?page= で取得する */
function pager(el: HTMLElement, page: number, pages: number, hasMore: boolean, go: (p: number) => void) {
  el.textContent = '';
  if (page === 1 && !hasMore) return;
  const b = (t: string, p: number, on: boolean) => {
    const x = h('button', 'chip', t) as HTMLButtonElement;
    x.type = 'button';
    x.disabled = !on;
    x.addEventListener('click', () => go(p));
    return x;
  };
  el.append(b('← 前へ', page - 1, page > 1), h('span', 'note nw', `${page} / ${pages}ページ`), b('次へ →', page + 1, hasMore));
}

function table(el: HTMLElement, head: string[], rows: Array<Array<string | HTMLElement>>) {
  el.textContent = '';
  const thead = h('thead', '', h('tr', '', ...head.map((t) => h('th', '', t))));
  const tbody = h('tbody', '');
  for (const r of rows) tbody.append(h('tr', '', ...r.map((c) => h('td', '', c))));
  el.append(thead, tbody);
}
const stat = (l: string, v: string) => h('div', 'stat', h('span', '', l), h('b', '', v));
const bar = (pct: number, color: string) => {
  const b = h('div', 'bar-i');
  b.style.width = `${Math.max(2, Math.min(100, pct))}%`;
  b.style.background = color;
  return h('div', 'bar-o', b);
};

interface Overview {
  users: { n: number; active: number }; events: { n: number; profit: number }; days: number; calcUsers30: number; calcAll: number;
  daily: Array<{ d: string; type: string; n: number }>; clicks: Array<{ label: string; n: number }>;
  profits?: Array<{ currency: string; profit: number }>;
}
async function loadOverview() {
  const r = await api<Overview>('GET', '/api/admin/overview');
  if (!r.ok) return;
  const o = r.body;
  const by = (t: string) => o.daily.filter((x) => x.type === t).reduce((a, x) => a + x.n, 0);
  const s = $('ov-stats');
  s.textContent = '';
  s.append(
    stat('登録者数(累計)', `${o.users.n}人`), stat(`ログイン利用者(${o.days}日)`, `${o.users.active}人`),
    stat(`計算実行(${o.days}日)`, `${by('calc')}回`), stat('計算実行(累計)', `${o.calcAll}回`),
    stat(`計算した端末数(${o.days}日)`, `${o.calcUsers30}台`), stat('保存された飲み会(累計)', `${o.events.n}件`),
    stat('利益合計(集金済み)', sums(o.profits)), stat(`クリック(${o.days}日)`, `${by('click')}回`),
  );
  const days = [...new Set(o.daily.map((x) => x.d))].sort().slice(-14);
  const val = (d: string, t: string) => o.daily.find((x) => x.d === d && x.type === t)?.n ?? 0;
  const mx = Math.max(1, ...days.map((d) => val(d, 'calc')));
  const el = $('ov-daily');
  el.textContent = '';
  if (!days.length) el.append(h('p', 'note', 'まだデータがありません。'));
  for (const d of days)
    el.append(h('div', 'an-row', h('span', 'an-l', d.slice(5)), bar((val(d, 'calc') / mx) * 100, 'var(--c-guest)'),
      h('span', 'an-v', `計算${val(d, 'calc')}・登録${val(d, 'register')}・ログイン${val(d, 'login')}・クリック${val(d, 'click')}`)));
  const cl = $('ov-clicks');
  cl.textContent = '';
  if (!o.clicks.length) cl.append(h('p', 'note', 'クリックはまだありません。'));
  const cm = Math.max(1, ...o.clicks.map((c) => c.n));
  for (const c of o.clicks) cl.append(h('div', 'an-row', h('span', 'an-l', c.label), bar((c.n / cm) * 100, 'var(--c-profit)'), h('span', 'an-v', `${c.n}回`)));
}

interface UserRow { id: string; email: string; createdAt: number; lastLogin: number | null; loginCount: number; events: number; profits?: Array<{ currency: string; profit: number }> }
async function loadUsers(page = 1) {
  const r = await api<{ users: UserRow[]; page: number; pages: number; hasMore: boolean }>('GET', `/api/admin/users?page=${page}`);
  if (!r.ok) return;
  table($('users-table'), ['メール', '登録日', '最終ログイン', 'ログイン回数', '保存数', '利益合計(集金済み)', ''],
    r.body.users.map((u) => {
      const b = h('button', 'linkbtn', '詳細') as HTMLButtonElement;
      b.type = 'button';
      b.addEventListener('click', () => void showUser(u.id));
      return [u.email, fmtDate(u.createdAt), fmtDate(u.lastLogin), String(u.loginCount), String(u.events), sums(u.profits), b];
    }));
  pager($('users-pager'), r.body.page, r.body.pages, r.body.hasMore, (p) => void loadUsers(p));
}
async function showUser(id: string) {
  const r = await api<{ user: UserRow; events: Ev[]; logs: Array<{ at: number; type: string; path: string | null; meta: string | null }> }>('GET', `/api/admin/users/${id}`);
  if (!r.ok) return;
  $('user-detail').hidden = false;
  $('ud-title').textContent = `利用者: ${r.body.user.email}`;
  void renderAnalysis(r.body.events, { stats: $('ud-stats'), month: $('ud-month'), rate: $('ud-rate'), price: $('ud-price'), cur: document.getElementById('ud-cur') });
  const lg = $('ud-logs');
  lg.textContent = '';
  for (const l of r.body.logs) lg.append(h('div', 'an-row', h('span', 'an-l', fmtDate(l.at)), h('span', '', label(l.type)), h('span', 'an-v', l.meta ?? l.path ?? '')));
  $('user-detail').scrollIntoView({ behavior: 'smooth' });
}

async function loadLogs(page = 1) {
  const t = $<HTMLSelectElement>('log-type').value;
  const r = await api<{ page: number; pages: number; hasMore: boolean; logs: Array<{ at: number; type: string; email: string | null; anon: string | null; path: string | null; lang: string | null; meta: string | null }> }>('GET', `/api/admin/logs?page=${page}${t ? `&type=${encodeURIComponent(t)}` : ''}`);
  if (!r.ok) return;
  table($('logs-table'), ['日時', '種類', '利用者/端末', 'ページ', '詳細'],
    r.body.logs.map((l) => [fmtDate(l.at), label(l.type), l.email ?? (l.anon ? `端末 ${l.anon}` : '—'), l.path ?? '', l.type === 'mail' ? '(テスト送信)' : (l.meta ?? '')]));
  pager($('logs-pager'), r.body.page, r.body.pages, r.body.hasMore, (p) => void loadLogs(p));
}
const sel = $<HTMLSelectElement>('log-type');
for (const [k, v] of Object.entries(TYPES)) if (k !== 'mail') sel.append(new Option(v, k));
sel.addEventListener('change', () => void loadLogs());

// ---- アクセス(APIのステータス・国・エラー) ----
interface Acc {
  cls: Array<{ span: string; cls: number; n: number }>; countries: Array<{ country: string; n: number }>;
  paths: Array<{ method: string; path: string; n: number; bad: number; ms: number }>;
  errors: Array<{ at: number; method: string; path: string; status: number; country: string | null; err: string | null }>;
  recent: Array<{ at: number; method: string; path: string; status: number; ms: number; country: string | null }>;
  page: number; pages: number; hasMore: boolean; pathsPage: number; pathsPages: number; pathsMore: boolean;
}
async function loadAccess(page = 1, ppage = 1) {
  const r = await api<Acc>('GET', `/api/admin/requests?page=${page}&ppage=${ppage}`);
  if (!r.ok) return;
  const a = r.body;
  const n = (span: string | null, test: (c: number) => boolean) => a.cls.filter((x) => (span ? x.span === span : true) && test(x.cls)).reduce((s, x) => s + x.n, 0);
  const all24 = n('24h', () => true), ok24 = n('24h', (c) => c < 4), e24 = n('24h', (c) => c >= 5), u24 = n('24h', (c) => c === 4);
  const s = $('ac-stats');
  s.textContent = '';
  s.style.setProperty('--cols', '3');
  s.append(
    stat('通信(24時間)', `${all24}回`), stat('正常(200番台など)', all24 ? `${Math.round((ok24 / all24) * 100)}%` : '…'),
    stat('400番台(入力ミス等)', `${u24}回`), stat('500番台(不具合)', `${e24}回`),
    stat('通信(7日)', `${n(null, () => true)}回`), stat('500番台(7日)', `${n(null, (c) => c >= 5)}回`),
  );
  const er = $('ac-errors');
  er.textContent = '';
  if (!a.errors.length) er.append(h('p', 'note ok', 'エラーはありません。'));
  else table(er.appendChild(h('table', 'tbl')) as HTMLElement, ['日時', 'API', '状態', '国', '内容'],
    a.errors.map((x) => [fmtDate(x.at), `${x.method} ${x.path}`, String(x.status), x.country ?? '不明', x.err ?? '']));
  const co = $('ac-countries');
  co.textContent = '';
  const cm = Math.max(1, ...a.countries.map((x) => x.n));
  if (!a.countries.length) co.append(h('p', 'note', 'まだデータがありません。'));
  for (const x of a.countries) co.append(h('div', 'an-row', h('span', 'an-l', x.country), bar((x.n / cm) * 100, 'var(--c-guest)'), h('span', 'an-v', `${x.n}回`)));
  table($('ac-paths'), ['API', '回数', 'うち失敗', '平均(ミリ秒)'], a.paths.map((x) => [`${x.method} ${x.path}`, String(x.n), String(x.bad), String(x.ms)]));
  table($('ac-recent'), ['日時', 'API', '状態', '時間', '国'], a.recent.map((x) => [fmtDate(x.at), `${x.method} ${x.path}`, String(x.status), `${x.ms}ms`, x.country ?? '不明']));
  pager($('ac-ppager'), a.pathsPage, a.pathsPages, a.pathsMore, (p) => void loadAccess(a.page, p));
  pager($('ac-pager'), a.page, a.pages, a.hasMore, (p) => void loadAccess(p, a.pathsPage));
}

// ---- 直近7日のまとめ(まず見る数字は黄色で強調) ----
interface Rep { key: Array<{ label: string; value: string; diff: string }>; hints: string[]; lists: Array<{ label: string; items: Array<{ k: string; n: number }> }>; range: string }
async function loadReport() {
  const r = await api<Rep>('GET', '/api/admin/report');
  if (!r.ok) {
    $('rp-key').textContent = '読み込めませんでした';
    return;
  }
  const o = r.body;
  $('rp-h2').textContent = `直近7日のまとめ(${o.range.replace(/\d{4}-(\d\d)-(\d\d)/g, '$1/$2')})`;
  const k = $('rp-key');
  k.textContent = '';
  for (const x of o.key) k.append(h('div', 'stat', h('span', '', x.label), h('b', '', x.value + (x.diff ? ` (${x.diff})` : ''))));
  const hi = $('rp-hints');
  hi.textContent = '';
  hi.append(h('p', 'rp-h', h('b', '', 'まず確認すること')));
  o.hints.forEach((t, i) => hi.append(h('p', 'rp-h', i === 0 ? h('span', 'mk', `・${t}`) : `・${t}`)));
  const ls = $('rp-lists');
  ls.textContent = '';
  for (const l of o.lists) {
    const box = h('div', 'rp-list', h('h3', '', l.label));
    const an = h('div', 'an');
    const mx = Math.max(1, ...l.items.map((x) => x.n));
    if (!l.items.length) an.append(h('p', 'note', 'まだありません'));
    for (const x of l.items) an.append(h('div', 'an-row full', h('span', 'an-l', x.k), bar((x.n / mx) * 100, 'var(--c-guest)'), h('span', 'an-v', `${x.n}`)));
    box.append(an);
    ls.append(box);
  }
}
// ---- メールの設定状態とテスト送信 ----
async function loadMail() {
  const r = await api<{ enabled: boolean; provider: string; hasKey: boolean; from: string; daysLeft: number | null; expires: string | null; lastOk: number | null; alert: string | null }>('GET', '/api/admin/mail-test');
  if (!r.ok) return;
  const m = r.body;
  const st = $('mail-st');
  st.hidden = m.enabled && m.provider === 'console';
  st.textContent = m.enabled
    ? `送信元: ${m.from}`
    : 'メールを送る設定が終わっていないため、送れません。手順は docs/private/OPERATIONS.md の「メール」を見てください。';
  if (m.enabled && m.provider !== 'console') {
    st.textContent += `・送信用の鍵の期限: ${m.expires ?? '未記録'}${m.daysLeft !== null ? `(残り${m.daysLeft}日)` : ''}・最後に送れた日時: ${fmtDate(m.lastOk)}`;
  }
  const al = $('mail-alert');
  al.hidden = !m.alert;
  al.textContent = m.alert ? `⚠ ${m.alert}。手順は docs/private/OPERATIONS.md の「メールのAPIキー」を見てください。` : '';
  $('mail-test').hidden = !m.enabled;
}
$('mail-test').addEventListener('click', async () => {
  const b = $<HTMLButtonElement>('mail-test');
  b.disabled = true;
  const r = await api('POST', '/api/admin/mail-test', {});
  b.disabled = false;
  $('mail-msg').textContent = r.ok ? '送信しました。受信箱(届かなければ迷惑メール)を確認してください。'
    : r.status === 429 ? '回数が多すぎます。1時間ほど待ってください。' : '送信できませんでした。「操作の記録」タブの「メール失敗」で理由を確認してください。';
});

// ---- タブ ----
document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) =>
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    for (const t of ['overview', 'users', 'logs', 'access', 'screens']) $(`tab-${t}`).hidden = t !== b.dataset.tab;
    // 画面一覧の見本は、タブを開いたときに読み込む
    if (b.dataset.tab === 'screens') document.querySelectorAll<HTMLIFrameElement>('#tab-screens iframe[data-src]').forEach((f) => { f.src = f.dataset.src!; f.removeAttribute('data-src'); });
    if (b.dataset.tab === 'users') void loadUsers();
    if (b.dataset.tab === 'logs') void loadLogs();
    if (b.dataset.tab === 'access') void loadAccess();
    if (b.dataset.tab === 'overview') void loadOverview();
  }),
);

async function start() {
  const res = await api<{ email: string | null; admin?: boolean }>('GET', '/api/me');
  const me = { ...res, ok: res.ok && !!res.body.email };
  const ok = me.ok && !!me.body.admin;
  $('ad-main').hidden = !ok;
  $('ad-login').hidden = ok;
  if (me.ok && !me.body.admin) $('ad-err').textContent = 'このアカウントには管理者権限がありません。';
  if (ok) {
    $('ad-who').textContent = me.body.email;
    // 管理者の端末は、何もしなくても利用状況の集計から外す
    if (!excluded()) setExcluded(true);
    await Promise.all([loadOverview(), loadMail(), loadReport()]).catch(() => undefined);
  }
}
$('ad-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = await api('POST', '/api/auth/login', { email: $<HTMLInputElement>('ad-email').value, password: $<HTMLInputElement>('ad-pw').value });
  if (r.ok) {
    $<HTMLInputElement>('ad-pw').value = '';
    await start();
  } else $('ad-err').textContent = ERR[String(r.body.error)] ?? 'エラーが発生しました';
});
$('ad-logout').addEventListener('click', async () => {
  await api('POST', '/api/auth/logout', {});
  await start();
});
void start().finally(ready);
