import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright-core';

// Isolated temporary SQLite & uploads dir for UI/browser verification
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uf-ui-test-'));
const testPassword = `MobileUI#${crypto.randomBytes(6).toString('hex')}`;
process.env.NODE_ENV = 'production';
process.env.DATABASE_PATH = path.join(tmpDir, 'ui-test.db');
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

const ALL_BREAKPOINTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'android-360', width: 360, height: 800 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-480', width: 480, height: 854 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const KEY_VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'android-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
];

const PUBLIC_ROUTES = [
  '/',
  '/facts',
  '/earth',
  '/solar-system',
  '/planets',
  '/planets/earth',
  '/planet-compare',
  '/moons',
  '/stars',
  '/galaxies',
  '/galaxies/milky-way',
  '/black-holes',
  '/exoplanets',
  '/nebulae',
  '/missions',
  '/universe',
  '/timeline',
  '/evolution',
  '/evolution-of-everything',
  '/evolution-of-everything/all',
  '/species',
  '/multiverse',
  '/about',
  '/sources',
  '/contact',
  '/privacy',
];

const CORE_SWEEP_ROUTES = new Set([
  '/',
  '/earth',
  '/solar-system',
  '/exoplanets',
  '/planet-compare',
  '/evolution-of-everything',
  '/species',
  '/contact',
]);

