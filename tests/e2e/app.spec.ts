import { expect, test } from '@playwright/test';

const top = (page: import('@playwright/test').Page, id: string) =>
  page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top + window.scrollY, id);

test('例: 一般3,700円・集金33,300円・基本料金表示', async ({ page }) => {
  await page.goto('/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '30000');
  await page.click('#mode [data-v="total"]');
  await page.fill('#profit', '3000');
  await page.click('#disc [data-v="100"]');
  await page.click('#go');
  await expect(page.locator('#r-guest')).toHaveText('¥3,700');
  await expect(page.locator('#r-col')).toHaveText('¥33,300');
  await expect(page.locator('#r-base')).toHaveText('¥3,000');
  await expect(page.locator('#r-ap')).toHaveText('¥3,300');
  await expect(page.locator('#r-apt')).toContainText('¥3,000');
});

test('割引: 自由入力と選択肢の連動・再押下で解除', async ({ page }) => {
  await page.goto('/');
  await page.click('#disc [data-v="50"]');
  await expect(page.locator('#dpct')).toHaveValue('50');
  await page.click('#disc [data-v="50"]');
  await expect(page.locator('#dpct')).toHaveValue('');
  await page.fill('#dpct', '70');
  await expect(page.locator('#disc [data-v="70"]')).toHaveAttribute('aria-pressed', 'true');
  await page.fill('#dpct', '33');
  await expect(page.locator('#disc [aria-pressed="true"]')).toHaveCount(0);
  await page.fill('#dpct', '');
  await page.click('#disc [data-v="0"]');
  await expect(page.locator('#disc [data-v="0"]')).toHaveAttribute('aria-pressed', 'true');
});

test('初期状態は割引なし', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#disc [data-v="0"]')).toHaveAttribute('aria-pressed', 'true');
});

test('選択肢と入力欄の高さ・上下位置が完全に揃う', async ({ page }) => {
  await page.goto('/');
  for (const sel of ['#pchips', '#disc']) {
    const boxes = await page.locator(`${sel} > .chip, ${sel} .ctl`).evaluateAll((els) =>
      els.map((e) => { const r = e.getBoundingClientRect(); return [r.top, r.height]; }));
    expect(new Set(boxes.map((b) => String(b[1]))).size).toBe(1); // 高さが全部同じ
    expect(new Set(boxes.map((b) => String(b[0]))).size).toBe(sel === '#disc' ? 2 : 1); // 割引は2行
  }
});

test('目標利益が割引より上', async ({ page }) => {
  await page.goto('/');
  expect(await top(page, 'g-profit')).toBeLessThan(await top(page, 'g-disc'));
});

test('人数変更とエラー表示でレイアウト不動', async ({ page }) => {
  await page.goto('/');
  const before = await top(page, 'go');
  await page.click('[data-step="org"][data-d="1"]');
  await expect(page.locator('#org')).toHaveValue('2');
  for (let i = 0; i < 8; i++) await page.click('[data-step="people"][data-d="-1"]');
  await page.fill('#expense', '10000');
  await page.click('#go');
  await expect(page.locator('#err')).not.toHaveText('');
  expect(await top(page, 'go')).toBe(before);
  expect(await top(page, 'res')).toBeGreaterThan(before);
});

