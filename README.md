# بوابة الآليات المتحدة المحدودة — النظام الداخلي (MGU) · v1.4

Live: https://mgu-system.sites.tab.bot/  (site `mgu-system`)

## What it is
A Cloudflare Worker (`site/_worker.js`) serving a vanilla-JS PWA (`site/index.html`, `app.js`, `styles.css`) with:
- D1 database bound as `DB` (tables are created automatically on first request — see SCHEMA in `_worker.js`).
- R2 bucket bound as `FILES` (receipt photos, PDFs, signatures).
- Declared in `site/tab-site.json`.

## Security
- First visit = setup screen that creates the admin (no default password). PBKDF2-SHA256 (100k) password hashes, random session token stored hashed, `__Host-mgu` HttpOnly + Secure + SameSite=Strict cookie (14 days).
- All writes need header `x-mgu: 1` and same origin. 8 wrong passwords lock the account for 15 minutes.
- Roles enforced in the Worker: admin / accountant / driver / maintenance. A driver only reads his own employee record, vehicle, ledger (if enabled in settings), maintenance; anything else answers 403.
- Financial rows (ledger, opex) are never deleted: void with a reason; admin can restore. Employees/vehicles/maintenance/contacts are archived with a reason.
- Every create/edit/archive/void/restore/attachment/settings change writes `audit` (who, when, before/after JSON).

## Monthly ledger «الملخص المالي الشهري»
Per employee per month: invoice lines (count × price) in `ledger_month`. Rule (settings, editable divisors):
حصة السائق = (عدد الفواتير × السعر) ÷ 3 ; الصافي = حصة السائق − (إجمالي الديزل ÷ 3) − إجمالي السلف − المصاريف الأخرى.
Diesel = expense entries with category `fuel`. الصافي stays blank until the admin ticks «اعتماد القاعدة» in Settings.

## Updating (standing rule for every release)
1. `site/app.js`: add an entry at the TOP of `CL` and set `APP_VERSION`.
2. `site/sw.js`: bump `const V='mgu-v1-2'`.
3. `site/index.html`: bump `?v=` on app.js / styles.css (and the same strings in sw.js SHELL).
4. Publish: `node /home/user/tab/publish-cli.mjs site.publish '{"slug":"mgu-system","source_dir":".../site"}'` (bundle ≈0.5 MB, under the 1.3 MB single-upload size).
Users see «🎉 تحديث جديد متوفر — حدّث الآن», then the «ما الجديد» popup once.

## Backup
Settings → «نسخة احتياطية JSON» (all tables, no password hashes) and «تصدير كل الجداول Excel». Attachments stay in R2; the JSON lists their metadata.

## Tests
`node --test test/site.test.mjs` (static checks). The end-to-end browser run used for v1.0 was done on a separate test deployment with its own stores; the live database was never written to.


## v1.1 (23 Oct 2026)
- **Migration (additive, runs automatically on the first request, idempotent):** `ALTER TABLE … ADD COLUMN` only for columns that are missing (employees: iqama/licence/passport/other-doc numbers + expiry dates; opex.employee_id; sessions.remember/last_seen/ua; users.prefs), `CREATE TABLE IF NOT EXISTS migrations`, extra indexes. One-time row `migrations.id='1.1-net-approved'` sets `settings.net_confirmed='on'` and `driver_sees_net='off'` (audited as action `migrate`). No row is deleted or rewritten.
- **Driver privacy (server-enforced):** drivers get only `driver_sees_ledger`, `driver_sees_net`, `expiry_days` from settings; `/api/ledger-month` is 403 for drivers; `/api/me` returns no invoice lines; with «إظهار الصافي للسائق» on, only `net_by_month[{month, net_cents}]`.
- **Sessions:** cookie `__Host-mgu` is now `SameSite=Lax`; «تذكرني» = 1-year (365-day) sliding session (renewed every 6 h of use); unchecked = browser-session cookie (12 h server cap). v1.0 sessions are kept and upgraded on first use. Admin → user → «الأجهزة المسجّل دخولها» lists/ends sessions.
- **New endpoints:** `/api/suggest`, `/api/search`, `/api/notifications`, `/api/restore` (admin; `apply:false` preview, `apply:true` merge — adds only rows whose id is free, never overwrites, skips children whose parent differs; users/settings/sessions untouched), `/api/me/prefs` (theme), `/api/users/:id/sessions`.
- **Worker init** no longer shares one promise across requests (a cancelled request could leave it pending and hang the isolate).
- **UI:** grouped sidebar (collapsible) / phone drawer + bottom bar + «إضافة سريعة» sheet (سلفة، مصروف، ديزل، صيانة، فاتورة شهرية، مصروف تشغيلي، بلاغ), global driver/date filter (localStorage `mgu-gf`), 8 themes via CSS variables (`html[data-theme]`), charts (SVG), notifications centre, global search, PWA install button, login form for password managers.
- The service worker no longer reloads the page on the very first install (only on updates).