let browser;
try {
  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });

  const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
  // Fast-abort third-party external CDN requests in local headless verification
  // so font/media fetches do not stall while verifying all local routes, APIs, and fallback UI.
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(baseUrl) || url.startsWith('data:') || url.startsWith('blob:') || url === 'about:blank') {
      return route.continue();
    }
    return route.abort();
  });

  const page = await context.newPage();

  const pageErrors = [];
  const localHttpErrors = [];
  let expectInitialAdmin401 = false;
  page.on('pageerror', (err) => {
    pageErrors.push(`${page.url()} -> ${err.message}`);
  });
  page.on('response', (res) => {
    if (res.url().startsWith(baseUrl) && res.status() >= 400) {
      if (expectInitialAdmin401 && res.status() === 401 && res.url().endsWith('/api/admin/auth/me')) {
        return;
      }
      localHttpErrors.push(`${res.status()} ${res.url()}`);
    }
  });

  const overflowFailures = [];
  const renderFailures = [];

  async function inspectRoute(route, viewports, testLightMode = false) {
    await page.setViewportSize({ width: viewports[0].width, height: viewports[0].height });
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForFunction(() => (document.body?.innerText?.trim().length ?? 0) > 40, { timeout: 10000 });
    await page.waitForTimeout(250);

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      if (testLightMode && vp.width === 360) {
        await page.evaluate(() => {
          document.documentElement.classList.remove('dark');
          document.documentElement.classList.add('light');
        });
      } else {
        await page.evaluate(() => {
          document.documentElement.classList.remove('light');
          document.documentElement.classList.add('dark');
        });
      }
      await page.waitForTimeout(70);

      const metrics = await page.evaluate(() => {
        const root = document.documentElement;
        const bodyText = document.body?.innerText?.trim() || '';
        const hasOverflow = Math.ceil(root.scrollWidth) > window.innerWidth + 1;
        const brokenLocalImgs = Array.from(document.querySelectorAll('img'))
          .filter((img) => {
            const src = img.getAttribute('src') || '';
            return src.startsWith('/') && img.complete && img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute('src'));
        return {
          scrollWidth: Math.ceil(root.scrollWidth),
          innerWidth: window.innerWidth,
          hasOverflow,
          textLen: bodyText.length,
          brokenLocalImgs,
        };
      });

      if (metrics.textLen < 40) {
        renderFailures.push(`${route} @ ${vp.name}: empty body text (${metrics.textLen})`);
      }
      if (metrics.hasOverflow) {
        overflowFailures.push(
          `${route} @ ${vp.name}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`,
        );
      }
      if (metrics.brokenLocalImgs.length > 0) {
        renderFailures.push(`${route} @ ${vp.name}: broken local images: ${metrics.brokenLocalImgs.join(', ')}`);
      }
    }
  }

  console.log('[1/4] Checking all 26 public routes across responsive viewports (including full 10-breakpoint sweep)...');
  for (const route of PUBLIC_ROUTES) {
    const viewports = CORE_SWEEP_ROUTES.has(route) ? ALL_BREAKPOINTS : KEY_VIEWPORTS;
    await inspectRoute(route, viewports, true);
  }

  console.log('[2/4] Verifying theme persistence, mobile drawer navigation, search modal, and contact form...');
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => (document.body?.innerText?.trim().length ?? 0) > 40, { timeout: 10000 });
  await page.waitForTimeout(250);

  const toggleBtn = page.locator('button[aria-label*="Switch to"]').first();
  const initialLight = await page.evaluate(() => document.documentElement.classList.contains('light'));
  await toggleBtn.click();
  await page.waitForTimeout(150);
  const afterToggleLight = await page.evaluate(() => document.documentElement.classList.contains('light'));
  assert.notEqual(afterToggleLight, initialLight, 'Theme toggle must switch class on <html>');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(250);
  const afterReloadLight = await page.evaluate(() => document.documentElement.classList.contains('light'));
  assert.equal(afterReloadLight, afterToggleLight, 'Theme selection must persist after reload');

  // Mobile navigation drawer
  await page.locator('button[aria-label="Open navigation menu"]').click();
  await page.waitForTimeout(200);
  await page.locator('header a[href="/evolution-of-everything"]').first().click();
  await page.waitForTimeout(350);
  assert.ok(
    page.url().endsWith('/evolution-of-everything'),
    `Expected /evolution-of-everything navigation, got ${page.url()}`,
  );

  // Global search modal
  await page
    .locator('header button[aria-label*="Search"]:visible')
    .first()
    .click();
  await page.waitForTimeout(200);
  await page.locator('input[placeholder*="Search"]').first().fill('Mars');
  await page.waitForTimeout(450);
  const searchBody = await page.evaluate(() => document.body.innerText);
  assert.ok(searchBody.includes('Mars'), 'Search modal should display Mars results');
  await page.keyboard.press('Escape');

  // Contact form real submission
  await page.goto(`${baseUrl}/contact`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  await page.locator('main form input[type="text"]').first().fill('QA Verification');
  await page.locator('main form input[type="email"]').first().fill('qa@universefacts.space');
  await page.locator('main form select').first().selectOption('Scientific Data Correction');
  await page.locator('main form textarea').first().fill('Automated Playwright mobile submission verification message.');
  await page.locator('main form button[type="submit"]').first().click();
  await page.waitForTimeout(600);
  const contactText = await page.evaluate(() => document.body.innerText);
  assert.ok(/received|thank|sent|submitted|dispatch/i.test(contactText), 'Contact form must confirm submission');

  console.log('[3/4] Checking dynamic Evolution chapter & Species detail routes...');
  await page.goto(`${baseUrl}/evolution-of-everything`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('a[href^="/evolution-of-everything/"]:not([href="/evolution-of-everything/all"])', {
    timeout: 10000,
  });
  const firstChapterHref = await page.evaluate(() => {
    const a = document.querySelector('a[href^="/evolution-of-everything/"]:not([href="/evolution-of-everything/all"])');
    return a?.getAttribute('href') || null;
  });
  assert.ok(firstChapterHref, 'Expected a chapter link on /evolution-of-everything');
  await inspectRoute(firstChapterHref, KEY_VIEWPORTS, true);

  await page.goto(`${baseUrl}/species`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('a[href^="/species/"]', { timeout: 10000 });
  const firstSpeciesHref = await page.evaluate(() => {
    const a = document.querySelector('a[href^="/species/"]');
    return a?.getAttribute('href') || null;
  });
  assert.ok(firstSpeciesHref, 'Expected a species link on /species');
  await inspectRoute(firstSpeciesHref, KEY_VIEWPORTS, true);

  // Verify every species gallery thumbnail stays visible within mobile viewport width (no horizontal clipping)
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(`${baseUrl}${firstSpeciesHref}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('button[aria-label^="View gallery media"]', { timeout: 10000 });
  const thumbBounds = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button[aria-label^="View gallery media"]'));
    return {
      count: buttons.length,
      clippedCount: buttons.filter((btn) => btn.getBoundingClientRect().right > window.innerWidth + 1).length,
    };
  });
  assert.ok(thumbBounds.count >= 2, 'Expected multiple species gallery thumbnails');
  assert.equal(thumbBounds.clippedCount, 0, 'All species gallery thumbnails must fit within mobile viewport width');

  // Verify Planets & Dwarf Worlds (13 unique /images/planets/*.webp images, filters, 3D modal, Haumea detail & Compare Lab)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseUrl}/planets`, { waitUntil: 'load' });
  await page.waitForSelector('article img[src*="/images/planets/"]', { timeout: 10000 });
  const planetCardStats = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('article'));
    const imgs = cards.map((c) => c.querySelector('img')?.getAttribute('src') || '');
    const brokenFallback = imgs.filter((s) => !s.includes('/images/planets/'));
    const unloaded = Array.from(document.querySelectorAll('article img')).filter(
      (i) => i.complete && i.naturalWidth === 0,
    ).length;
    return {
      cardCount: cards.length,
      uniqueSrcCount: new Set(imgs).size,
      brokenFallback,
      unloaded,
    };
  });
  assert.equal(planetCardStats.cardCount, 13, `Expected 13 planet/dwarf cards, got ${planetCardStats.cardCount}`);
  assert.equal(planetCardStats.uniqueSrcCount, 13, 'Every planet must have its own unique planetary image');
  assert.deepEqual(planetCardStats.brokenFallback, [], 'No planet card may fall back to galaxy backdrop');
  assert.equal(planetCardStats.unloaded, 0, 'All 13 planet images must load properly');

  await page.getByRole('tab', { name: /Dwarf Planet \(5\)/ }).click();
  await page.waitForTimeout(150);
  const dwarfCount = await page.locator('article').count();
  assert.equal(dwarfCount, 5, 'Dwarf Planet filter must return all 5 dwarf planets');
  await page.getByRole('tab', { name: /Terrestrial \(4\)/ }).click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator('article').count(), 4, 'Terrestrial filter must return 4 planets');
  await page.getByRole('tab', { name: /All \(13\)/ }).click();
  await page.waitForTimeout(150);

  await page.locator('button[aria-label="Interactive 3D Model — Haumea"], button[aria-label="Open 3D model of Haumea"]').first().click();
  await page.waitForSelector('[role="dialog"]', { timeout: 10000 });
  await page.locator('button[aria-label="Close 3D Viewer"], button[aria-label="Close 3D model"]').first().click();

  await inspectRoute('/planets/haumea', KEY_VIEWPORTS, true);
  await page.goto(`${baseUrl}/planets/haumea`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.body.innerText.includes('Interior Structure'), { timeout: 10000 });
  const haumeaBody = await page.evaluate(() => document.body.innerText);
  assert.ok(haumeaBody.includes('2,100'), 'Haumea profile should display triaxial dimensions');
  assert.ok(haumeaBody.includes('Interior Structure'), 'Haumea profile should display Interior Structure section');

  await page.goto(`${baseUrl}/planet-compare`, { waitUntil: 'load' });
  await page.waitForFunction(() => /Diameter/i.test(document.body.innerText), { timeout: 10000 });
  const compareText = await page.evaluate(() => document.body.innerText);
  assert.ok(compareText.includes('Haumea') && compareText.includes('Ceres') && /Diameter/i.test(compareText));

  console.log('[4/4] Authenticating Admin Portal & verifying admin pages on mobile & desktop...');
  await page.setViewportSize({ width: 360, height: 800 });
  expectInitialAdmin401 = true;
  await page.goto(`${baseUrl}/universefactcontrol`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  await page.locator('input[autocomplete="username"]').fill('universefactcontrol');
  await page.locator('input[autocomplete="current-password"]').fill(testPassword);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL('**/admin/dashboard', { timeout: 10000 });
  expectInitialAdmin401 = false;
  await page.waitForTimeout(500);

  const dashText = await page.evaluate(() => document.body.innerText);
  assert.ok(dashText.includes('Facts'), 'Admin dashboard should render real CMS KPI metrics');

  const ADMIN_ROUTES = [
    '/admin/dashboard',
    '/admin/facts',
    '/admin/planets',
    '/admin/galaxies',
    '/admin/stars',
    '/admin/missions',
    '/admin/evolution',
    '/admin/species',
    '/admin/analytics',
    '/admin/profile',
  ];

  for (const route of ADMIN_ROUTES) {
    await inspectRoute(route, [
      { name: 'mobile-320', width: 320, height: 568 },
      { name: 'android-360', width: 360, height: 800 },
      { name: 'desktop-1280', width: 1280, height: 800 },
    ]);
  }

  // Verify AdminPlanetsPage renders all 13 worlds & opens upgraded edit modal cleanly
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${baseUrl}/admin/planets`, { waitUntil: 'load' });
  await page.waitForSelector('button[title="Edit world"]', { timeout: 10000 });
  const adminPlanetsText = await page.evaluate(() => document.body.innerText);
  assert.ok(adminPlanetsText.includes('All (13)'), 'Admin Planets must show All (13)');
  assert.ok(adminPlanetsText.includes('Haumea') && adminPlanetsText.includes('Eris'));
  await page.locator('button[title="Edit world"]').first().click();
  await page.waitForSelector('input[placeholder="12,742 km"]', { timeout: 5000 });
  await page.locator('button:has-text("Cancel")').click();

  // Verify AdminAtlasPage -> Cosmic Timeline shows all 13 revised entries and expanded editor fields
  await page.goto(`${baseUrl}/admin/atlas`, { waitUntil: 'load' });
  await page.locator('button:has-text("Cosmic Timeline")').first().click();
  await page.waitForFunction(() => document.body.innerText.includes('James Webb Space Telescope'), { timeout: 10000 });
  const adminAtlasText = await page.evaluate(() => document.body.innerText);
  assert.ok(adminAtlasText.includes('Cosmic Timeline (13)') || adminAtlasText.includes('(13)'), 'Admin Cosmic Timeline must show 13 entries');
  assert.ok(adminAtlasText.includes('Milky Way Galaxy Assembly (Multi-Stage Process)'));
  await page.locator('button[title="Edit entry"]').first().click();
  await page.waitForSelector('textarea[placeholder*="13.4 billion"]', { timeout: 5000 });
  await page.locator('button:has-text("Cancel")').click();

  // Verify public /timeline renders all 13 revised entries, category filters, details, and Auto-Play Tour controls
  await inspectRoute('/timeline', KEY_VIEWPORTS, true);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${baseUrl}/timeline`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.body.innerText.includes('James Webb Space Telescope'), { timeout: 10000 });
  await page.locator('button:has-text("Biological (3)")').click();
  await page.waitForFunction(() => document.body.innerText.includes('Cambrian Explosion') && document.body.innerText.includes('Homo sapiens Appears'), { timeout: 5000 });
  await page.locator('button:has-text("Human Spaceflight (3)")').click();
  await page.waitForFunction(() => document.body.innerText.includes('Sputnik 1') && document.body.innerText.includes('James Webb Space Telescope'), { timeout: 5000 });
  await page.locator('button:has-text("All (13)")').click();
  await page.locator('button:has-text("Milky Way Galaxy Assembly")').first().click();
  await page.waitForFunction(() => document.body.innerText.includes('Gaia-Sausage-Enceladus'), { timeout: 5000 });
  await page.locator('button:has-text("Auto-Play Tour")').click();
  await page.waitForSelector('button:has-text("Pause Tour")', { timeout: 5000 });
  await page.locator('button:has-text("Pause Tour")').click();

  // 5. TWA Infrastructure Verification (Digital Asset Links, Manifest, Offline fallback & NetworkStatusBanner)
  const assetLinksRes = await fetch(`${baseUrl}/.well-known/assetlinks.json`, { redirect: 'manual' });
  assert.equal(assetLinksRes.status, 200, '/.well-known/assetlinks.json must return HTTP 200 without redirects');
  assert.ok(
    (assetLinksRes.headers.get('content-type') || '').includes('application/json'),
    'assetlinks.json must be served with application/json content-type',
  );
  const assetLinksJson = await assetLinksRes.json();
  assert.equal(assetLinksJson[0]?.target?.package_name, 'space.universefacts.app');
  assert.ok(
    assetLinksJson[0]?.relation?.includes('delegate_permission/common.handle_all_urls'),
    'assetlinks.json must declare handle_all_urls relation',
  );
  assert.match(
    assetLinksJson[0]?.target?.sha256_cert_fingerprints?.[0] || '',
    /^[0-9A-F]{2}(:[0-9A-F]{2}){31}$/,
    'assetlinks.json must include valid uppercase SHA-256 fingerprint',
  );

  const manifestRes = await fetch(`${baseUrl}/manifest.json`);
  assert.equal(manifestRes.status, 200);
  const webManifest = await manifestRes.json();
  assert.equal(webManifest.name, 'Universe Facts');
  assert.equal(webManifest.short_name, 'Universe Facts');
  assert.equal(webManifest.display, 'standalone');
  assert.equal(webManifest.orientation, 'portrait-primary');
  assert.equal(webManifest.scope, '/');
  assert.equal(webManifest.start_url, '/');

  const offlineRes = await fetch(`${baseUrl}/offline.html`);
  assert.equal(offlineRes.status, 200);

  // Offline / reconnect status banner check
  await page.goto(`${baseUrl}/planets`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(250);
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await page.waitForTimeout(150);
  const offlineBannerText = await page.evaluate(() => document.body.innerText);
  assert.ok(/You are offline/i.test(offlineBannerText), 'Offline banner should appear when offline');
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await page.waitForTimeout(150);
  const onlineBannerText = await page.evaluate(() => document.body.innerText);
  assert.ok(/Connection restored/i.test(onlineBannerText), 'Reconnect banner should appear when back online');

  // 6. Technical SEO Verification (Sitemap, Robots, Prerendered HTML, Canonicals, JSON-LD & Core Web Vitals)
  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsBody = await robotsRes.text();
  assert.ok(robotsBody.includes('Sitemap: https://www.universefacts.space/sitemap.xml'), 'robots.txt must reference canonical sitemap URL');
  assert.ok(robotsBody.includes('Disallow: /admin/') && robotsBody.includes('Disallow: /universefactcontrol'), 'robots.txt must disallow admin paths');

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  assert.ok(sitemapXml.includes('<loc>https://www.universefacts.space/</loc>'), 'sitemap.xml must use www.universefacts.space');
  assert.ok(!sitemapXml.includes('universefacts.org'), 'sitemap.xml must not reference universefacts.org');
  assert.ok(!sitemapXml.includes('/admin') && !sitemapXml.includes('/universefactcontrol'), 'sitemap.xml must exclude admin routes');
  const sitemapUrlCount = (sitemapXml.match(/<url>/g) || []).length;
  assert.ok(sitemapUrlCount >= 100, `Expected >=100 indexable URLs in sitemap.xml, got ${sitemapUrlCount}`);

  const seoRoutesToVerify = [
    { path: '/', canonical: 'https://www.universefacts.space/' },
    { path: '/earth', canonical: 'https://www.universefacts.space/earth' },
    { path: '/planet-compare', canonical: 'https://www.universefacts.space/planet-compare' },
    { path: '/contact', canonical: 'https://www.universefacts.space/contact' },
    { path: '/planets/mars', canonical: 'https://www.universefacts.space/planets/mars' },
    { path: '/galaxies/milky-way', canonical: 'https://www.universefacts.space/galaxies/milky-way' },
    { path: '/missions/james-webb', canonical: 'https://www.universefacts.space/missions/james-webb' },
    { path: '/species/african-elephant', canonical: 'https://www.universefacts.space/species/african-elephant' },
    { path: '/evolution-of-everything/cosmic-inflation-space-time', canonical: 'https://www.universefacts.space/evolution-of-everything/cosmic-inflation-space-time' },
    { path: '/about', canonical: 'https://www.universefacts.space/about' },
    { path: '/sources', canonical: 'https://www.universefacts.space/sources' },
  ];

  const icoRes = await fetch(`${baseUrl}/favicon.ico`);
  assert.equal(icoRes.status, 200, 'Expected /favicon.ico to return 200');
  const fav48Res = await fetch(`${baseUrl}/favicon-48x48.png`);
  assert.equal(fav48Res.status, 200, 'Expected /favicon-48x48.png to return 200');
  const favSvgRes = await fetch(`${baseUrl}/favicon.svg`);
  assert.equal(favSvgRes.status, 200, 'Expected /favicon.svg to return 200');
  const favSvgText = await favSvgRes.text();
  assert.ok(!favSvgText.includes('#863bff'), 'favicon.svg must not contain old template lightning bolt');

  const seenTitles = new Set();
  for (const item of seoRoutesToVerify) {
    const rawRes = await fetch(`${baseUrl}${item.path}`);
    assert.equal(rawRes.status, 200, `Expected HTTP 200 for ${item.path}`);
    const rawHtml = await rawRes.text();
    const titleMatch = rawHtml.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch?.[1], `Missing <title> in prerendered HTML for ${item.path}`);
    assert.ok(!seenTitles.has(titleMatch[1]), `Duplicate <title> detected: ${titleMatch[1]}`);
    seenTitles.add(titleMatch[1]);
    assert.ok(rawHtml.includes(`<link rel="canonical" href="${item.canonical}"`), `Missing exact canonical URL for ${item.path}`);
    assert.ok(/<h1[^>]*>[^<]+<\/h1>/i.test(rawHtml), `Prerendered HTML must contain semantic <h1> for ${item.path}`);
    const ldMatch = rawHtml.match(/<script id="uf-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(ldMatch?.[1], `Missing JSON-LD structured data for ${item.path}`);
    const parsedLd = JSON.parse(ldMatch[1]);
    assert.equal(parsedLd['@context'], 'https://schema.org');
  }

  const adminHtmlRes = await fetch(`${baseUrl}/universefactcontrol`);
  assert.equal(adminHtmlRes.headers.get('x-robots-tag'), 'noindex, nofollow');

  // Measure real headless Chrome Core Web Vitals on HomePage (mobile 390x844)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    window.__ufVitals = { cls: 0, lcp: 0, fcp: 0 };
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-contentful-paint') window.__ufVitals.fcp = Math.round(entry.startTime);
        }
      }).observe({ type: 'paint', buffered: true });
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) window.__ufVitals.lcp = Math.round(last.startTime);
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__ufVitals.cls += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {}
  });
  await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  const vitals = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    return {
      fcpMs: window.__ufVitals?.fcp ?? 0,
      lcpMs: window.__ufVitals?.lcp ?? 0,
      cls: Number((window.__ufVitals?.cls ?? 0).toFixed(4)),
      domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : 0,
    };
  });

  assert.deepEqual(pageErrors, [], `Uncaught page errors:\n${pageErrors.join('\n')}`);
  assert.deepEqual(localHttpErrors, [], `Local HTTP >=400 errors:\n${localHttpErrors.join('\n')}`);
  assert.deepEqual(renderFailures, [], `Render/image failures:\n${renderFailures.join('\n')}`);
  assert.deepEqual(overflowFailures, [], `Horizontal overflow detected:\n${overflowFailures.join('\n')}`);

  console.log(
    `MOBILE_UI_AND_FUNCTIONAL_TESTS_PASSED (${PUBLIC_ROUTES.length + 2} public routes + ${ADMIN_ROUTES.length} admin routes + ${sitemapUrlCount} sitemap URLs + prerendered SEO verified; vitals=${JSON.stringify(vitals)})`,
  );
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
  closeDatabase();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