test('丸め単位を変更できる', async ({ page }) => {
  await page.goto('/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '10000');
  await page.selectOption('#unit', '1000');
  await page.click('#go');
  await expect(page.locator('#r-guest')).toHaveText('¥1,000');
  await page.selectOption('#unit', '1');
  await page.click('#go');
  await expect(page.locator('#r-guest')).toHaveText('¥1,000');
});

test('スピナーはボタン中央に重なる', async ({ page }) => {
  await page.goto('/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '10000');
  await page.click('#go');
  const [b, s] = await Promise.all([page.locator('#go').boundingBox(), page.locator('#go .spin').boundingBox()]);
  expect(Math.abs(b!.x + b!.width / 2 - (s!.x + s!.width / 2))).toBeLessThan(2);
  expect(Math.abs(b!.y + b!.height / 2 - (s!.y + s!.height / 2))).toBeLessThan(2);
});

test('履歴: 複数件保存・一覧から復元・全削除', async ({ page }) => {
  await page.goto('/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '30000');
  await page.click('#go');
  await expect(page.locator('#r-guest')).not.toHaveText('…');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '12000');
  await page.click('#go');
  await expect(page.locator('#hist-n')).toHaveText(' (2)');
  await page.reload();
  await page.click('#hist-open');
  await expect(page.locator('.hist-item')).toHaveCount(2);
  await page.locator('.hist-item').nth(1).click();
  await expect(page.locator('#expense')).toHaveValue('30,000');
  await page.click('#hist-open');
  await page.click('#hist-clear');
  await expect(page.locator('.hist-item')).toHaveCount(0);
});

test('破損したlocalStorageでも動く', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kanji-warikan:history:v2', '{bad'));
  await page.goto('/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '12000');
  await page.click('#go');
  await expect(page.locator('#r-guest')).not.toHaveText('…');
});

test('多言語: en/ko/zh が表示され、検索の対象からは外れている', async ({ page }) => {
  for (const [p, lang, text] of [['/en/', 'en', 'Calculate'], ['/ko/', 'ko', '계산하기'], ['/zh/', 'zh-Hans', '计算']] as const) {
    await page.goto(p);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('#gotxt')).toHaveText(text);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(0);
  }
  await page.goto('/en/');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '300');
  await page.click('#mode [data-v="total"]');
  await page.fill('#profit', '30');
  await page.click('#disc [data-v="100"]');
  await page.click('#go');
  await expect(page.locator('#r-guest')).toHaveText('$37');
});

test('使い方・計算方法ページと静的ページ', async ({ page, request }) => {
  await page.goto('/guide/');
  await expect(page.locator('[data-gstep]')).toHaveCount(6);
  await expect(page.locator('#r-guest')).toHaveText('¥3,700');
  await page.goto('/guide/calculation/');
  await expect(page.locator('.ex-res .stat')).toHaveCount(3);
  await expect(page.locator('.ex-res')).toContainText('¥3,700');
  for (const p of ['/en/guide/', '/ko/guide/calculation/', '/zh/guide/', '/guide/tips/', '/privacy/', '/terms/', '/about/', '/contact/', '/sitemap.xml', '/robots.txt', '/ads.txt'])
    expect((await request.get(p)).status(), p).toBe(200);
  expect((await request.get('/nope/')).status()).toBe(404);
  await page.goto('/');
  await expect(page).toHaveTitle(/割り勘/);
  await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
});

test('モバイル: トップが縦スクロールなしで見える(目安)', async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 1000) > 500, 'モバイルのみ');
  await page.goto('/');
  const bottom = await page.evaluate(() => document.getElementById('res')!.getBoundingClientRect().bottom + window.scrollY);
  expect(bottom).toBeLessThan((viewport?.height ?? 0) + 60);
});

test('総人数・幹事人数を直接入力し、前回の入力を呼び出せる', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#last-open')).toBeDisabled();
  await page.fill('#people', '12');
  await page.fill('#org', '2');
  await page.fill('#expense', '30000');
  await page.click('#go');
  await expect(page.locator('#r-guest')).not.toHaveText('…');
  await page.reload();
  await page.click('#last-open');
  await expect(page.locator('#people')).toHaveValue('12');
  await expect(page.locator('#org')).toHaveValue('2');
  await expect(page.locator('#expense')).toHaveValue('30,000');
});

test('パスワードの表示/非表示', async ({ page }) => {
  await page.goto('/account/');
  const pw = page.locator('#a-pw');
  await expect(pw).toHaveAttribute('type', 'password');
  await page.locator('.pw button').first().click();
  await expect(pw).toHaveAttribute('type', 'text');
});

test('トップの最初にアプリの説明があり、前回の入力・履歴は結果の下', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1.lead')).toBeVisible();
  expect(await top(page, 'hist-open')).toBeGreaterThan(await top(page, 'res'));
  const disc = await page.locator('#disc > .chip').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(new Set(disc).size).toBe(1); // 割引の選択肢は1行
});

test('連絡用の文章をコピーできる', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'desktop', 'クリップボード権限は1プロジェクトのみ');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await expect(page.locator('#copy-msg')).toBeHidden();
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '30000');
  await page.click('#go');
  await expect(page.locator('#copy-msg')).toBeVisible();
  await page.click('#copy-msg');
  await expect(page.locator('#copy-done')).toHaveText('コピーしました');
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('【飲み会代のお知らせ】');
  expect(text).toContain('参加者: 1人 ¥3,000');
});