## v1.2 (23 Oct 2026) — send the account by WhatsApp
- **Migration (additive, idempotent, automatic):** `users.must_change INTEGER`, `users.phone TEXT` (ADD COLUMN only when missing); `CREATE TABLE IF NOT EXISTS activations (token_hash PK, user_id, created_at, expires_at, used_at, revoked_at, created_by)` + index. No row is changed; existing users keep their passwords (`must_change` stays NULL = not forced).
- **Activation link:** `POST /api/users` (admin) — the password is now optional. Without it the account gets an unusable random hash; with it, it is a temporary password (`must_change=1`). Either way the answer carries `activation {token, expires_at}`: a random 32-byte token (base64url), stored only as SHA-256, valid 7 days (`ACT_DAYS`). `POST /api/users/:id/activation` (admin) issues a new one and revokes every earlier unused link. Both are audited (`activation_link`, no token in the log).
- **Public:** `GET /api/activate?t=` reads only (username, name, role) — WhatsApp link previews never consume it; `POST /api/activate {t,password}` consumes it atomically (`UPDATE … WHERE used_at IS NULL AND revoked_at IS NULL AND expires_at>now`), sets the password, clears `must_change`, revokes the user's other open links, ends old sessions and logs in with a 365-day «تذكرني» session. Used/revoked/expired → 410 with an Arabic reason.
- **Temporary password:** set by the admin on create or edit (for another user) → `must_change=1`; the server answers 403 to everything except `/api/state`, `/api/logout`, `/api/me/password` until it is changed (the new password must differ). The app shows a forced change screen.
- **Pages:** `/activate` (`activate.html` + `aux.js`) and `/help` (`help.html`, driver `#driver` and staff `#staff`), served as static assets, no login. `sw.js` returns early for `/api/`, `/activate*`, `/help*`, `aux.js` (network only, never intercepted or cached).
- **UI:** after creating a user a share sheet with the green «📲 إرسال الحساب عبر واتساب» (`https://wa.me/<9665…>?text=…`; 05xxxxxxxx → 9665xxxxxxxx; no mobile → `https://wa.me/?text=…`), «نسخ الرسالة», «نسخ الرابط فقط» and a preview. Users list: status badges and «إعادة إرسال» per row. Mobile comes from the user's own «جوال الواتساب» field or the linked employee's phone. Sidebar «المساعدة ← الشرح المصوّر».


## v1.3 (24 Oct 2026) — كشف الحساب PDF، التوقيع بالإصبع، رفع المصروف من السائق، النسخ اليومي
- **Migration (additive, idempotent, automatic):** ledger ADD COLUMN `sig_at, sig_user_id, sig_user_name, sig_ua, sig_hash, sig_mode, sig_cleared_at, src_request_id` (only when missing); `CREATE TABLE IF NOT EXISTS statements, expense_requests, sys_state` + indexes. No existing row is changed.
- **Statement PDF:** `v13.js` draws the A4 page(s) on a canvas (the browser shapes the Arabic with Tajawal), encodes each page as JPEG and wraps them in a small PDF (pages are images: text is not selectable). `GET /api/statement-data` (driver: own only) returns only entries + totals, plus الصافي only when «إظهار الصافي للسائق» is on — never the rule/divisors. `POST /api/statements?employee_id&month` (staff, body = PDF) stores `statements/<eid>/<month>/<uuid>.pdf` in R2; the same month keeps its token (link) while valid; 30 days; `POST /api/statements/:id/revoke`. Public `GET /s/<token>` serves the PDF (410 when revoked/expired). `GET /api/statements/:id/pdf` (driver: own only, else 403).
- **Signatures:** `POST /api/ledger/:id/sign` and `POST /api/statements/:id/sign` (PNG body; driver on his own; admin/accountant = «توقيع السائق الآن» handed mode). Stores the PNG in R2 (ledger: as attachment kind `signature`, so the existing التوقيع column/print shows it), time, user, user-agent, SHA-256 of the content. Editing a signed ledger entry moves the signature to kind `signature_old`, clears the columns, sets `sig_cleared_at` and writes audit `sig_cleared`. A statement whose entries changed after signing shows «يحتاج توقيع جديد» (hash mismatch).
- **Expense requests:** `POST /api/expense-requests` (driver only, own employee), `POST /api/expense-requests/:id/photo` (owner, pending only), `GET` (driver: own only), `/approve {amount}` → normal ledger expense (category fuel for ديزل) + the photo as a receipt attachment, `/reject {reason}`. Pending rows are not ledger rows, so they never count in totals. Bell notifications + dashboard card + «طلبات المصروفات» page.
- **Daily backup:** the hosting has no cron trigger for dynamic sites, so it is lazy: the first authenticated `/api` request of each Riyadh day claims the day in `sys_state` and runs the backup in `ctx.waitUntil`. Stored as `backups/YYYY-MM-DD.json` (same JSON as «نسخة احتياطية JSON», accepted by the restore). Objects older than 30 days are deleted. Admin: `GET /api/backups`, `GET /api/backups/:day`, `POST /api/backups/run`. Settings → «النسخ الاحتياطي اليومي التلقائي» (list, تحميل, استرجاع with the merge-safe preview, warning after 2 days without a backup).
- sw.js never touches `/api/`, `/s/`, `/activate`, `/help`.
