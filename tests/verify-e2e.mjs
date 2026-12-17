import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Configure isolated temporary DB & upload dir for testing
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uf-test-'));
const testPassword = `TestAdmin#${crypto.randomBytes(6).toString('hex')}`;
process.env.NODE_ENV = 'test';
process.env.DATABASE_PATH = path.join(tmpDir, 'test.db');
process.env.UPLOAD_DIR = path.join(tmpDir, 'uploads');
process.env.ADMIN_USERNAME = 'universefactcontrol';
process.env.ADMIN_EMAIL = 'imbhuvi@gmail.com';
process.env.ADMIN_INITIAL_PASSWORD = testPassword;
process.env.SESSION_SECRET = crypto.randomBytes(32).toString('hex');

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

async function req(urlPath, options = {}) {
  const res = await fetch(`${baseUrl}${urlPath}`, options);
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, headers: res.headers, json, text };
}

try {
  // 1. Health & Public Catalog
  const health = await req('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.json.status, 'healthy');

  const home = await req('/api/public/home');
  assert.equal(home.status, 200);
  assert.ok(home.json.counts.facts >= 20, 'Expected seeded facts');
  assert.ok(home.json.counts.planets >= 8, 'Expected seeded planets');

  const search = await req('/api/public/search?q=Mars');
  assert.equal(search.status, 200);
  assert.ok(search.json.totalResults >= 1, 'Expected Mars in search results');

  const rand1 = await req('/api/public/facts/random');
  assert.equal(rand1.status, 200);
  const rand2 = await req(`/api/public/facts/random?exclude=${encodeURIComponent(rand1.json.fact.id)}`);
  assert.equal(rand2.status, 200);
  assert.notEqual(rand2.json.fact.id, rand1.json.fact.id, 'Random fact should avoid immediate repeat');

  // 2. Unauthorized Admin Access
  const unauthDash = await req('/api/admin/dashboard');
  assert.equal(unauthDash.status, 401);

  // 3. Invalid Login & Rate Limiting Check
  const badLogin = await req('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'universefactcontrol', password: 'wrong-password' }),
  });
  assert.equal(badLogin.status, 401);

  // 4. Valid Login by username
  const loginRes = await req('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'universefactcontrol', password: testPassword }),
  });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.json.admin.username, 'universefactcontrol');
  assert.equal(loginRes.json.admin.email, 'imbhuvi@gmail.com');
  assert.ok(loginRes.json.csrfToken);

  const setCookie = loginRes.headers.get('set-cookie');
  assert.ok(setCookie && setCookie.includes('uf_admin_session='), 'Expected HttpOnly session cookie');
  const cookieHeader = setCookie.split(';')[0];
  const csrfToken = loginRes.json.csrfToken;

  // Verify session persistence on refresh
  const meRes = await req('/api/admin/auth/me', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.json.admin.username, 'universefactcontrol');

  // 5. CSRF Enforcement
  const noCsrfFact = await req('/api/admin/facts', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fact: 'CSRF protection test fact should be rejected.',
      category: 'Universe',
      sourceName: 'NASA',
      sourceUrl: 'https://www.nasa.gov/',
    }),
  });
  assert.equal(noCsrfFact.status, 403);

  // 5b. Security Hardening Checks: Malformed JSON -> 400, XSS URL rejection, Partial Settings PATCH, Password change revokes old sessions
  const badJsonRes = await fetch(`${baseUrl}/api/public/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalid-json',
  });
  assert.equal(badJsonRes.status, 400, 'Malformed JSON must return 400');

  const xssFactRes = await req('/api/admin/facts', {
    method: 'POST',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fact: 'XSS URL rejection verification test fact.',
      category: 'Universe',
      sourceName: 'NASA',
      sourceUrl: 'javascript:alert(1)',
    }),
  });
  assert.equal(xssFactRes.status, 400, 'Must reject javascript: URLs');

  const partialSettingsRes = await req('/api/admin/settings', {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      evolutionInfographicUrl: '/images/diversity-of-life-evolution.jpg',
    }),
  });
  assert.equal(partialSettingsRes.status, 200, 'Partial settings update should succeed and merge cleanly');

  // Login second session, then change password on first session -> second session must be revoked
  const secondLogin = await req('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'universefactcontrol', password: testPassword }),
  });
  assert.equal(secondLogin.status, 200);
  const secondCookie = secondLogin.headers.get('set-cookie').split(';')[0];

  const newPass = `${testPassword}!New`;
  const pwdChangeRes = await req('/api/admin/auth/profile', {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ currentPassword: testPassword, newPassword: newPass }),
  });
  assert.equal(pwdChangeRes.status, 200);

  const secondAfterPwdChange = await req('/api/admin/auth/me', {
    headers: { Cookie: secondCookie },
  });
  assert.equal(secondAfterPwdChange.status, 401, 'Changing password must revoke other active sessions');

  // Restore original testPassword for subsequent login tests
  await req('/api/admin/auth/profile', {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ currentPassword: newPass, newPassword: testPassword }),
  });

  // 6. CMS CRUD: Draft -> Public Hidden -> Publish -> Public Visible -> Delete
  const draftFact = await req('/api/admin/facts', {
    method: 'POST',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fact: 'Unique test fact: Europa has a global subsurface ocean beneath its icy crust.',
      category: 'Planets',
      sourceName: 'NASA',
      sourceUrl: 'https://science.nasa.gov/jupiter/moons/europa/',
      status: 'draft',
      featured: true,
    }),
  });
  assert.equal(draftFact.status, 201);
  const factId = draftFact.json.fact.id;

  const publicBeforePublish = await req('/api/public/facts?q=Unique%20test%20fact');
  assert.equal(publicBeforePublish.json.facts.length, 0, 'Draft fact must not be public');

  const pubFact = await req(`/api/admin/facts/${factId}`, {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fact: 'Unique test fact: Europa has a global subsurface ocean beneath its icy crust.',
      category: 'Planets',
      sourceName: 'NASA',
      sourceUrl: 'https://science.nasa.gov/jupiter/moons/europa/',
      status: 'published',
      featured: true,
    }),
  });
  assert.equal(pubFact.status, 200);

  const publicAfterPublish = await req('/api/public/facts?q=Unique%20test%20fact');
  assert.equal(publicAfterPublish.json.facts.length, 1, 'Published fact must appear on public site');

  const delFact = await req(`/api/admin/facts/${factId}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delFact.status, 200);

  // 6b. Planet update reflects on public detail endpoint
  const marsGet = await req('/api/public/planets/mars');
  assert.equal(marsGet.status, 200);
  const originalSubtitle = marsGet.json.planet.subtitle;
  const updatedPlanetRes = await req('/api/admin/planets/mars', {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...marsGet.json.planet,
      subtitle: 'Updated Mars Telemetry Subtitle',
      status: 'published',
    }),
  });
  assert.equal(updatedPlanetRes.status, 200);
  const marsAfterUpdate = await req('/api/public/planets/mars');
  assert.equal(marsAfterUpdate.json.planet.subtitle, 'Updated Mars Telemetry Subtitle');
  // Restore
  await req('/api/admin/planets/mars', {
    method: 'PUT',
    headers: {
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ...marsGet.json.planet, subtitle: originalSubtitle, status: 'published' }),
  });

  // 7. Media Upload Security (Reject fake SVG disguised as PNG, accept real PNG signature)
  const fakeForm = new FormData();
  fakeForm.append('file', new Blob(['<svg onload=alert(1)></svg>'], { type: 'image/png' }), 'evil.png');
  const badUpload = await req('/api/admin/media', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
    body: fakeForm,
  });
  assert.equal(badUpload.status, 400, 'Must reject disguised SVG payload');

  const validPngBytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
  const okForm = new FormData();
  okForm.append('file', new Blob([validPngBytes], { type: 'image/png' }), 'nebula.png');
  okForm.append('altText', 'Test Nebula');
  const okUpload = await req('/api/admin/media', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
    body: okForm,
  });
  assert.equal(okUpload.status, 201);
  const uploadedFileRes = await fetch(`${baseUrl}${okUpload.json.media.url}`);
  assert.equal(uploadedFileRes.status, 200);
  assert.equal(uploadedFileRes.headers.get('x-content-type-options'), 'nosniff');

  const delMedia = await req(`/api/admin/media/${okUpload.json.media.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delMedia.status, 200);

  // 8. Public Contact & Analytics Reflection in Admin
  const contactRes = await req('/api/public/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Ada Lovelace',
      email: 'ada@example.org',
      subject: 'Orbital Telemetry',
      message: 'Testing real database inquiry submission pipeline.',
    }),
  });
  assert.equal(contactRes.status, 201);

  const trackRes = await req('/api/public/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventType: 'pageview', path: '/planets', deviceType: 'desktop' }),
  });
  assert.equal(trackRes.status, 202);

  const adminAnalytics = await req('/api/admin/analytics?range=7d', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(adminAnalytics.status, 200);
  assert.ok(adminAnalytics.json.summary.totalPageviews >= 1);

  const adminInquiries = await req('/api/admin/inquiries', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(adminInquiries.status, 200);
  assert.equal(adminInquiries.json.inquiries.length, 1);

  // 8B. Admin CRUD -> Public Reflection for Species, Evolution, and Atlas Collections
  const adminDash = await req('/api/admin/dashboard', { headers: { Cookie: cookieHeader } });
  assert.equal(adminDash.status, 200);
  assert.ok(adminDash.json.counts.species >= 22, 'Dashboard should report seeded species count');
  assert.ok(adminDash.json.counts.evolutionEpochs >= 8, 'Dashboard should report seeded evolution epoch count');
  assert.ok(adminDash.json.counts.atlasItems >= 20, 'Dashboard should report seeded atlas item count');

  // Species CRUD -> Public reflection
  const createSp = await req('/api/admin/species', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      commonName: 'Snow Leopard',
      scientificName: 'Panthera uncia',
      category: 'Mammals',
      tags: ['Endangered'],
      shortFact: 'High-altitude mountain felid using its long tail for balance and warmth.',
      description: 'Snow leopards inhabit alpine rocky ranges across Central and South Asia.',
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Mammalia',
        order: 'Carnivora',
        family: 'Felidae',
        genus: 'Panthera',
        species: 'Panthera uncia',
      },
      physical: { averageSize: '1.0–1.3 m', maxSize: '1.5 m', averageWeight: '32–52 kg', maxWeight: '55 kg', lifespan: '15–18 years', bodyStructure: 'Stocky mountain felid', coloration: 'Smoky gray spotted coat', sexualDimorphism: 'Males slightly larger', adaptations: ['Wide fur-lined paws'] },
      senses: {
        vision: { status: 'Documented', summary: 'Tapetum lucidum twilight vision' },
        hearing: { status: 'Documented', summary: 'Rounded small pinnae' },
        smell: { status: 'Documented', summary: 'Flehmen scent tracking' },
        taste: { status: 'Documented', summary: 'Carnivore taste profile' },
        touch: { status: 'Documented', summary: 'Sensitive vibrissae' },
        specializedSenses: [],
      },
      specialAbilities: { locomotion: 'Quadrupedal', topSpeed: '64 km/h', camouflageOrMimicry: 'Alpine rock camouflage', regeneration: 'None', venomOrToxin: 'None', defenseMechanisms: 'Agility', huntingOrFeedingStrategy: 'Ambush predator', communication: 'Chuffing and scent marks', intelligence: 'High spatial memory', uniqueAdaptations: [] },
      habitat: { ecosystems: ['Alpine'], continents: ['Asia'], countriesOrRegions: ['Himalayas'], climate: 'Cold alpine', ecologicalRole: 'Apex mountain predator', distributionSummary: 'Central Asian mountains' },
      dietAndBehavior: { feedingType: 'Carnivore', foodSources: ['Blue sheep', 'Ibex'], foragingBehavior: 'Crepuscular ambush', predatorsAndThreats: ['Human conflict'], socialStructure: 'Solitary', reproductionAndLifecycle: '2–3 cubs', migrationAndSeasonality: 'Seasonal elevation shift' },
      conservation: { status: 'Vulnerable', code: 'VU', populationEstimate: '2,710–3,386 mature individuals', estimateYear: '2016', populationSource: 'IUCN Red List', threats: ['Poaching'], habitatAndClimateImpact: 'Warming treeline', conservationEfforts: 'Protected corridors' },
      status: 'published',
    }),
  });
  assert.equal(createSp.status, 201, `Create species failed: ${JSON.stringify(createSp.json)}`);
  const createdSpSlug = createSp.json.species.slug;
  const pubSp = await req(`/api/public/species/${createdSpSlug}`);
  assert.equal(pubSp.status, 200);
  const unpubSp = await req(`/api/admin/species/${createSp.json.species.id}`, {
    method: 'PUT',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...createSp.json.species, status: 'draft' }),
  });
  assert.equal(unpubSp.status, 200);
  const pubSpHidden = await req(`/api/public/species/${createdSpSlug}`);
  assert.equal(pubSpHidden.status, 404, 'Draft species must not be visible publicly');
  const delSp = await req(`/api/admin/species/${createSp.json.species.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delSp.status, 200);

  // Evolution Epoch CRUD -> Public reflection
  const createEv = await req('/api/admin/evolution', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sortOrder: 99,
      era: 'Ediacaran Period',
      timeAgo: '635 – 538 MYA',
      title: 'Ediacaran Biota Radiation',
      domain: 'Multicellular',
      summary: 'Soft-bodied frond-like and quilted multicellular organisms diversified across shallow seas before the Cambrian.',
      milestone: 'Earliest large complex macroscopic body fossils.',
      keyEvidence: 'Mistaken Point (Newfoundland) and Ediacara Hills fossil beds.',
      atmosphereState: 'Neoproterozoic post-glacial oxygenated oceans.',
      status: 'published',
    }),
  });
  assert.equal(createEv.status, 201);
  const pubEv = await req('/api/public/evolution');
  assert.equal(pubEv.status, 200);
  assert.ok(pubEv.json.epochs.some((e) => e.id === createEv.json.epoch.id));
  const delEv = await req(`/api/admin/evolution/${createEv.json.epoch.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delEv.status, 200);

  // Atlas Item CRUD -> Public reflection (Moons/Nebulae/Black Holes/Timeline)
  const createAt = await req('/api/admin/atlas', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      itemType: 'moon',
      title: 'Charon E2E Moon',
      subtitle: 'Pluto',
      category: 'Pluto',
      description: 'Largest natural satellite of the dwarf planet Pluto, imaged closely by New Horizons.',
      image: '',
      metadata: { parentPlanet: 'Pluto', diameter: '1,212 km', orbitalPeriod: '6.39 days', distanceFromParent: '19,591 km', keyDiscovery: 'Mordor Macula tholin cap' },
      sources: [{ name: 'NASA New Horizons', url: 'https://science.nasa.gov/dwarf-planets/pluto/moons/' }],
      sortOrder: 99,
      status: 'published',
    }),
  });
  assert.equal(createAt.status, 201);
  const pubAt = await req('/api/public/atlas?type=moon');
  assert.equal(pubAt.status, 200);
  assert.ok(pubAt.json.items.some((i) => i.id === createAt.json.item.id));
  const delAt = await req(`/api/admin/atlas/${createAt.json.item.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delAt.status, 200);

  // 8b. Evolution of Everything Admin CRUD, Draft Visibility Guard, Publish & Analytics
  const unauthEvoCreate = await req('/api/admin/evolution/chapters', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Unauthorized Chapter' }),
  });
  assert.equal(unauthEvoCreate.status, 401);

  const erasAdmin = await req('/api/admin/evolution/eras', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(erasAdmin.status, 200);
  assert.equal(erasAdmin.json.eras.length, 10, 'Expected 10 seeded major eras');

  const publicHubCheck = await req('/api/public/evolution-of-everything/overview');
  assert.equal(publicHubCheck.status, 200);
  assert.equal(publicHubCheck.json.chapters.length, 100, 'Expected 100 seeded published Evolution chapters');

  const listAdminChaps = await req('/api/admin/evolution/chapters', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(listAdminChaps.status, 200);
  assert.equal(listAdminChaps.json.chapters.length, 100);
  const seededCh68 = listAdminChaps.json.chapters.find((c) => c.chapterNumber === 68);
  assert.ok(seededCh68, 'Seeded Chapter 68 must exist');

  // Duplicate chapterNumber must return 409 Conflict
  const dupChapRes = await req('/api/admin/evolution/chapters', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({
      eraId: 'era-07-human-evolution',
      chapterNumber: 68,
      sortOrder: 68,
      title: 'Duplicate Chapter 68 Test',
      introduction: 'Should fail with 409',
      status: 'draft',
    }),
  });
  assert.equal(dupChapRes.status, 409, 'Duplicate chapterNumber must be rejected with 409');

  // Out-of-range chapterNumber (101) must return 400
  const overMaxRes = await req('/api/admin/evolution/chapters', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({
      eraId: 'era-10-modern-beyond',
      chapterNumber: 101,
      sortOrder: 101,
      title: 'Out of Range Chapter 101',
      introduction: 'Should fail validation',
      status: 'draft',
    }),
  });
  assert.equal(overMaxRes.status, 400, 'Chapter number > 100 must be rejected');

  // Free slot 68 inside temp test DB to verify draft isolation & publish lifecycle
  const delSeeded68 = await req(`/api/admin/evolution/chapters/${seededCh68.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delSeeded68.status, 200);

  const createDraftChap = await req('/api/admin/evolution/chapters', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieHeader,
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({
      eraId: 'era-07-human-evolution',
      chapterNumber: 68,
      sortOrder: 68,
      title: 'E2E Test Chapter 68 Draft',
      subtitle: 'Testing draft isolation & publish transition',
      shortDescription: 'Draft verification chapter',
      timePeriod: '~60,000 Years Ago',
      introduction: 'Scientific draft introduction for E2E verification.',
      blocks: [
        { type: 'paragraph', sortOrder: 1, text: 'Draft body paragraph verified cleanly.' },
      ],
      references: [
        { title: 'Smithsonian Human Origins', source: 'Smithsonian', url: 'https://humanorigins.si.edu/', evidenceType: 'synthesis' },
      ],
      quiz: [
        { question: 'Test question?', options: ['Yes', 'No'], correctIndex: 0, explanation: 'Correct.' },
      ],
      status: 'draft',
    }),
  });
  assert.equal(createDraftChap.status, 201);
  const draftSlug = createDraftChap.json.chapter.slug;

  // Draft must NOT appear publicly
  const publicDraftCheck = await req(`/api/public/evolution-of-everything/chapters/${draftSlug}`);
  assert.equal(publicDraftCheck.status, 404, 'Draft chapter must not be publicly readable');

  // Admin can still preview/fetch draft chapter
  const adminDraftCheck = await req(`/api/admin/evolution/chapters/${createDraftChap.json.chapter.id}`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(adminDraftCheck.status, 200);
  assert.equal(adminDraftCheck.json.chapter.blocks.length, 1);

  // Publish chapter -> immediately visible on public API
  const publishChap = await req(`/api/admin/evolution/chapters/${createDraftChap.json.chapter.id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
    body: JSON.stringify({ status: 'published' }),
  });
  assert.equal(publishChap.status, 200);

  const publicPublishedCheck = await req(`/api/public/evolution-of-everything/chapters/${draftSlug}`);
  assert.equal(publicPublishedCheck.status, 200);
  assert.equal(publicPublishedCheck.json.chapter.title, 'E2E Test Chapter 68 Draft');

  const delTestChap = await req(`/api/admin/evolution/chapters/${createDraftChap.json.chapter.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(delTestChap.status, 200);

  const evoAnalytics = await req('/api/admin/evolution/analytics', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(evoAnalytics.status, 200);
  assert.equal(evoAnalytics.json.summary.totalChapters, 99);

  // 9. Logout invalidates session
  const logoutRes = await req('/api/admin/auth/logout', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'X-CSRF-Token': csrfToken },
  });
  assert.equal(logoutRes.status, 200);

  const meAfterLogout = await req('/api/admin/auth/me', {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(meAfterLogout.status, 401);

  // 10. Brute-force Lockout after 5 failed attempts
  for (let i = 0; i < 4; i++) {
    await req('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: 'imbhuvi@gmail.com', password: 'bad' }),
    });
  }
  const lockedRes = await req('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'imbhuvi@gmail.com', password: testPassword }),
  });
  assert.equal(lockedRes.status, 429, 'Expected lockout after 5 failed login attempts');
  assert.ok(lockedRes.headers.get('retry-after'), 'Expected Retry-After header on 429 lockout');

  // 11. Species Explorer Catalog & Detail Endpoints
  const speciesList = await req('/api/public/species?limit=50');
  assert.equal(speciesList.status, 200);
  assert.ok(speciesList.json.total >= 20, 'Expected full curated species catalog');
  for (const cat of [
    'Mammals',
    'Birds',
    'Reptiles',
    'Amphibians',
    'Fish',
    'Insects',
    'Arachnids',
    'Marine Animals',
    'Plants',
    'Fungi',
    'Microorganisms',
  ]) {
    assert.ok((speciesList.json.categoryCounts[cat] || 0) >= 1, `Expected category coverage for ${cat}`);
  }

  const speciesFilter = await req('/api/public/species?category=Birds&q=Golden');
  assert.equal(speciesFilter.status, 200);
  assert.ok(speciesFilter.json.items.some((s) => s.slug === 'golden-eagle'));

  const randSp = await req('/api/public/species/random?exclude=tiger');
  assert.equal(randSp.status, 200);
  assert.ok(randSp.json.species?.slug && randSp.json.species.slug !== 'tiger');

  for (const slug of ['tiger', 'blue-whale', 'golden-eagle']) {
    const detail = await req(`/api/public/species/${slug}`);
    assert.equal(detail.status, 200);
    assert.ok(detail.json.species.taxonomy.kingdom);
    assert.ok(detail.json.species.amazingFacts.length >= 5);
  }

  const missingSp = await req('/api/public/species/nonexistent-organism');
  assert.equal(missingSp.status, 404);

  const searchSpecies = await req('/api/public/search?q=Tiger');
  assert.equal(searchSpecies.status, 200);
  assert.ok(
    searchSpecies.json.groups.some((g) => g.items.some((i) => i.path === '/species/tiger')),
    'Expected global search to match Tiger',
  );

  // 12. Evolution of Everything Public Experience (Overview, Ch. 67, Tracking, Bookmarks, Search)
  const evoOverview = await req('/api/public/evolution-of-everything/overview');
  assert.equal(evoOverview.status, 200);
  assert.equal(evoOverview.json.eras.length, 10, 'Expected 10 published eras');
  assert.ok(evoOverview.json.chapters.length >= 31, 'Expected 31+ seeded chapters');

  const ch67 = await req('/api/public/evolution-of-everything/chapters/emergence-of-homo-sapiens');
  assert.equal(ch67.status, 200);
  assert.equal(ch67.json.chapter.chapterNumber, 67);
  assert.ok(ch67.json.chapter.blocks.length >= 4);
  assert.ok(ch67.json.chapter.quiz.length >= 3);
  assert.ok(ch67.json.prevChapter && ch67.json.nextChapter);

  const evoTrackRes = await req('/api/public/evolution-of-everything/chapters/emergence-of-homo-sapiens/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'view' }),
  });
  assert.equal(evoTrackRes.status, 200);

  const searchCh67 = await req('/api/public/search?q=Homo%20sapiens');
  assert.equal(searchCh67.status, 200);
  assert.ok(
    searchCh67.json.groups.some((g) => g.items.some((i) => i.path === '/evolution-of-everything/emergence-of-homo-sapiens')),
    'Expected global search to index Ch. 67 Homo sapiens',
  );

  console.log('ALL_E2E_AND_SECURITY_TESTS_PASSED');
} finally {
  server.close();
  closeDatabase();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