test('使い方: 手順の吹き出しが対象を囲み、最初は前へなし・最後は完了表示', async ({ page }) => {
  await page.goto('/guide/');
  await expect(page.locator('.bubble .bub-n')).toHaveText('手順1');
  await expect(page.locator('.bubble .prev')).toBeHidden();
  // 手順1は「費用の合計」と「金額のきざみ」の両方を囲む
  const hl = page.locator('[data-gstep="1"]');
  await expect(hl).toHaveClass(/hl/);
  const inside = await page.evaluate(() => {
    const h = document.querySelector('[data-gstep="1"]')!.getBoundingClientRect();
    return ['expense', 'unit'].every((id) => { const r = document.getElementById(id)!.getBoundingClientRect(); return r.left >= h.left && r.right <= h.right && r.top >= h.top && r.bottom <= h.bottom; });
  });
  expect(inside).toBe(true);
  await page.click('.bubble .next');
  await expect(page.locator('.bubble .bub-n')).toHaveText('手順2');
  const inside2 = await page.evaluate(() => {
    const h = document.querySelector('[data-gstep="2"]')!.getBoundingClientRect();
    return ['people', 'org'].every((id) => { const r = document.getElementById(id)!.getBoundingClientRect(); return r.left >= h.left && r.right <= h.right; });
  });
  expect(inside2).toBe(true);
  for (let i = 0; i < 4; i++) await page.click('.bubble .next');
  await expect(page.locator('.bubble .bub-n')).toHaveText('手順6');
  await expect(page.locator('.bubble .next')).toBeHidden();
  await expect(page.locator('.bubble .bub-done')).toContainText('完了');
  await expect(page.locator('.pin')).toHaveCount(0);
  // 囲んだ場所をクリックすると、その手順が出る
  await page.click('[data-gstep="3"]');
  await expect(page.locator('.bubble .bub-n')).toHaveText('手順3');
  await page.click('#expense', { force: true }); // 見本の入力欄の上をクリック(入力はできない)
  await expect(page.locator('.bubble .bub-n')).toHaveText('手順1');
  await expect(page.locator('#expense')).not.toBeFocused();
  await expect(page).toHaveURL(/\/guide\/$/);
});

test('通貨の切替: ウォンにすると、きざみ・利益のボタン・記号が変わり、履歴にも記号が残る', async ({ page }) => {
  await page.goto('/');
  await page.click('#lang-menu summary');
  await page.click('[data-cur="KRW"]');
  await expect(page.locator('#cur-now')).toHaveText('₩');
  await expect(page.locator('#unit option')).toHaveText(['₩100', '₩500', '₩1,000', '₩5,000', '₩10,000']);
  await expect(page.locator('#unit')).toHaveValue('1000');
  await expect(page.locator('#pchips .chip')).toHaveText(['0', '5,000', '10,000', '20,000']);
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '300000');
  await page.click('#go');
  await expect(page.locator('#r-guest')).toHaveText('₩30,000');
  await expect(page.locator('#last-sum')).toContainText('₩300,000');
  // 再読込しても通貨は残る。円に戻すと金額は消え、前回の入力を開くとウォンに戻る
  await page.reload();
  await expect(page.locator('#cur-now')).toHaveText('₩');
  await page.click('#lang-menu summary');
  await page.click('[data-cur="JPY"]');
  await expect(page.locator('#unit')).toHaveValue('100');
  await expect(page.locator('#expense')).toHaveValue('');
  await page.click('#last-open');
  await expect(page.locator('#cur-now')).toHaveText('₩');
  await expect(page.locator('#expense')).toHaveValue('300,000');
});

test('利益の自由入力が反映中のときは色で分かる', async ({ page }) => {
  await page.goto('/');
  await page.fill('#profit', '3000');
  await expect(page.locator('#profit')).toHaveClass(/on/);
  await expect(page.locator('#pchips .chip[aria-pressed="true"]')).toHaveCount(0);
  await page.click('#pchips [data-v="500"]');
  await expect(page.locator('#profit')).not.toHaveClass(/on/);
  await expect(page.locator('#pchips [data-v="500"]')).toHaveAttribute('aria-pressed', 'true');
});

