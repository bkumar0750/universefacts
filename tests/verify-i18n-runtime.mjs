import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright-core';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uf-i18n-test-'));
const testPassword = `I18nAdmin#${crypto.randomBytes(6).toString('hex')}`;
process.env.NODE_ENV = 'production';
process.env.DATABASE_PATH = path.join(tmpDir, 'i18n-test.db');
process.env.UPLOAD_DIR = path.join(tmpDir, 'uploads');
process.env.ADMIN_USERNAME = 'universefactcontrol';
process.env.ADMIN_EMAIL = 'imbhuvi@gmail.com';
process.env.ADMIN_INITIAL_PASSWORD = testPassword;
process.env.SESSION_SECRET = crypto.randomBytes(32).toString('hex');
process.env.TRUST_PROXY = 'false';

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('No Chrome or Edge executable found for Playwright verification.');
}

const executablePath = findBrowserExecutable();
const { initDatabase, closeDatabase } = await import('../server/db/database.js');
const { seedDatabase } = await import('../server/db/seed.js');
const { createApp } = await import('../server/app.js');

await initDatabase(process.env.DATABASE_PATH);
await seedDatabase();

const app = createApp();
const server = await new Promise((resolve) => {
  const s = app.listen(0, '127.0.0.1', () => resolve(s));
});
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

// Expected localized /planets H1 & RTL direction across all 13 languages
const LANGUAGE_EXPECTATIONS = [
  { code: 'en', dir: 'ltr', planetsH1Sub: 'Planets', ogLocale: 'en_US' },
  { code: 'hi', dir: 'ltr', planetsH1Sub: 'ग्रह', ogLocale: 'hi_IN' },
  { code: 'es', dir: 'ltr', planetsH1Sub: 'Planetas', ogLocale: 'es_ES' },
  { code: 'zh', htmlLang: 'zh-Hans', dir: 'ltr', planetsH1Sub: '行星', ogLocale: 'zh_CN' },
  { code: 'bn', dir: 'ltr', planetsH1Sub: 'গ্রহ', ogLocale: 'bn_BD' },
  { code: 'fr', dir: 'ltr', planetsH1Sub: 'Planètes', ogLocale: 'fr_FR' },
  { code: 'pt', dir: 'ltr', planetsH1Sub: 'Planetas', ogLocale: 'pt_BR' },
  { code: 'id', dir: 'ltr', planetsH1Sub: 'Planet', ogLocale: 'id_ID' },
  { code: 'ar', dir: 'rtl', planetsH1Sub: 'الكواكب', ogLocale: 'ar_AR' },
  { code: 'ur', dir: 'rtl', planetsH1Sub: 'سیارے', ogLocale: 'ur_PK' },
  { code: 'ru', dir: 'ltr', planetsH1Sub: 'Планеты', ogLocale: 'ru_RU' },
  { code: 'ja', dir: 'ltr', planetsH1Sub: '惑星', ogLocale: 'ja_JP' },
  { code: 'de', dir: 'ltr', planetsH1Sub: 'Planeten', ogLocale: 'de_DE' },
];

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
];

const ROUTES_TO_AUDIT = [
  '/',
  '/planets',
  '/planets/saturn',
  '/earth',
  '/solar-system',
  '/species',
  '/black-holes',
  '/missions',
  '/evolution',
  '/evolution-of-everything',
  '/facts',
  '/about',
  '/contact',
  '/universefactcontrol',
];

async function attachLocalOnlyFilter(context, localHttpErrors) {
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(baseUrl) || url.startsWith('data:') || url.startsWith('blob:') || url === 'about:blank') {
      return route.continue();
    }
    return route.abort();
  });
  context.on('response', (res) => {
    if (res.url().startsWith(baseUrl) && res.status() >= 400) {
      if (res.status() === 401 && res.url().endsWith('/api/admin/auth/me')) return;
      if (res.status() === 429 && res.url().includes('/api/')) return;
      localHttpErrors.push(`${res.status()} ${res.url()}`);
    }
  });
}

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});

const localHttpErrors = [];
const pageErrors = [];

