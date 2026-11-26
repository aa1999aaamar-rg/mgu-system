import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
const S = new URL('../site/', import.meta.url);
const read = f => fs.readFileSync(new URL(f, S), 'utf8');
test('index: RTL Arabic, viewport, manifest, CSP', () => { const h = read('index.html'); assert.match(h, /<html lang="ar" dir="rtl">/); assert.match(h, /name="viewport"/); assert.match(h, /manifest\.webmanifest/); assert.match(h, /Content-Security-Policy/); assert.match(h, /بوابة الآليات المتحدة المحدودة/); });
test('app: version, changelog, credit, no inline handlers', () => { const a = read('app.js'); assert.match(a, /var APP_VERSION = '1\.3'/); assert.match(a, /var CL = \[/); assert.match(a, /صُنع بواسطة/); assert.doesNotMatch(a, /on(click|submit|change)="/); });
test('sw: versioned cache, never caches /api/', () => { const s = read('sw.js'); assert.match(s, /const V = 'mgu-v1-3'/); assert.match(s, /startsWith\('\/api\/'\)\) return/); });
test('worker: D1 + R2 bindings, server-side roles, no hard delete of financial rows', () => { const w = read('_worker.js'); const d = JSON.parse(read('tab-site.json')); assert.deepEqual(d.bindings.map(b => b.type).sort(), ['d1', 'r2']); assert.match(w, /PBKDF2/); assert.match(w, /HttpOnly/); assert.doesNotMatch(w, /DELETE FROM (ledger|opex)\b/); });
test('local assets exist', () => { for (const f of ['styles.css', 'fonts/tajawal-regular.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'manifest.webmanifest']) assert.ok(fs.existsSync(new URL(f, S)), f); });
test('v1.1: additive migration only, driver redaction, no shared init promise', () => { const w = read('_worker.js'); assert.match(w, /ALTER TABLE \$\{t\} ADD COLUMN/); assert.doesNotMatch(w, /DROP TABLE|DELETE FROM (employees|vehicles|ledger|opex|maintenance|contacts|users)\b/); assert.match(w, /DRIVER_SETTINGS/); assert.match(w, /let ready = false/); });

test('v1.2: activation links hashed + single use, no password in the WhatsApp text, SW skips /activate and /help', () => {
  const w = read('_worker.js'), a = read('app.js'), s = read('sw.js'), x = read('aux.js');
  assert.match(w, /CREATE TABLE IF NOT EXISTS activations/);
  assert.match(w, /sha256\(tok\)/);
  assert.match(w, /used_at IS NULL AND revoked_at IS NULL AND expires_at>\?/);
  assert.match(w, /UPDATE activations SET revoked_at=\? WHERE user_id=\?/);
  assert.match(w, /must_change/);
  assert.doesNotMatch(w, /DROP TABLE|DELETE FROM users|DELETE FROM ledger/);
  assert.match(a, /function waMessage/);
  assert.doesNotMatch(a.slice(a.indexOf('function waMessage'), a.indexOf('function waURL')), /password/);
  assert.match(s, /\/activate/); assert.match(s, /\/help/);
  assert.match(x, /new-password|activate/);
  for (const f of ['site/activate.html', 'site/help.html']) { const h = read(f.replace('site/','')); assert.match(h, /dir="rtl"/); assert.match(h, /صُنع بواسطة/); assert.doesNotMatch(h, /<script>[^<]/); }
});

test('v1.3: statements/signatures/expense requests/daily backup present; SW skips /s/', () => {
  const w = read('_worker.js'), sw = read('sw.js'), v = read('v13.js');
  assert.match(w, /CREATE TABLE IF NOT EXISTS statements/); assert.match(w, /CREATE TABLE IF NOT EXISTS expense_requests/);
  assert.match(w, /maybeDailyBackup/); assert.match(w, /backups\/\$\{day\}\.json/); assert.match(w, /sig_cleared/);
  assert.match(sw, /startsWith\('\/s\/'\)\) return/); assert.match(v, /function jpegPdf/); assert.doesNotMatch(v, /ruleText|share_divisor/);
});