test('解説記事: 一覧から記事を開け、FAQの構造化データとサイトマップに載る', async ({ page, request }) => {
  await page.goto('/column/');
  await page.getByRole('link', { name: '記事を読む' }).first().click();
  await expect(page.locator('h1')).toContainText('傾斜割り勘');
  expect(await page.locator('script[type="application/ld+json"]').first().textContent()).toContain('FAQPage');
  const sm = await (await request.get('/sitemap.xml')).text();
  expect(sm).toContain('/column/keisha-warikan/');
});

test('解説記事・FAQ: 英韓中でも記事と構造化データがあり、サイトマップには日本語だけが載る', async ({ page, request }) => {
  const sm = await (await request.get('/sitemap.xml')).text();
  for (const [p, h1] of [['/en', 'Tiered'], ['/ko', '차등'], ['/zh', '差额']] as const) {
    await page.goto(`${p}/column/keisha-warikan/`);
    await expect(page.locator('h1')).toContainText(h1);
    expect(await page.locator('script[type="application/ld+json"]').first().textContent()).toContain('FAQPage');
    expect(sm).not.toContain(`${p}/column/keisha-warikan/`);
    await page.goto(`${p}/faq/`);
    expect(await page.locator('script[type="application/ld+json"]').first().textContent()).toContain('FAQPage');
  }
  await page.goto('/faq/');
  await expect(page.locator('h1')).toContainText('よくある質問');
  expect(sm).toContain('/faq/');
});

test('追加言語: 20言語の切替・通貨が使え、アラビア語は右から左で使い方も出る', async ({ page, request }) => {
  await page.goto('/th/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'th');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '3000'); await page.fill('#people', '10'); await page.click('#go');
  await expect(page.locator('#r-guest')).toContainText('฿');
  await page.click('#lang-menu summary');
  await expect(page.locator('#lang-menu .lall a')).toHaveCount(20);
  await page.click('#lang-menu details.more:last-of-type summary');
  await page.click('#lang-menu [data-cur="VND"]');
  await expect(page.locator('#cur-now')).toHaveText('₫');
  await page.fill('#people', '10'); // 既定は5人。例の数字は10人で計算
  await page.fill('#expense', '3000000'); await page.fill('#people', '10'); await page.click('#go');
  await expect(page.locator('#r-guest')).toContainText('₫');
  await page.goto('/ar/guide/');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.bubble')).toBeVisible();
  expect((await request.get('/zh-tw/')).status()).toBe(200);
});

test('公開をやめた記事と、追加言語の記事・FAQは、近いページへ転送する', async ({ page, request }) => {
  for (const [from, to] of [['/es/column/', '/es/'], ['/ar/column/keisha-warikan/', '/ar/'], ['/zh-tw/faq/', '/zh-tw/'], ['/es/faq', '/es/'], ['/column/wbgt-event', '/column/'], ['/column/wbgt-event/', '/column/'], ['/column/kaisha-nomikai-1man/', '/column/bonenkai-zeikin/'], ['/ko/column/kyusei-alcohol/', '/ko/column/jun-arukoru/']] as const) {
    const r = await request.get(from, { maxRedirects: 0 });
    expect(r.status(), from).toBe(301);
    expect(new URL(r.headers()['location']!, 'http://localhost:4321').pathname, from).toBe(to);
    expect((await request.get(from)).status(), from).toBe(200);
  }
  await page.goto('/es/guide/');
  await expect(page.locator('.bubble .bub-n')).toContainText('Paso');
  await expect(page.locator('a[href*="/column/"], a[href*="/faq/"]')).toHaveCount(0);
});

test('FAQ: 答えはツールの質問だけに載せ、記事の質問は記事へ案内する', async ({ page, request }) => {
  await page.goto('/faq/');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(ld.mainEntity.length).toBe(9);
  const links = await page.locator('main .sec ul a').evaluateAll((a) => a.map((x) => x.getAttribute('href')!));
  expect(links.length).toBeGreaterThan(20);
  for (const h of links) expect((await request.get(h)).status(), h).toBe(200);
});

test('スマホ: 入力欄はすべて16px以上(iPhoneがフォーカス時に勝手に拡大しない)', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'スマホのみ');
  await page.goto('/');
  const small = await page.$$eval('input:not([type=checkbox]):not([type=hidden]),select,textarea', (els) =>
    els.filter((e) => (e as HTMLElement).offsetParent).map((e) => [e.id, parseFloat(getComputedStyle(e).fontSize)]).filter((x) => (x[1] as number) < 16));
  expect(small).toEqual([]);
});