try {
  // 1. Verify all 13 languages via ?lng= switch, dir="rtl" vs "ltr", hreflang, og:locale, and UI translation
  console.log('\n[1/4] Verifying all 13 languages, RTL switching, and SEO hreflang metadata...');
  const langCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await attachLocalOnlyFilter(langCtx, localHttpErrors);
  const page = await langCtx.newPage();
  page.on('pageerror', (err) => pageErrors.push(err.message));

  for (const lang of LANGUAGE_EXPECTATIONS) {
    await page.goto(`${baseUrl}/planets?lng=${lang.code}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForFunction(
      ({ expectedDir, expectedSub }) => {
        const dirOk = document.documentElement.getAttribute('dir') === expectedDir;
        const h1 = document.querySelector('h1')?.textContent?.trim() || '';
        return dirOk && h1.includes(expectedSub);
      },
      { expectedDir: lang.dir, expectedSub: lang.planetsH1Sub },
      { timeout: 15000 },
    );
    await page.waitForTimeout(100);

    const state = await page.evaluate(() => ({
      langAttr: document.documentElement.getAttribute('lang'),
      dirAttr: document.documentElement.getAttribute('dir'),
      h1Text: document.querySelector('h1')?.textContent?.trim() || '',
      title: document.title,
      canonical: document.head.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      ogLocale: document.head.querySelector('meta[property="og:locale"]')?.getAttribute('content') || '',
      hreflangCount: document.head.querySelectorAll('link[rel="alternate"][hreflang]').length,
      overflowPx: Math.ceil(document.documentElement.scrollWidth) - window.innerWidth,
      storedLang: window.localStorage.getItem('uf-language'),
    }));

    assert.equal(state.langAttr, lang.htmlLang || lang.code, `Expected <html lang="${lang.htmlLang || lang.code}">, got ${state.langAttr}`);
    assert.equal(state.dirAttr, lang.dir, `Expected <html dir="${lang.dir}"> for ${lang.code}, got ${state.dirAttr}`);
    assert.equal(state.storedLang, lang.code, `Expected localStorage uf-language=${lang.code}, got ${state.storedLang}`);
    assert.ok(
      state.h1Text.includes(lang.planetsH1Sub),
      `Expected /planets H1 in ${lang.code} to include "${lang.planetsH1Sub}", got "${state.h1Text}"`,
    );
    assert.equal(state.ogLocale, lang.ogLocale, `Expected og:locale=${lang.ogLocale}, got ${state.ogLocale}`);
    assert.equal(state.canonical, 'https://www.universefacts.space/planets', `Unexpected canonical: ${state.canonical}`);
    assert.equal(state.hreflangCount, 14, `Expected 14 hreflang links (13 langs + x-default), got ${state.hreflangCount}`);
    assert.ok(state.overflowPx <= 1, `Horizontal overflow on /planets for ${lang.code}: ${state.overflowPx}px`);
    console.log(`  PASS ${lang.code.padEnd(2)} | dir=${state.dirAttr} | ovf=${state.overflowPx}px | H1="${state.h1Text}"`);
  }

  // 2. Verify interactive desktop Header LanguageSwitcher + reload persistence + switching RTL -> LTR
  console.log('\n[2/4] Verifying interactive Header LanguageSwitcher + reload persistence (ar -> hi)...');
  await page.goto(`${baseUrl}/?lng=en`, { waitUntil: 'domcontentloaded', timeout: 15000 });
  const headerTrigger = page.locator('header button[aria-haspopup="listbox"]:visible').first();
  await headerTrigger.waitFor({ state: 'visible', timeout: 10000 });
  await headerTrigger.click();
  await page.locator('[role="option"]:visible').filter({ has: page.locator('[lang="ar"]') }).first().click();
  await page.waitForFunction(
    () => {
      const h1 = document.querySelector('h1')?.textContent || '';
      return document.documentElement.getAttribute('dir') === 'rtl' && /[\u0600-\u06FF]/.test(h1);
    },
    null,
    { timeout: 10000 },
  );

  // Reload and verify synchronous boot RTL + Arabic persistence (and stale ?lng=en cleared)
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForFunction(
    () => {
      const h1 = document.querySelector('h1')?.textContent || '';
      return document.documentElement.getAttribute('dir') === 'rtl' && /[\u0600-\u06FF]/.test(h1);
    },
    null,
    { timeout: 10000 },
  );

  // Switch cleanly back from RTL (ar) to LTR (hi), verify no page reload & URL preserved
  await page.goto(`${baseUrl}/earth`, { waitUntil: 'domcontentloaded', timeout: 15000 });
  const earthTrigger = page.locator('header button[aria-haspopup="listbox"]:visible').first();
  await earthTrigger.waitFor({ state: 'visible', timeout: 10000 });
  await earthTrigger.click();
  await page.locator('[role="option"]:visible').filter({ has: page.locator('[lang="hi"]') }).first().click();
  await page.waitForFunction(
    () => {
      const h1 = document.querySelector('h1')?.textContent || '';
      return document.documentElement.getAttribute('lang') === 'hi' && h1.includes('पृथ्वी');
    },
    null,
    { timeout: 10000 },
  );
  const earthState = await page.evaluate(() => ({
    pathname: window.location.pathname,
    dir: document.documentElement.getAttribute('dir'),
    h1: document.querySelector('h1')?.textContent?.trim() || '',
  }));
  assert.equal(earthState.pathname, '/earth', 'Language switch should preserve current route');
  assert.equal(earthState.dir, 'ltr', 'Switching ar -> hi must restore dir="ltr"');
  console.log(`  PASS Header switcher preserves route (${earthState.pathname}), persists across reload, toggles RTL<->LTR`);
  await langCtx.close();

  // 3. Verify Mobile Drawer LanguageSwitcher at 375px + RTL/CJK/Devanagari responsive layouts across viewports
  console.log('\n[3/4] Verifying Mobile Drawer Switcher + RTL & CJK & Devanagari responsive layouts across viewports...');
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    await attachLocalOnlyFilter(ctx, localHttpErrors);
    const vpPage = await ctx.newPage();
    vpPage.on('pageerror', (err) => pageErrors.push(`${vp.name}: ${err.message}`));

    if (vp.width === 375) {
      await vpPage.goto(`${baseUrl}/?lng=en`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      const mobileLangTrigger = vpPage.locator('header button[aria-haspopup="listbox"]:visible').first();
      await mobileLangTrigger.waitFor({ state: 'visible', timeout: 10000 });
      await mobileLangTrigger.click();
      await vpPage.locator('[role="option"]:visible').filter({ has: vpPage.locator('[lang="ur"]') }).first().click();
      await vpPage.waitForFunction(() => document.documentElement.getAttribute('dir') === 'rtl', null, { timeout: 10000 });
      console.log('  PASS Mobile header compact switcher changed language to Urdu (ur) with dir="rtl"');
    }

    const testLangForVp =
      vp.width === 320
        ? 'ar'
        : vp.width === 375
          ? 'ur'
          : vp.width === 768
            ? 'hi'
            : vp.width === 1024
              ? 'fr'
              : vp.width === 1280
                ? 'ja'
                : vp.width === 1440
                  ? 'de'
                  : 'en';

    for (const route of ROUTES_TO_AUDIT) {
      await vpPage.goto(`${baseUrl}${route}?lng=${testLangForVp}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await vpPage.waitForFunction(
        (expectedLang) =>
          document.documentElement.getAttribute('lang') === expectedLang &&
          (document.body?.innerText?.trim().length ?? 0) > 40,
        testLangForVp,
        { timeout: 12000 },
      );
      await vpPage.waitForTimeout(150);

      const check = await vpPage.evaluate(() => ({
        overflow: Math.ceil(document.documentElement.scrollWidth) - window.innerWidth,
        bodyLen: (document.body.innerText || '').trim().length,
        hasRawKey: /\b(homepage|planets|species|missions|earth|evolution|black-holes):[a-z]+\./i.test(
          document.body.innerText || '',
        ),
      }));
      assert.ok(check.bodyLen > 40, `Empty page body on ${route} at ${vp.name} (${testLangForVp})`);
      assert.ok(!check.hasRawKey, `Raw unresolved i18n key rendered on ${route} (${testLangForVp})`);
      assert.ok(
        check.overflow <= 1,
        `Horizontal overflow on ${route} at ${vp.name} (${testLangForVp}): ${check.overflow}px`,
      );
      if (route === '/' && vp.width >= 1024) {
        const navFit = await vpPage.evaluate(() => {
          const nav = document.querySelector('header nav');
          if (!nav || window.getComputedStyle(nav).display === 'none') return { ok: true };
          const navRect = nav.getBoundingClientRect();
          const lastChild = nav.lastElementChild?.getBoundingClientRect();
          const navOverflow = Math.ceil(nav.scrollWidth) - Math.floor(nav.clientWidth);
          const childClipped = lastChild
            ? lastChild.right > navRect.right + 1 || lastChild.left < navRect.left - 1
            : false;
          const headerBox = document.querySelector('header > div > div')?.getBoundingClientRect();
          const headerClipped = headerBox ? Math.ceil(headerBox.scrollWidth) > Math.floor(headerBox.width) + 1 : false;
          return {
            ok: navOverflow <= 1 && !childClipped && !headerClipped,
            navOverflow,
            childClipped,
            headerClipped,
            navWidth: Math.round(navRect.width),
          };
        });
        assert.ok(
          navFit.ok,
          `Header nav clipped/overflowed at ${vp.name} (${testLangForVp}): ${JSON.stringify(navFit)}`,
        );
      }
    }
    console.log(`  PASS Viewport ${vp.name.padEnd(12)} (${testLangForVp}) | ${ROUTES_TO_AUDIT.length}/${ROUTES_TO_AUDIT.length} routes clean`);
    await ctx.close();
  }

  // 4. Verify Dark + Light theme toggle alongside RTL Urdu + HomePage Core Module imagery
  console.log('\n[4/4] Verifying dark/light theme compatibility with RTL (ur) and HomePage images...');
  const themeCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await attachLocalOnlyFilter(themeCtx, localHttpErrors);
  const themePage = await themeCtx.newPage();
  await themePage.goto(`${baseUrl}/black-holes?lng=ur`, { waitUntil: 'domcontentloaded', timeout: 15000 });
  await themePage.waitForFunction(() => document.documentElement.getAttribute('dir') === 'rtl', null, { timeout: 10000 });
  await themePage.evaluate(() => document.documentElement.classList.remove('dark'));
  await themePage.waitForTimeout(100);
  const lightOverflow = await themePage.evaluate(() => Math.ceil(document.documentElement.scrollWidth) - window.innerWidth);
  assert.ok(lightOverflow <= 1, `Light RTL overflow: ${lightOverflow}px`);
  console.log(`  PASS Black Holes page in Urdu RTL light mode: overflow=${lightOverflow}px`);

  await themePage.goto(`${baseUrl}/?lng=en`, { waitUntil: 'domcontentloaded', timeout: 15000 });
  await themePage.waitForFunction(
    () => Array.from(document.querySelectorAll('main img')).length >= 6,
    null,
    { timeout: 10000 },
  );
  await themePage.waitForTimeout(350);
  const homeImgStatus = await themePage.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('main img'));
    return {
      total: imgs.length,
      broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      speciesUsingDeepField: imgs.some(
        (i) => i.getAttribute('alt') === 'Species Explorer' && (i.getAttribute('src') || '').includes('ch10-hubble-deep-field'),
      ),
    };
  });
  assert.ok(homeImgStatus.total >= 6, `Expected >=6 HomePage images, got ${homeImgStatus.total}`);
  assert.deepEqual(homeImgStatus.broken, [], `Broken HomePage images: ${homeImgStatus.broken.join(', ')}`);
  assert.equal(homeImgStatus.speciesUsingDeepField, false, 'Species Explorer must not show deep-field star fallback');
  console.log(`  PASS HomePage imagery verified (${homeImgStatus.total} images, 0 broken, crisp Species card)`);
  await themeCtx.close();

  assert.equal(localHttpErrors.length, 0, `Local HTTP errors encountered: ${localHttpErrors.join(' | ')}`);
  assert.equal(pageErrors.length, 0, `Page errors encountered: ${pageErrors.join(' | ')}`);

  console.log('\nALL PLAYWRIGHT I18N & RTL CHECKS PASSED SUCCESSFULLY.');
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
  await closeDatabase();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