test('スマホ: 枠の見出しと選択肢が重ならず6px以上あく', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'スマホのみ');
  await page.goto('/');
  for (const g of ['#g-profit', '#g-disc']) {
    const gap = await page.$eval(g, (el) => {
      const lg = el.querySelector('legend')!.getBoundingClientRect().bottom;
      const top = Math.min(...[...el.querySelectorAll('.chip,.ctl')].map((c) => c.getBoundingClientRect().top));
      return top - lg;
    });
    expect(gap).toBeGreaterThanOrEqual(6);
  }
});

test('主要ページを開いてもブラウザにエラーが出ない(未ログイン)', async ({ page }) => {
  // 他のテストと同じ接続元だと計測の回数制限(429)に当たることがあるので、接続元を分ける
  await page.context().setExtraHTTPHeaders({ 'CF-Connecting-IP': `10.3.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` });
  const errs: string[] = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  for (const p of ['/', '/en/', '/ar/', '/guide/', '/column/', '/account/', '/admin/', '/faq/', '/en/column/']) {
    await page.goto(p);
    await page.waitForTimeout(600);
  }
  await page.goto('/');
  await page.fill('#expense', '30000');
  await page.click('#go');
  expect(errs).toEqual([]);
});

test('Googleログイン: 未設定ならボタンを出さず、直接開いても安全に戻る', async ({ page, request }) => {
  const r = await request.get('/api/auth/google', { maxRedirects: 0 });
  expect(r.status()).toBe(302);
  expect(r.headers()['location']).toContain('/account/?e=google_off');
  const cb = await request.get('/api/auth/google/callback?code=x&state=y', { maxRedirects: 0 });
  expect(cb.headers()['location']).toContain('/account/');
  expect(cb.headers()['set-cookie'] ?? '').not.toContain('kw_session=');
  await page.goto('/account/');
  await expect(page.locator('#auth-form')).toBeVisible();
  await expect(page.locator('#g-box')).toBeHidden();
});

test('検索と広告の対象: 日本語の中身のあるページだけ', async ({ request }) => {
  const sm = await (await request.get('/sitemap.xml')).text();
  const locs = [...sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]!);
  expect(locs.length).toBeGreaterThan(25);
  expect(locs.filter((l) => /^\/[a-z]{2,3}(-tw)?\//.test(l) && !/^\/faq\//.test(l))).toEqual([]);
  expect(locs).not.toContain('/account/');
  expect(locs).not.toContain('/column/wbgt-event/');
  for (const l of locs) {
    const res = await request.get(l, { maxRedirects: 0 });
    expect(res.status(), l).toBe(200);
    expect(await res.text(), l).not.toContain('content="noindex"');
  }
  for (const p of ['/account/', '/en/', '/th/', '/en/column/keisha-warikan/', '/column/', '/about/', '/contact/', '/privacy/', '/terms/'])
    expect(await (await request.get(p)).text(), p).not.toContain('adsbygoogle.js');
});

test('トップと記事に早見表があり、画面からはみ出さない', async ({ page }, info) => {
  if (info.project.name === 'mobile') await page.setViewportSize({ width: 375, height: 800 });
  for (const p of ['/', '/en/', '/column/keisha-warikan/', '/column/joshi-futan/', '/column/hasuu-shori/', '/column/warikan-kizami/']) {
    await page.goto(p);
    await expect(page.locator('.tbl table')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), p).toBeLessThanOrEqual(0);
    expect(await page.locator('.tbl').evaluate((e) => e.scrollWidth - e.clientWidth), `${p} 表`).toBeLessThanOrEqual(0);
  }
  await page.goto('/');
  await expect(page.locator('.home-info h2').first()).toContainText('幹事ワリカンでできること');
});
