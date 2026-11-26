// MGU internal system — Worker API (D1: DB, R2: FILES, static assets: ASSETS)
const APP_VERSION = '1.4';
const ACT_DAYS = 7;            // v1.2: activation link validity (single use)
const enc = new TextEncoder();
const ROLES = ['admin', 'accountant', 'driver', 'maintenance'];
const ITER = 100000;
const SESSION_DAYS = 365;       // «تذكرني»: one year, sliding (عمار asked for «سنة»)
const SHORT_SESSION_HOURS = 12; // without «تذكرني»: browser-session cookie, 12 h server-side cap

const SCHEMA = [
`CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL, role TEXT NOT NULL, employee_id INTEGER, pw_hash TEXT NOT NULL, pw_salt TEXT NOT NULL, pw_iter INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, fails INTEGER NOT NULL DEFAULT 0, locked_until TEXT, last_login TEXT, created_at TEXT NOT NULL, created_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at TEXT NOT NULL, expires_at TEXT NOT NULL)`,
`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`,
`CREATE TABLE IF NOT EXISTS employees (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_no TEXT, full_name TEXT NOT NULL, phone TEXT, job_title TEXT, hire_date TEXT, status TEXT, vehicle_id INTEGER, notes TEXT, archived INTEGER NOT NULL DEFAULT 0, archive_reason TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS vehicles (id INTEGER PRIMARY KEY AUTOINCREMENT, internal_no TEXT NOT NULL, plate TEXT, kind TEXT, category TEXT, make TEXT, model TEXT, year TEXT, driver_id INTEGER, insurance_no TEXT, insurance_exp TEXT, registration_no TEXT, registration_exp TEXT, inspection_exp TEXT, other_doc TEXT, other_doc_exp TEXT, notes TEXT, archived INTEGER NOT NULL DEFAULT 0, archive_reason TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS ledger (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, date TEXT NOT NULL, type TEXT NOT NULL, description TEXT NOT NULL, amount_cents INTEGER NOT NULL, payment_method TEXT, recipient_name TEXT, settle_dir INTEGER, category TEXT, vehicle_id INTEGER, notes TEXT, recorded_by INTEGER, recorded_by_name TEXT, voided INTEGER NOT NULL DEFAULT 0, void_reason TEXT, voided_by INTEGER, voided_at TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS opex (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL, amount_cents INTEGER NOT NULL, payment_method TEXT, reference TEXT, vehicle_id INTEGER, notes TEXT, recorded_by INTEGER, recorded_by_name TEXT, voided INTEGER NOT NULL DEFAULT 0, void_reason TEXT, voided_by INTEGER, voided_at TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS maintenance (id INTEGER PRIMARY KEY AUTOINCREMENT, person_name TEXT NOT NULL, employee_id INTEGER, date TEXT NOT NULL, vehicle_id INTEGER, vehicle_text TEXT, notes TEXT, entered_by INTEGER, entered_by_name TEXT, archived INTEGER NOT NULL DEFAULT 0, archive_reason TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS maintenance_items (id INTEGER PRIMARY KEY AUTOINCREMENT, maintenance_id INTEGER NOT NULL, pos INTEGER NOT NULL, item TEXT NOT NULL, qty TEXT)`,
`CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, person_name TEXT NOT NULL, phone TEXT, info_type TEXT, vehicle_id INTEGER, employee_id INTEGER, description TEXT, notes TEXT, source TEXT, recorded_by INTEGER, recorded_by_name TEXT, archived INTEGER NOT NULL DEFAULT 0, archive_reason TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
`CREATE TABLE IF NOT EXISTS attachments (id INTEGER PRIMARY KEY AUTOINCREMENT, entity TEXT NOT NULL, entity_id INTEGER NOT NULL, kind TEXT, r2_key TEXT NOT NULL, filename TEXT, mime TEXT, size INTEGER, uploaded_by INTEGER, uploaded_by_name TEXT, created_at TEXT)`,
`CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, user_id INTEGER, username TEXT, user_name TEXT, action TEXT NOT NULL, entity TEXT, entity_id INTEGER, summary TEXT, before_json TEXT, after_json TEXT)`,
`CREATE TABLE IF NOT EXISTS ledger_month (employee_id INTEGER NOT NULL, month TEXT NOT NULL, lines TEXT, notes TEXT, updated_at TEXT, updated_by INTEGER, updated_by_name TEXT, PRIMARY KEY (employee_id, month))`,
`CREATE INDEX IF NOT EXISTS ix_ledger_emp ON ledger(employee_id, date)`,
`CREATE INDEX IF NOT EXISTS ix_mi ON maintenance_items(maintenance_id)`,
`CREATE INDEX IF NOT EXISTS ix_audit ON audit(entity, entity_id)`,
`CREATE INDEX IF NOT EXISTS ix_att ON attachments(entity, entity_id)`,
];

// ---------- v1.1 additive migrations (safe on a live v1.0 database: ADD COLUMN only when missing, CREATE IF NOT EXISTS) ----------
const ADD_COLS = {
  employees: [['nationality', 'TEXT'], ['iqama_no', 'TEXT'], ['iqama_exp', 'TEXT'], ['license_no', 'TEXT'], ['license_exp', 'TEXT'], ['passport_no', 'TEXT'], ['passport_exp', 'TEXT'], ['emp_other_doc', 'TEXT'], ['emp_other_doc_exp', 'TEXT']],
  opex: [['employee_id', 'INTEGER'], ['receipt_no', 'TEXT']],
  sessions: [['remember', 'INTEGER'], ['last_seen', 'TEXT'], ['ua', 'TEXT']],
  users: [['prefs', 'TEXT'], ['must_change', 'INTEGER'], ['phone', 'TEXT']],
  // v1.3: finger signature metadata on ledger entries + link to the driver's expense request it came from
  // v1.4: Excel-matching fields (additive only)
  vehicles: [['chassis_no', 'TEXT'], ['veh_status', 'TEXT']],
  ledger: [['liters', 'TEXT'], ['station', 'TEXT'], ['receipt_no', 'TEXT'], ['approved_by', 'TEXT'], ['sig_at', 'TEXT'], ['sig_user_id', 'INTEGER'], ['sig_user_name', 'TEXT'], ['sig_ua', 'TEXT'], ['sig_hash', 'TEXT'], ['sig_mode', 'TEXT'], ['sig_cleared_at', 'TEXT'], ['src_request_id', 'INTEGER']],
};
const SCHEMA_11 = [
  `CREATE TABLE IF NOT EXISTS migrations (id TEXT PRIMARY KEY, at TEXT NOT NULL, note TEXT)`,
  `CREATE INDEX IF NOT EXISTS ix_opex_emp ON opex(employee_id, date)`,
  `CREATE INDEX IF NOT EXISTS ix_maint_emp ON maintenance(employee_id, date)`,
  `CREATE INDEX IF NOT EXISTS ix_contacts_src ON contacts(source, employee_id)`,
  `CREATE INDEX IF NOT EXISTS ix_sessions_user ON sessions(user_id)`,
  // v1.2: single-use activation links (only the SHA-256 of the token is stored)
  `CREATE TABLE IF NOT EXISTS activations (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at TEXT NOT NULL, expires_at TEXT NOT NULL, used_at TEXT, revoked_at TEXT, created_by INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ix_act_user ON activations(user_id)`,
  // v1.3: monthly statements (PDF in R2 behind /s/<token>), driver expense requests (pending approval), small system state (daily backup)
  `CREATE TABLE IF NOT EXISTS statements (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, month TEXT NOT NULL, token TEXT NOT NULL UNIQUE, r2_key TEXT, size INTEGER, content_hash TEXT, show_net INTEGER, created_at TEXT NOT NULL, created_by INTEGER, created_by_name TEXT, pdf_at TEXT, expires_at TEXT NOT NULL, revoked_at TEXT, revoked_by_name TEXT, sig_key TEXT, sig_at TEXT, sig_user_id INTEGER, sig_user_name TEXT, sig_ua TEXT, sig_hash TEXT, sig_mode TEXT)`,
  `CREATE INDEX IF NOT EXISTS ix_stmt_emp ON statements(employee_id, month)`,
  `CREATE TABLE IF NOT EXISTS expense_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, user_id INTEGER NOT NULL, user_name TEXT, date TEXT NOT NULL, kind TEXT NOT NULL, description TEXT NOT NULL, amount_cents INTEGER NOT NULL, photo_key TEXT, photo_mime TEXT, photo_size INTEGER, status TEXT NOT NULL DEFAULT 'pending', reason TEXT, approved_amount_cents INTEGER, decided_at TEXT, decided_by INTEGER, decided_by_name TEXT, ledger_id INTEGER, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS ix_expreq ON expense_requests(status, employee_id)`,
  `CREATE TABLE IF NOT EXISTS sys_state (key TEXT PRIMARY KEY, value TEXT, at TEXT)`,
  // v1.4: customers, individual trips, chart of accounts, journal entries (double entry)
  `CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT, contact_person TEXT, city TEXT, vat_no TEXT, default_price_cents INTEGER, notes TEXT, archived INTEGER NOT NULL DEFAULT 0, archive_reason TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
  `CREATE TABLE IF NOT EXISTS trips (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, invoice_no TEXT, employee_id INTEGER NOT NULL, vehicle_id INTEGER, customer_id INTEGER, from_place TEXT, to_place TEXT, equipment TEXT, price_cents INTEGER NOT NULL, pay_status TEXT, notes TEXT, recorded_by INTEGER, recorded_by_name TEXT, voided INTEGER NOT NULL DEFAULT 0, void_reason TEXT, voided_by INTEGER, voided_at TEXT, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ix_trips_emp ON trips(employee_id, date)`,
  `CREATE INDEX IF NOT EXISTS ix_trips_date ON trips(date)`,
  `CREATE TABLE IF NOT EXISTS accounts (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, name TEXT NOT NULL, acc_type TEXT, nature TEXT, archived INTEGER NOT NULL DEFAULT 0, created_at TEXT, created_by INTEGER, updated_at TEXT, updated_by INTEGER)`,
  `CREATE TABLE IF NOT EXISTS journal (id INTEGER PRIMARY KEY AUTOINCREMENT, entry_no INTEGER NOT NULL, date TEXT NOT NULL, description TEXT NOT NULL, ref TEXT, doc_no TEXT, auto INTEGER NOT NULL DEFAULT 0, src_entity TEXT, src_id INTEGER, voided INTEGER NOT NULL DEFAULT 0, void_reason TEXT, voided_by INTEGER, voided_at TEXT, created_at TEXT, created_by INTEGER, created_by_name TEXT, updated_at TEXT, updated_by INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ix_journal_date ON journal(date)`,
  `CREATE INDEX IF NOT EXISTS ix_journal_src ON journal(src_entity, src_id)`,
  `CREATE TABLE IF NOT EXISTS journal_lines (id INTEGER PRIMARY KEY AUTOINCREMENT, journal_id INTEGER NOT NULL, pos INTEGER NOT NULL, account_code TEXT NOT NULL, debit_cents INTEGER NOT NULL DEFAULT 0, credit_cents INTEGER NOT NULL DEFAULT 0, line_desc TEXT)`,
  `CREATE INDEX IF NOT EXISTS ix_jl ON journal_lines(journal_id)`,
  `CREATE INDEX IF NOT EXISTS ix_jl_acc ON journal_lines(account_code)`,
];
async function migrate(env) {
  for (const [t, cols] of Object.entries(ADD_COLS)) {
    const have = (await env.DB.prepare(`PRAGMA table_info(${t})`).all()).results.map(r => r.name);
    for (const [c, ty] of cols) if (!have.includes(c)) {
      try { await env.DB.prepare(`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`).run(); }
      catch (e) { if (!/duplicate column/i.test(String(e && e.message || e))) throw e; }
    }
  }
  await env.DB.batch(SCHEMA_11.map(s => env.DB.prepare(s)));
  // v1.4: seed the chart of accounts once (same 50 accounts as the Excel system); never touches existing rows
  const s14 = await env.DB.prepare(`INSERT OR IGNORE INTO migrations (id, at, note) VALUES ('1.4-coa-seed', ?, 'seed chart of accounts')`).bind(now()).run();
  if (s14.meta.changes) { const t = now(); await env.DB.batch(COA14.map(a => env.DB.prepare('INSERT OR IGNORE INTO accounts (code,name,acc_type,nature,created_at) VALUES (?,?,?,?,?)').bind(a[0], a[1], a[2], a[3], t))); }
  // 1.1: عمار approved the الصافي rule (WhatsApp 4:41 PM 23 Oct 2026: «اعتمد القاعدة») — set once, audited.
  const r = await env.DB.prepare(`INSERT OR IGNORE INTO migrations (id, at, note) VALUES ('1.1-net-approved', ?, 'net rule approved by owner request')`).bind(now()).run();
  if (r.meta.changes) {
    const prev = await env.DB.prepare(`SELECT value FROM settings WHERE key='net_confirmed'`).first();
    await env.DB.batch([
      env.DB.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('net_confirmed', 'on')`),
      env.DB.prepare(`INSERT OR IGNORE INTO settings (key, value) VALUES ('driver_sees_net', 'off')`),
    ]);
    await audit(env, null, 'migrate', 'settings', null, 'ترقية النظام إلى الإصدار 1.1: اعتماد قاعدة الصافي (بطلب المالك)', { net_confirmed: prev ? prev.value : 'off' }, { net_confirmed: 'on', driver_sees_net: 'off' });
  }
}

const COA14 = [["1", "الأصول", "أصول", "مدين"], ["1101", "الصندوق (النقدية)", "أصول", "مدين"], ["1102", "البنك", "أصول", "مدين"], ["1103", "العُهد النقدية", "أصول", "مدين"], ["1201", "العملاء (ذمم مدينة)", "أصول", "مدين"], ["1202", "سلف السائقين والموظفين", "أصول", "مدين"], ["1203", "مصروفات مدفوعة مقدمًا", "أصول", "مدين"], ["1204", "ضريبة القيمة المضافة — مدخلات", "أصول", "مدين"], ["1301", "مخزون قطع الغيار والإطارات", "أصول", "مدين"], ["1501", "الشاحنات ورؤوس التريلات", "أصول", "مدين"], ["1502", "اللوبدات والسطحات والمقطورات", "أصول", "مدين"], ["1503", "المعدات الثقيلة", "أصول", "مدين"], ["1504", "الأثاث والأجهزة", "أصول", "مدين"], ["1509", "مجمع الإهلاك", "أصول", "دائن"], ["2", "الخصوم", "خصوم", "دائن"], ["2101", "الموردون (ذمم دائنة)", "خصوم", "دائن"], ["2102", "مستحقات السائقين", "خصوم", "دائن"], ["2103", "رواتب مستحقة", "خصوم", "دائن"], ["2104", "ضريبة القيمة المضافة — مخرجات", "خصوم", "دائن"], ["2105", "مصروفات مستحقة", "خصوم", "دائن"], ["2201", "قروض وتمويل المعدات", "خصوم", "دائن"], ["2202", "مخصص مكافأة نهاية الخدمة", "خصوم", "دائن"], ["3", "حقوق الملكية", "حقوق ملكية", "دائن"], ["3101", "رأس المال", "حقوق ملكية", "دائن"], ["3102", "جاري الشركاء / المالك", "حقوق ملكية", "دائن"], ["3103", "الأرباح المبقاة", "حقوق ملكية", "دائن"], ["4", "الإيرادات", "إيرادات", "دائن"], ["4101", "إيرادات نقل المعدات الثقيلة", "إيرادات", "دائن"], ["4102", "إيرادات اللوبد والسطحات", "إيرادات", "دائن"], ["4103", "إيرادات نقل الخرسانة مسبقة الصب", "إيرادات", "دائن"], ["4104", "إيرادات تأجير المعدات", "إيرادات", "دائن"], ["4109", "إيرادات أخرى", "إيرادات", "دائن"], ["5", "المصروفات", "مصروفات", "مدين"], ["5101", "حصص وأجور السائقين", "مصروفات", "مدين"], ["5102", "الديزل والوقود", "مصروفات", "مدين"], ["5103", "الصيانة والإصلاح", "مصروفات", "مدين"], ["5104", "الإطارات", "مصروفات", "مدين"], ["5105", "الزيوت والفلاتر", "مصروفات", "مدين"], ["5106", "رسوم الموانئ والجمارك", "مصروفات", "مدين"], ["5107", "الرسوم الحكومية والإقامات", "مصروفات", "مدين"], ["5108", "التأمين", "مصروفات", "مدين"], ["5109", "الاستمارة والفحص الدوري", "مصروفات", "مدين"], ["5110", "المخالفات المرورية", "مصروفات", "مدين"], ["5111", "تصاريح النقل الاستثنائي", "مصروفات", "مدين"], ["5201", "رواتب الإداريين", "مصروفات", "مدين"], ["5202", "الإيجارات", "مصروفات", "مدين"], ["5203", "الاتصالات والإنترنت", "مصروفات", "مدين"], ["5204", "السكن والإعاشة", "مصروفات", "مدين"], ["5205", "مصروفات بنكية", "مصروفات", "مدين"], ["5206", "الإهلاك", "مصروفات", "مدين"], ["5209", "مصروفات متنوعة", "مصروفات", "مدين"]];
const DEFAULT_SETTINGS = {
  auto_journal: 'on',             // v1.4: قيد تلقائي مع كل نقلة/ديزل/سلفة/مصروف
  driver_sees_ledger: 'on',
  share_divisor: '3',             // حصة السائق = الإيراد ÷ share_divisor
  diesel_divisor: '3',            // ثلث الديزل = إجمالي الديزل ÷ diesel_divisor
  net_confirmed: 'on',            // v1.1: القاعدة معتمدة افتراضيًا
  driver_sees_net: 'off',         // v1.1: السائق لا يرى الصافي إلا إذا فعّلتها الإدارة
  net_include_refund: 'off',
  net_include_settlement: 'off',
  expiry_days: '30',
  salaries_enabled: 'off',
};

const LEDGER_TYPES = ['advance', 'expense', 'refund', 'settlement'];
const OPEX_CATS = ['fuel', 'maintenance', 'tires', 'insurance', 'salaries', 'vehicles', 'admin', 'other'];

// column specs: type[!] (! = required)
const ENT = {
  employees: {
    table: 'employees', label: 'موظف', titleCol: 'full_name', r: ['admin', 'accountant'], w: ['admin', 'accountant'],
    cols: { emp_no: 'text', full_name: 'text!', phone: 'phone', job_title: 'text', hire_date: 'date', status: 'text', vehicle_id: 'ref:vehicles', notes: 'long', iqama_no: 'text', iqama_exp: 'date', license_no: 'text', license_exp: 'date', passport_no: 'text', passport_exp: 'date', emp_other_doc: 'text', emp_other_doc_exp: 'date', nationality: 'text' },
    search: ['emp_no', 'full_name', 'phone', 'job_title', 'notes'],
    select: `SELECT e.*, v.internal_no AS vehicle_no, v.plate AS vehicle_plate, v.kind AS vehicle_kind FROM employees e LEFT JOIN vehicles v ON v.id=e.vehicle_id`, alias: 'e',
    filters: { status: 'status', job_title: 'job_title', employee_id: 'id' }, order: 'e.full_name',
  },
  vehicles: {
    table: 'vehicles', label: 'مركبة', titleCol: 'internal_no', r: ['admin', 'accountant'], w: ['admin', 'accountant'],
    cols: { internal_no: 'text!', plate: 'text', kind: 'text', category: 'enum:vehicle,trailer', make: 'text', model: 'text', year: 'text', driver_id: 'ref:employees', insurance_no: 'text', insurance_exp: 'date', registration_no: 'text', registration_exp: 'date', inspection_exp: 'date', other_doc: 'text', other_doc_exp: 'date', notes: 'long', chassis_no: 'text', veh_status: 'text' },
    search: ['internal_no', 'plate', 'kind', 'make', 'model', 'notes'],
    select: `SELECT v.*, e.full_name AS driver_name, e.phone AS driver_phone FROM vehicles v LEFT JOIN employees e ON e.id=v.driver_id`, alias: 'v',
    filters: { kind: 'kind', category: 'category', driver_id: 'driver_id' }, order: 'v.internal_no',
  },
  ledger: {
    table: 'ledger', label: 'قيد سلف/مصروفات', titleCol: 'description', r: ['admin', 'accountant'], w: ['admin', 'accountant'], fin: true, dateCol: 'date',
    cols: { employee_id: 'ref:employees!', date: 'date!', type: 'enum:advance,expense,refund,settlement!', description: 'text!', amount_cents: 'money!', payment_method: 'text', recipient_name: 'text', settle_dir: 'enum:1,-1', category: 'enum:' + OPEX_CATS.join(','), vehicle_id: 'ref:vehicles', notes: 'long', liters: 'text', station: 'text', receipt_no: 'text', approved_by: 'text' },
    search: ['description', 'recipient_name', 'payment_method', 'notes', 'recorded_by_name'],
    select: `SELECT l.*, e.full_name AS employee_name, e.emp_no AS employee_no, v.internal_no AS vehicle_no, (SELECT COUNT(*) FROM attachments a WHERE a.entity='ledger' AND a.entity_id=l.id) AS att_count, (SELECT MAX(id) FROM attachments a WHERE a.entity='ledger' AND a.entity_id=l.id AND a.kind='signature') AS sig_id FROM ledger l LEFT JOIN employees e ON e.id=l.employee_id LEFT JOIN vehicles v ON v.id=l.vehicle_id`, alias: 'l',
    filters: { type: 'type', employee_id: 'employee_id', category: 'category', vehicle_id: 'vehicle_id' }, order: 'l.date, l.id',
  },
  opex: {
    table: 'opex', label: 'مصروف تشغيلي', titleCol: 'description', r: ['admin', 'accountant'], w: ['admin', 'accountant'], fin: true, dateCol: 'date',
    cols: { date: 'date!', category: 'enum:' + OPEX_CATS.join(',') + '!', description: 'text!', amount_cents: 'money!', payment_method: 'text', reference: 'text', vehicle_id: 'ref:vehicles', employee_id: 'ref:employees', notes: 'long', receipt_no: 'text' },
    search: ['description', 'reference', 'payment_method', 'notes'],
    select: `SELECT o.*, v.internal_no AS vehicle_no, v.plate AS vehicle_plate, (SELECT COUNT(*) FROM attachments a WHERE a.entity='opex' AND a.entity_id=o.id) AS att_count, e.full_name AS employee_name FROM opex o LEFT JOIN vehicles v ON v.id=o.vehicle_id LEFT JOIN employees e ON e.id=o.employee_id`, alias: 'o',
    filters: { category: 'category', vehicle_id: 'vehicle_id', employee_id: 'employee_id' }, order: 'o.date, o.id',
  },
  contacts: {
    table: 'contacts', label: 'بلاغ', titleCol: 'person_name', r: ['admin', 'accountant'], w: ['admin', 'accountant'], dateCol: 'date',
    cols: { date: 'date!', person_name: 'text!', phone: 'phone', info_type: 'text', vehicle_id: 'ref:vehicles', employee_id: 'ref:employees', description: 'long', notes: 'long' },
    search: ['person_name', 'phone', 'info_type', 'description', 'notes'],
    select: `SELECT c.*, v.internal_no AS vehicle_no, (SELECT COUNT(*) FROM attachments a WHERE a.entity='contacts' AND a.entity_id=c.id) AS att_count FROM contacts c LEFT JOIN vehicles v ON v.id=c.vehicle_id`, alias: 'c',
    filters: { info_type: 'info_type', employee_id: 'employee_id', vehicle_id: 'vehicle_id', source: 'source' }, order: 'c.date DESC, c.id DESC',
  },
  maintenance: {
    table: 'maintenance', label: 'سجل صيانة', titleCol: 'person_name', r: ['admin', 'accountant', 'maintenance'], w: ['admin', 'accountant', 'maintenance'], dateCol: 'date',
    cols: { person_name: 'text!', employee_id: 'ref:employees', date: 'date!', vehicle_id: 'ref:vehicles', vehicle_text: 'text', notes: 'long' },
    search: ['person_name', 'vehicle_text', 'notes', 'entered_by_name'],
    select: `SELECT m.*, v.internal_no AS vehicle_no, v.plate AS vehicle_plate, v.kind AS vehicle_kind FROM maintenance m LEFT JOIN vehicles v ON v.id=m.vehicle_id`, alias: 'm',
    filters: { employee_id: 'employee_id', vehicle_id: 'vehicle_id', person_name: 'person_name' }, order: 'm.date DESC, m.id DESC',
  },
  // v1.4
  customers: {
    table: 'customers', label: 'عميل', titleCol: 'name', r: ['admin', 'accountant'], w: ['admin', 'accountant'],
    cols: { name: 'text!', phone: 'phone', contact_person: 'text', city: 'text', vat_no: 'text', default_price_cents: 'money', notes: 'long' },
    search: ['name', 'phone', 'contact_person', 'city', 'notes'],
    select: `SELECT c.*, (SELECT COUNT(*) FROM trips t WHERE t.customer_id=c.id AND t.voided=0) AS trips_count, (SELECT SUM(price_cents) FROM trips t WHERE t.customer_id=c.id AND t.voided=0 AND COALESCE(t.pay_status,'unpaid')<>'paid') AS unpaid_cents FROM customers c`, alias: 'c',
    filters: {}, order: 'c.name',
  },
  trips: {
    table: 'trips', label: 'نقلة', titleCol: 'invoice_no', r: ['admin', 'accountant'], w: ['admin', 'accountant'], fin: true, dateCol: 'date',
    cols: { date: 'date!', invoice_no: 'text', employee_id: 'ref:employees!', vehicle_id: 'ref:vehicles', customer_id: 'ref:customers', from_place: 'text', to_place: 'text', equipment: 'text', price_cents: 'money!', pay_status: 'enum:paid,unpaid,partial', notes: 'long' },
    search: ['invoice_no', 'from_place', 'to_place', 'equipment', 'notes'],
    select: `SELECT t.*, e.full_name AS employee_name, v.internal_no AS vehicle_no, v.plate AS vehicle_plate, c.name AS customer_name FROM trips t LEFT JOIN employees e ON e.id=t.employee_id LEFT JOIN vehicles v ON v.id=t.vehicle_id LEFT JOIN customers c ON c.id=t.customer_id`, alias: 't',
    filters: { employee_id: 'employee_id', vehicle_id: 'vehicle_id', customer_id: 'customer_id', pay_status: 'pay_status' }, order: 't.date, t.id',
  },
};

// ---------- helpers ----------
const now = () => new Date().toISOString();
const todayRiyadh = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
}
class HttpError extends Error { constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; } }
const fail = (status, msg, extra) => { throw new HttpError(status, msg, extra); };
const b64 = buf => { let s = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); };
const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
async function pbkdf2(pw, salt, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b64d(salt), iterations: iter }, key, 256));
}
function safeEq(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
async function makeHash(pw) { const salt = b64(crypto.getRandomValues(new Uint8Array(16))); return { pw_salt: salt, pw_iter: ITER, pw_hash: await pbkdf2(pw, salt, ITER) }; }
function checkPassword(pw) { if (typeof pw !== 'string' || pw.length < 8) fail(400, 'كلمة المرور يجب ألا تقل عن ٨ أحرف'); if (pw.length > 200) fail(400, 'كلمة المرور طويلة جدًا'); }
function checkUsername(u) { if (typeof u !== 'string' || !/^[A-Za-z0-9_.\-\u0600-\u06FF]{3,40}$/.test(u)) fail(400, 'اسم المستخدم: ٣ إلى ٤٠ حرفًا بدون مسافات'); }

// v1.1: no promise is shared between requests (a promise started by a request that was cancelled never settles and
// would hang every later request in the isolate). Each request runs the idempotent setup itself until one succeeds.
let ready = false;
async function init(env) {
  if (ready) return;
  await env.DB.batch(SCHEMA.map(s => env.DB.prepare(s)));
  await migrate(env);
  ready = true;
}
async function getSettings(env) {
  const { results } = await env.DB.prepare('SELECT key, value FROM settings').all();
  const s = { ...DEFAULT_SETTINGS };
  for (const r of results) s[r.key] = r.value;
  return s;
}
function cookieName(url) { return url.protocol === 'https:' ? '__Host-mgu' : 'mgu'; }
function readCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  for (const part of c.split(';')) { const [k, ...v] = part.trim().split('='); if (k === name) return v.join('='); }
  return null;
}
function setCookie(url, token, maxAge) {
  // v1.1: SameSite=Lax so opening the app from a WhatsApp/SMS link keeps the session (writes stay protected by the x-mgu header + Origin check).
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `${cookieName(url)}=${token}; Path=/; HttpOnly; SameSite=Lax${maxAge === null ? '' : '; Max-Age=' + maxAge}${secure}`;
}
const RENEW = new WeakMap();
async function currentUser(req, env, url) {
  const tok = readCookie(req, cookieName(url));
  if (!tok) return null;
  const th = await sha256(tok);
  const row = await env.DB.prepare(`SELECT u.id, u.username, u.name, u.role, u.employee_id, u.active, u.prefs, u.must_change, s.expires_at, s.remember, s.last_seen FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?`).bind(th).first();
  if (!row || !row.active || row.expires_at < now()) return null;
  row.token_hash = th;
  // sliding renewal for remembered sessions (v1.0 sessions had a persistent cookie, so they count as remembered)
  const remember = row.remember !== 0;
  if (remember && (!row.last_seen || Date.parse(row.last_seen) < Date.now() - 6 * 3600e3)) {
    const exp = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
    await env.DB.prepare('UPDATE sessions SET expires_at=?, last_seen=?, remember=1 WHERE token_hash=?').bind(exp, now(), th).run();
    RENEW.set(req, setCookie(url, tok, SESSION_DAYS * 86400));
  } else if (!remember && (!row.last_seen || Date.parse(row.last_seen) < Date.now() - 15 * 6e4)) {
    await env.DB.prepare('UPDATE sessions SET last_seen=? WHERE token_hash=?').bind(now(), th).run();
  }
  return row;
}
async function audit(env, user, action, entity, entity_id, summary, before, after) {
  await env.DB.prepare('INSERT INTO audit (at,user_id,username,user_name,action,entity,entity_id,summary,before_json,after_json) VALUES (?,?,?,?,?,?,?,?,?,?)')
    .bind(now(), user ? user.id : null, user ? user.username : null, user ? user.name : null, action, entity || null, entity_id ?? null, summary || null,
      before ? JSON.stringify(before) : null, after ? JSON.stringify(after) : null).run();
}
function need(user, roles) { if (!user) fail(401, 'يلزم تسجيل الدخول'); if (!roles.includes(user.role)) fail(403, 'ليست لديك صلاحية لهذا الإجراء'); }
async function body(req) { try { return await req.json(); } catch { fail(400, 'بيانات غير صالحة'); } }
function cleanStr(v, max) { if (v === undefined || v === null) return null; const s = String(v).trim(); if (!s) return null; if (s.length > max) fail(400, 'نص طويل جدًا'); return s; }

async function validate(env, ent, input, partial) {
  const out = {};
  for (const [k, specRaw] of Object.entries(ent.cols)) {
    if (partial && !(k in input)) continue;
    const req = specRaw.endsWith('!'); const spec = req ? specRaw.slice(0, -1) : specRaw;
    let v = input[k];
    if (v === '' || v === undefined) v = null;
    if (spec === 'text') v = cleanStr(v, 300);
    else if (spec === 'long') v = cleanStr(v, 4000);
    else if (spec === 'phone') { v = cleanStr(v, 30); if (v) { v = v.replace(/[\s\-()]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); if (!/^\+?[0-9]{7,15}$/.test(v)) fail(400, 'رقم الجوال غير صحيح'); } }
    else if (spec === 'date') { v = cleanStr(v, 10); if (v && (!/^\d{4}-\d{2}-\d{2}$/.test(v) || isNaN(Date.parse(v + 'T00:00:00Z')))) fail(400, 'تاريخ غير صحيح'); }
    else if (spec === 'money') {
      if (v !== null) {
        let s = String(v).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,،\s]/g, '').replace('٫', '.');
        if (!/^\d{1,10}(\.\d{1,2})?$/.test(s)) fail(400, 'المبلغ غير صحيح (أرقام موجبة بحد أقصى خانتين عشريتين)');
        const [i, f = ''] = s.split('.'); v = parseInt(i, 10) * 100 + parseInt((f + '00').slice(0, 2), 10);
        if (v <= 0) fail(400, 'المبلغ يجب أن يكون أكبر من صفر');
      }
    }
    else if (spec.startsWith('enum:')) { v = cleanStr(v, 40); if (v !== null && !spec.slice(5).split(',').includes(v)) fail(400, 'قيمة غير مسموحة: ' + k); if (k === 'settle_dir' && v !== null) v = parseInt(v, 10); }
    else if (spec.startsWith('ref:')) {
      if (v !== null) { v = parseInt(v, 10); if (!Number.isInteger(v) || v <= 0) fail(400, 'مرجع غير صحيح');
        const t = spec.slice(4); const ok = await env.DB.prepare(`SELECT id FROM ${t} WHERE id=?`).bind(v).first(); if (!ok) fail(400, 'السجل المرتبط غير موجود'); }
    }
    if (req && (v === null || v === undefined)) fail(400, 'حقل مطلوب: ' + (FIELD_AR[k] || k));
    out[k] = v;
  }
  return out;
}
const FIELD_AR = { full_name: 'الاسم الكامل', internal_no: 'الرقم الداخلي', employee_id: 'الموظف', date: 'التاريخ', type: 'نوع العملية', description: 'البيان', amount_cents: 'المبلغ', category: 'التصنيف', person_name: 'اسم الشخص' };

// ---------- driver scope ----------
async function driverEmployee(env, user) {
  if (!user.employee_id) fail(403, 'حساب السائق غير مرتبط بسجل موظف');
  return user.employee_id;
}

// ---------- generic list ----------
async function listEntity(env, name, ent, url, user) {
  const p = url.searchParams; const a = ent.alias; const where = []; const binds = [];
  const flag = ent.fin ? 'voided' : 'archived';
  const st = p.get('state') || 'active';     // active | archived | all
  if (st === 'active') where.push(`${a}.${flag}=0`); else if (st === 'archived') where.push(`${a}.${flag}=1`);
  if (ent.dateCol) {
    if (p.get('from')) { where.push(`${a}.${ent.dateCol}>=?`); binds.push(p.get('from')); }
    if (p.get('to')) { where.push(`${a}.${ent.dateCol}<=?`); binds.push(p.get('to')); }
  }
  for (const [qk, col] of Object.entries(ent.filters || {})) {
    const v = p.get(qk); if (v) { where.push(`${a}.${col}=?`); binds.push(v); }
  }
  const q = (p.get('q') || '').trim();
  if (q) {
    const like = '%' + q.replace(/[%_]/g, '') + '%';
    const ors = ent.search.map(c => `${a}.${c} LIKE ?`); ent.search.forEach(() => binds.push(like));
    if (name === 'maintenance') { ors.push(`${a}.id IN (SELECT maintenance_id FROM maintenance_items WHERE item LIKE ?)`); binds.push(like); ors.push(`v.internal_no LIKE ?`); binds.push(like); ors.push(`v.plate LIKE ?`); binds.push(like); ors.push(`${a}.date LIKE ?`); binds.push(like); }
    if (name === 'ledger' || name === 'contacts') { ors.push(`e.full_name LIKE ?`.replace('e.', name === 'ledger' ? 'e.' : 'c.')); binds.push(like); }
    where.push('(' + ors.join(' OR ') + ')');
  }
  // driver scoping
  if (user.role === 'driver') {
    const eid = await driverEmployee(env, user);
    if (name === 'ledger') { const s = await getSettings(env); if (s.driver_sees_ledger !== 'on') fail(403, 'غير مسموح'); }
    const want = p.get('employee_id');
    if (want && parseInt(want, 10) !== eid) fail(403, 'لا يمكنك الاطلاع على سجلات موظف آخر');
    if (name === 'ledger' || name === 'maintenance') { where.push(`${a}.employee_id=?`); binds.push(eid); }
    else fail(403, 'غير مسموح');
  }
  const sql = `${ent.select}${where.length ? ' WHERE ' + where.join(' AND ') : ''} ORDER BY ${ent.order} LIMIT 5000`;
  const { results } = await env.DB.prepare(sql).bind(...binds).all();
  if (name === 'maintenance' && results.length) {
    const ids = results.map(r => r.id); const items = {};
    for (let i = 0; i < ids.length; i += 90) {
      const chunk = ids.slice(i, i + 90);
      const r = await env.DB.prepare(`SELECT maintenance_id, item, qty, pos FROM maintenance_items WHERE maintenance_id IN (${chunk.map(() => '?').join(',')}) ORDER BY maintenance_id, pos`).bind(...chunk).all();
      for (const it of r.results) (items[it.maintenance_id] ||= []).push({ item: it.item, qty: it.qty });
    }
    for (const r of results) r.items = items[r.id] || [];
  }
  return results;
}

async function getOne(env, name, ent, id, user) {
  const row = await env.DB.prepare(`${ent.select} WHERE ${ent.alias}.id=?`).bind(id).first();
  if (!row) fail(404, 'السجل غير موجود');
  if (user.role === 'driver') {
    const eid = await driverEmployee(env, user);
    const own = (name === 'employees' && row.id === eid) || ((name === 'ledger' || name === 'maintenance') && row.employee_id === eid) || (name === 'vehicles' && row.driver_id === eid);
    if (!own) fail(403, 'لا يمكنك الاطلاع على سجلات موظف آخر');
    if (name === 'ledger') { const s = await getSettings(env); if (s.driver_sees_ledger !== 'on') fail(403, 'غير مسموح'); }
  }
  if (name === 'maintenance') row.items = (await env.DB.prepare('SELECT item, qty FROM maintenance_items WHERE maintenance_id=? ORDER BY pos').bind(id).all()).results;
  row.attachments = (await env.DB.prepare('SELECT id, kind, filename, mime, size, uploaded_by_name, created_at FROM attachments WHERE entity=? AND entity_id=? ORDER BY id').bind(name, id).all()).results;
  if (user.role !== 'driver') row.history = (await env.DB.prepare('SELECT id, at, user_name, username, action, summary, before_json, after_json FROM audit WHERE entity=? AND entity_id=? AND action<>\'login\' ORDER BY id DESC LIMIT 200').bind(name, id).all()).results;
  return row;
}

function validItems(items) {
  if (!Array.isArray(items)) fail(400, 'قائمة البنود غير صالحة');
  const out = [];
  for (const it of items) {
    const item = cleanStr(it && it.item, 200); const qty = cleanStr(it && it.qty, 60);
    if (!item && !qty) continue;
    if (!item) fail(400, 'كل بند يحتاج اسم القطعة أو العمل');
    out.push({ item, qty });
  }
  if (out.length > 300) fail(400, 'عدد البنود كبير جدًا');
  if (!out.length) fail(400, 'أضف بندًا واحدًا على الأقل');
  return out;
}

async function createEntity(env, name, ent, data, user) {
  need(user, ent.w);
  const v = await validate(env, ent, data, false);
  if (name === 'ledger' && v.type !== 'settlement') v.settle_dir = null;
  if (name === 'opex' && v.category === 'salaries') { const s = await getSettings(env); if (s.salaries_enabled !== 'on') fail(400, 'تصنيف الرواتب غير مفعّل من الإعدادات'); }
  if (name === 'employees' && v.emp_no) { const d = await env.DB.prepare('SELECT id FROM employees WHERE emp_no=?').bind(v.emp_no).first(); if (d) fail(409, 'الرقم الوظيفي مستخدم لموظف آخر'); }
  if (name === 'vehicles') { const d = await env.DB.prepare('SELECT id FROM vehicles WHERE internal_no=?').bind(v.internal_no).first(); if (d) fail(409, 'الرقم الداخلي مستخدم لمركبة أخرى'); if (!v.category) v.category = 'vehicle'; }
  let items = null;
  if (name === 'maintenance') items = validItems(data.items);
  const t = now();
  const row = { ...v, created_at: t, created_by: user.id, updated_at: t, updated_by: user.id };
  if (ent.fin) { row.recorded_by = user.id; row.recorded_by_name = user.name; }
  if (name === 'maintenance') { row.entered_by = user.id; row.entered_by_name = user.name; }
  if (name === 'contacts') { row.recorded_by = user.id; row.recorded_by_name = user.name; row.source = 'staff'; }
  const cols = Object.keys(row);
  const res = await env.DB.prepare(`INSERT INTO ${ent.table} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`).bind(...cols.map(c => row[c])).run();
  const id = res.meta.last_row_id;
  if (items) await env.DB.batch(items.map((it, i) => env.DB.prepare('INSERT INTO maintenance_items (maintenance_id,pos,item,qty) VALUES (?,?,?,?)').bind(id, i, it.item, it.qty)));
  if (name === 'employees' && v.vehicle_id) await env.DB.prepare('UPDATE vehicles SET driver_id=? WHERE id=? AND driver_id IS NULL').bind(id, v.vehicle_id).run();
  if (name === 'vehicles' && v.driver_id) await env.DB.prepare('UPDATE employees SET vehicle_id=? WHERE id=? AND vehicle_id IS NULL').bind(id, v.driver_id).run();
  const after = { ...v }; if (items) after.items = items;
  await audit(env, user, 'create', name, id, `${ent.label}: ${v[ent.titleCol] ?? ''}`, null, after);
  return { id };
}

async function updateEntity(env, name, ent, id, data, user) {
  need(user, ent.w);
  const cur = await env.DB.prepare(`SELECT * FROM ${ent.table} WHERE id=?`).bind(id).first();
  if (!cur) fail(404, 'السجل غير موجود');
  if (ent.fin && cur.voided) fail(409, 'لا يمكن تعديل قيد ملغى');
  if (name === 'maintenance' && user.role === 'maintenance' && cur.entered_by !== user.id) fail(403, 'يمكنك تعديل السجلات التي أدخلتها فقط');
  const v = await validate(env, ent, data, true);
  if (name === 'ledger') { const type = v.type ?? cur.type; if (type !== 'settlement') v.settle_dir = null; }
  if (name === 'opex' && v.category === 'salaries' && cur.category !== 'salaries') { const s = await getSettings(env); if (s.salaries_enabled !== 'on') fail(400, 'تصنيف الرواتب غير مفعّل من الإعدادات'); }
  if (name === 'employees' && v.emp_no && v.emp_no !== cur.emp_no) { const d = await env.DB.prepare('SELECT id FROM employees WHERE emp_no=? AND id<>?').bind(v.emp_no, id).first(); if (d) fail(409, 'الرقم الوظيفي مستخدم لموظف آخر'); }
  if (name === 'vehicles' && v.internal_no && v.internal_no !== cur.internal_no) { const d = await env.DB.prepare('SELECT id FROM vehicles WHERE internal_no=? AND id<>?').bind(v.internal_no, id).first(); if (d) fail(409, 'الرقم الداخلي مستخدم لمركبة أخرى'); }
  const before = {}, after = {};
  for (const k of Object.keys(v)) if ((cur[k] ?? null) !== (v[k] ?? null)) { before[k] = cur[k] ?? null; after[k] = v[k] ?? null; }
  let items = null, oldItems = null;
  if (name === 'maintenance' && 'items' in data) {
    items = validItems(data.items);
    oldItems = (await env.DB.prepare('SELECT item, qty FROM maintenance_items WHERE maintenance_id=? ORDER BY pos').bind(id).all()).results.map(r => ({ item: r.item, qty: r.qty }));
    if (JSON.stringify(oldItems) !== JSON.stringify(items)) { before.items = oldItems; after.items = items; } else items = null;
  }
  if (!Object.keys(after).length) return { id, changed: false };
  const sets = Object.keys(v).filter(k => k in after);
  const stmts = [];
  if (sets.length) stmts.push(env.DB.prepare(`UPDATE ${ent.table} SET ${sets.map(k => k + '=?').join(',')}, updated_at=?, updated_by=? WHERE id=?`).bind(...sets.map(k => v[k]), now(), user.id, id));
  else stmts.push(env.DB.prepare(`UPDATE ${ent.table} SET updated_at=?, updated_by=? WHERE id=?`).bind(now(), user.id, id));
  if (items) {
    stmts.push(env.DB.prepare('DELETE FROM maintenance_items WHERE maintenance_id=?').bind(id));
    items.forEach((it, i) => stmts.push(env.DB.prepare('INSERT INTO maintenance_items (maintenance_id,pos,item,qty) VALUES (?,?,?,?)').bind(id, i, it.item, it.qty)));
  }
  // v1.3: any edit of a signed ledger entry clears the signature (the image is kept, no longer counted as the signature)
  let sigCleared = false;
  if (name === 'ledger') {
    const hasSig = cur.sig_at || (await env.DB.prepare(`SELECT id FROM attachments WHERE entity='ledger' AND entity_id=? AND kind='signature' LIMIT 1`).bind(id).first());
    if (hasSig) {
      sigCleared = true;
      stmts.push(env.DB.prepare(`UPDATE attachments SET kind='signature_old' WHERE entity='ledger' AND entity_id=? AND kind='signature'`).bind(id));
      stmts.push(env.DB.prepare(`UPDATE ledger SET sig_at=NULL, sig_user_id=NULL, sig_user_name=NULL, sig_ua=NULL, sig_hash=NULL, sig_mode=NULL, sig_cleared_at=? WHERE id=?`).bind(now(), id));
    }
  }
  await env.DB.batch(stmts);
  await audit(env, user, 'update', name, id, `${ent.label}: ${cur[ent.titleCol] ?? ''}`, before, after);
  if (sigCleared) await audit(env, user, 'sig_cleared', 'ledger', id, `مسح توقيع القيد بعد التعديل — يحتاج توقيع جديد: ${cur.description ?? ''}`, { sig_at: cur.sig_at || 'توقيع مرفق', sig_user_name: cur.sig_user_name || null, sig_hash: cur.sig_hash || null }, { sig_at: null });
  return { id, changed: true, sig_cleared: sigCleared };
}

async function archiveEntity(env, name, ent, id, data, user, restore) {
  const cur = await env.DB.prepare(`SELECT * FROM ${ent.table} WHERE id=?`).bind(id).first();
  if (!cur) fail(404, 'السجل غير موجود');
  // v1.1: the maintenance user may undo (archive) his own record within 2 minutes of saving it
  const ownUndo = name === 'maintenance' && user && user.role === 'maintenance' && !restore && cur.entered_by === user.id && Date.parse(cur.created_at) > Date.now() - 120e3;
  if (name === 'maintenance' && !ownUndo) need(user, ['admin', 'accountant']); else need(user, ent.w);
  if (restore) need(user, ['admin']);
  const flag = ent.fin ? 'voided' : 'archived';
  if (restore) {
    if (!cur[flag]) fail(409, 'السجل غير مؤرشف');
    if (ent.fin) await env.DB.prepare(`UPDATE ${ent.table} SET voided=0, updated_at=?, updated_by=? WHERE id=?`).bind(now(), user.id, id).run();
    else await env.DB.prepare(`UPDATE ${ent.table} SET archived=0, updated_at=?, updated_by=? WHERE id=?`).bind(now(), user.id, id).run();
    await audit(env, user, 'restore', name, id, `${ent.label}: ${cur[ent.titleCol] ?? ''}`, { [flag]: 1, reason: ent.fin ? cur.void_reason : cur.archive_reason }, { [flag]: 0 });
    return { id };
  }
  const reason = cleanStr(data.reason, 500);
  if (!reason) fail(400, ent.fin ? 'سبب الإلغاء مطلوب' : 'سبب الأرشفة مطلوب');
  if (cur[flag]) fail(409, 'السجل مؤرشف مسبقًا');
  if (ent.fin) await env.DB.prepare('UPDATE ' + ent.table + ' SET voided=1, void_reason=?, voided_by=?, voided_at=?, updated_at=?, updated_by=? WHERE id=?').bind(reason, user.id, now(), now(), user.id, id).run();
  else await env.DB.prepare('UPDATE ' + ent.table + ' SET archived=1, archive_reason=?, updated_at=?, updated_by=? WHERE id=?').bind(reason, now(), user.id, id).run();
  await audit(env, user, ent.fin ? 'void' : 'archive', name, id, `${ent.label}: ${cur[ent.titleCol] ?? ''}`, { [flag]: 0 }, { [flag]: 1, reason });
  return { id };
}

// ---------- attachments ----------
const MAX_FILE = 10 * 1024 * 1024;
async function uploadFile(req, env, url, user) {
  const entity = url.searchParams.get('entity'); const id = parseInt(url.searchParams.get('id'), 10); const kind = (url.searchParams.get('kind') || 'file').slice(0, 20);
  const ent = ENT[entity]; if (!ent) fail(400, 'نوع غير معروف');
  need(user, ent.w);
  const row = await env.DB.prepare(`SELECT * FROM ${ent.table} WHERE id=?`).bind(id).first(); if (!row) fail(404, 'السجل غير موجود');
  if (entity === 'maintenance' && user.role === 'maintenance' && row.entered_by !== user.id) fail(403, 'غير مسموح');
  const mime = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (!/^image\/(jpeg|png|webp|gif|heic|heif)$/.test(mime) && mime !== 'application/pdf') fail(400, 'نوع الملف غير مدعوم (صور أو PDF فقط)');
  const buf = await req.arrayBuffer();
  if (!buf.byteLength) fail(400, 'ملف فارغ'); if (buf.byteLength > MAX_FILE) fail(413, 'الحد الأقصى للملف ١٠ ميغابايت');
  let filename = 'file'; try { filename = decodeURIComponent(req.headers.get('x-filename') || 'file').slice(0, 120); } catch {}
  const key = `att/${entity}/${id}/${crypto.randomUUID()}`;
  await env.FILES.put(key, buf, { httpMetadata: { contentType: mime } });
  const res = await env.DB.prepare('INSERT INTO attachments (entity,entity_id,kind,r2_key,filename,mime,size,uploaded_by,uploaded_by_name,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(entity, id, kind, key, filename, mime, buf.byteLength, user.id, user.name, now()).run();
  await audit(env, user, 'attach', entity, id, `مرفق (${kind === 'signature' ? 'توقيع' : 'ملف'}): ${filename}`, null, { attachment_id: res.meta.last_row_id, filename, size: buf.byteLength });
  return { id: res.meta.last_row_id };
}
async function serveFile(env, id, user) {
  const a = await env.DB.prepare('SELECT * FROM attachments WHERE id=?').bind(id).first(); if (!a) fail(404, 'غير موجود');
  const ent = ENT[a.entity];
  if (user.role === 'driver') { await getOne(env, a.entity, ent, a.entity_id, user); }
  else need(user, ent.r);
  const obj = await env.FILES.get(a.r2_key); if (!obj) fail(404, 'الملف غير موجود');
  return new Response(obj.body, { headers: { 'content-type': a.mime || 'application/octet-stream', 'cache-control': 'private, max-age=3600', 'content-disposition': `inline; filename*=UTF-8''${encodeURIComponent(a.filename || 'file')}`, 'x-content-type-options': 'nosniff' } });
}

// ---------- auth ----------
async function createSession(env, user, url, remember, req) {
  const tok = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[+/=]/g, c => ({ '+': '-', '/': '_', '=': '' }[c]));
  const exp = new Date(Date.now() + (remember ? SESSION_DAYS * 864e5 : SHORT_SESSION_HOURS * 3600e3)).toISOString();
  const ua = req ? String(req.headers.get('user-agent') || '').slice(0, 200) : null;
  await env.DB.prepare('INSERT INTO sessions (token_hash,user_id,created_at,expires_at,remember,last_seen,ua) VALUES (?,?,?,?,?,?,?)').bind(await sha256(tok), user.id, now(), exp, remember ? 1 : 0, now(), ua).run();
  await env.DB.prepare('DELETE FROM sessions WHERE expires_at<?').bind(now()).run();
  return setCookie(url, tok, remember ? SESSION_DAYS * 86400 : null);
}
function parsePrefs(p) { try { const o = JSON.parse(p || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } }
const publicUser = u => ({ id: u.id, username: u.username, name: u.name, role: u.role, employee_id: u.employee_id, prefs: parsePrefs(u.prefs), must_change: !!u.must_change });
const newToken = () => b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[+/=]/g, c => ({ '+': '-', '/': '_', '=': '' }[c]));
function cleanPhone(v) { const s = cleanStr(v, 30); if (!s) return null; const d = s.replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, c => String(c.charCodeAt(0) - 0x6F0)); if (!/^[+0-9 ()\-]{6,30}$/.test(d)) fail(400, 'رقم الجوال غير صالح'); return d.replace(/[^+0-9]/g, ''); }
async function issueActivation(env, uid, by) {
  // regenerating revokes every earlier unused link of this user
  await env.DB.prepare('UPDATE activations SET revoked_at=? WHERE user_id=? AND used_at IS NULL AND revoked_at IS NULL').bind(now(), uid).run();
  const tok = newToken(); const exp = new Date(Date.now() + ACT_DAYS * 864e5).toISOString();
  await env.DB.prepare('INSERT INTO activations (token_hash,user_id,created_at,expires_at,created_by) VALUES (?,?,?,?,?)').bind(await sha256(tok), uid, now(), exp, by).run();
  await env.DB.prepare('DELETE FROM activations WHERE expires_at<? AND created_at<?').bind(now(), new Date(Date.now() - 90 * 864e5).toISOString()).run();
  return { token: tok, expires_at: exp };
}
async function activationRow(env, tok) {
  if (typeof tok !== 'string' || !/^[A-Za-z0-9_-]{40,60}$/.test(tok)) fail(404, 'رابط التفعيل غير صحيح');
  const a = await env.DB.prepare('SELECT a.*, u.username, u.name, u.role, u.active FROM activations a JOIN users u ON u.id=a.user_id WHERE a.token_hash=?').bind(await sha256(tok)).first();
  if (!a) fail(404, 'رابط التفعيل غير صحيح');
  if (a.used_at) fail(410, 'هذا الرابط استُخدم مسبقًا. ادخل باسم المستخدم وكلمة المرور، أو اطلب من الإدارة رابطًا جديدًا', { reason: 'used' });
  if (a.revoked_at) fail(410, 'هذا الرابط أُلغي لأن الإدارة أرسلت رابطًا أحدث. استخدم آخر رابط وصلك', { reason: 'revoked' });
  if (a.expires_at < now()) fail(410, 'انتهت صلاحية الرابط (٧ أيام). اطلب من الإدارة رابطًا جديدًا', { reason: 'expired' });
  if (!a.active) fail(403, 'الحساب موقوف. تواصل مع الإدارة');
  return a;
}
// v1.1: what a driver may see of the settings — never the rule, the divisors or the breakdown switches
const DRIVER_SETTINGS = ['driver_sees_ledger', 'driver_sees_net', 'expiry_days'];
function settingsFor(s, user) { if (user && user.role === 'driver') { const o = {}; for (const k of DRIVER_SETTINGS) o[k] = s[k]; return o; } return s; }
// server-side الصافي (used for the driver only when the admin turns on «إظهار الصافي للسائق»; only the final number leaves the server)
function netFor(s, lines, rows) {
  let rev = 0; for (const l of lines) rev += (l.count || 0) * (l.price_cents || 0);
  const t = { advance: 0, diesel: 0, other: 0, refund: 0, sPlus: 0, sMinus: 0 };
  for (const r of rows) { if (r.voided) continue; if (r.type === 'advance') t.advance += r.amount_cents; else if (r.type === 'expense') { if (r.category === 'fuel') t.diesel += r.amount_cents; else t.other += r.amount_cents; } else if (r.type === 'refund') t.refund += r.amount_cents; else if (r.type === 'settlement') { if (r.settle_dir == 1) t.sPlus += r.amount_cents; else if (r.settle_dir == -1) t.sMinus += r.amount_cents; } }
  const sd = parseFloat(s.share_divisor) || 3, dd = parseFloat(s.diesel_divisor) || 3;
  let net = Math.round(rev / sd) - Math.round(t.diesel / dd) - t.advance - t.other;
  if (s.net_include_refund === 'on') net += t.refund;
  if (s.net_include_settlement === 'on') net += t.sPlus - t.sMinus;
  return net;
}

async function dashboard(env, url) {
  const p = url.searchParams; const t = todayRiyadh();
  const from = p.get('from') || t.slice(0, 8) + '01'; const to = p.get('to') || t;
  const s = await getSettings(env); const days = parseInt(s.expiry_days, 10) || 30;
  const lim = new Date(Date.parse(t + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10);
  const d6 = new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 6, 1)); const m6 = d6.toISOString().slice(0, 8) + '01';
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const r = await env.DB.batch([
    q(`SELECT COUNT(*) n, SUM(CASE WHEN job_title LIKE '%سائق%' THEN 1 ELSE 0 END) d FROM employees WHERE archived=0`),
    q(`SELECT COUNT(*) n, SUM(CASE WHEN category='trailer' THEN 1 ELSE 0 END) tr, SUM(CASE WHEN category<>'trailer' AND (kind LIKE '%شاحن%' OR kind LIKE '%رأس%' OR kind LIKE '%تريلا%') THEN 1 ELSE 0 END) tk FROM vehicles WHERE archived=0`),
    q(`SELECT type, SUM(amount_cents) s, COUNT(*) n FROM ledger WHERE voided=0 GROUP BY type`),
    q(`SELECT type, SUM(amount_cents) s, COUNT(*) n FROM ledger WHERE voided=0 AND date>=? AND date<=? GROUP BY type`, from, to),
    q(`SELECT category, SUM(amount_cents) s, COUNT(*) n FROM opex WHERE voided=0 AND date>=? AND date<=? GROUP BY category`, from, to),
    q(`SELECT category, SUM(amount_cents) s FROM ledger WHERE voided=0 AND type='expense' AND category IS NOT NULL AND date>=? AND date<=? GROUP BY category`, from, to),
    q(`SELECT m.id, m.person_name, m.date, m.vehicle_text, v.internal_no vehicle_no, (SELECT COUNT(*) FROM maintenance_items i WHERE i.maintenance_id=m.id) items FROM maintenance m LEFT JOIN vehicles v ON v.id=m.vehicle_id WHERE m.archived=0 ORDER BY m.date DESC, m.id DESC LIMIT 6`),
    q(`SELECT id, internal_no, plate, kind, insurance_exp, registration_exp, inspection_exp, other_doc, other_doc_exp FROM vehicles WHERE archived=0 AND ((insurance_exp IS NOT NULL AND insurance_exp<=?) OR (registration_exp IS NOT NULL AND registration_exp<=?) OR (inspection_exp IS NOT NULL AND inspection_exp<=?) OR (other_doc_exp IS NOT NULL AND other_doc_exp<=?))`, lim, lim, lim, lim),
    q(`SELECT at, user_name, action, entity, entity_id, summary FROM audit WHERE action IN ('create','attach','void','archive') ORDER BY id DESC LIMIT 8`),
    q(`SELECT id, full_name, emp_no, iqama_exp, license_exp, passport_exp, emp_other_doc, emp_other_doc_exp FROM employees WHERE archived=0 AND ((iqama_exp IS NOT NULL AND iqama_exp<=?) OR (license_exp IS NOT NULL AND license_exp<=?) OR (passport_exp IS NOT NULL AND passport_exp<=?) OR (emp_other_doc_exp IS NOT NULL AND emp_other_doc_exp<=?))`, lim, lim, lim, lim),
    q(`SELECT substr(date,1,7) mo, category, SUM(amount_cents) s FROM opex WHERE voided=0 AND date>=? GROUP BY mo, category`, m6),
    q(`SELECT substr(date,1,7) mo, COALESCE(category,'other') category, SUM(amount_cents) s FROM ledger WHERE voided=0 AND type='expense' AND date>=? GROUP BY mo, COALESCE(category,'other')`, m6),
  ]);
  return { from, to, today: t, expiry_days: days, emp: r[0].results[0], veh: r[1].results[0], ledger_all: r[2].results, ledger_period: r[3].results, opex_period: r[4].results, ledger_cat_period: r[5].results, maint: r[6].results, expiring: r[7].results, recent: r[8].results, emp_expiring: r[9].results, series_opex: r[10].results, series_ledger: r[11].results, series_from: m6, pending_requests: (await env.DB.prepare(`SELECT COUNT(*) n FROM expense_requests WHERE status='pending'`).first()).n };
}

async function backup(env) {
  const tables = ['users', 'employees', 'vehicles', 'ledger', 'ledger_month', 'opex', 'maintenance', 'maintenance_items', 'contacts', 'attachments', 'statements', 'expense_requests', 'audit', 'settings', 'customers', 'trips', 'accounts', 'journal', 'journal_lines'];
  const out = {};
  const res = await env.DB.batch(tables.map(t => env.DB.prepare(t === 'users' ? 'SELECT id, username, name, role, employee_id, active, last_login, created_at, created_by FROM users' : `SELECT * FROM ${t}`)));
  tables.forEach((t, i) => out[t] = res[i].results);
  return { app: 'MGU — بوابة الآليات المتحدة المحدودة', app_version: APP_VERSION, exported_at: now(), note: 'كلمات المرور غير مضمّنة. ملفات المرفقات محفوظة في التخزين وتُذكر هنا بياناتها فقط.', tables: out };
}


// ---------- v1.1 restore (merge-safe: only adds rows whose id is free; never overwrites; users/sessions/settings untouched) ----------
const RESTORE_ORDER = [
  ['employees', 'id', { vehicle_id: null }],
  ['vehicles', 'id', { driver_id: 'employees' }],
  ['ledger', 'id', { employee_id: 'employees', vehicle_id: 'vehicles' }],
  ['ledger_month', null, { employee_id: 'employees' }],
  ['opex', 'id', { vehicle_id: 'vehicles', employee_id: 'employees' }],
  ['maintenance', 'id', { employee_id: 'employees', vehicle_id: 'vehicles' }],
  ['maintenance_items', 'id', { maintenance_id: 'maintenance' }],
  ['contacts', 'id', { employee_id: 'employees', vehicle_id: 'vehicles' }],
  ['attachments', 'id', {}],
  ['statements', 'id', { employee_id: 'employees' }],
  ['expense_requests', 'id', { employee_id: 'employees' }],
  ['customers', 'id', {}],
  ['trips', 'id', { employee_id: 'employees', vehicle_id: 'vehicles', customer_id: 'customers' }],
  ['journal', 'id', {}],
  ['journal_lines', 'id', { journal_id: 'journal' }],
  ['audit', 'id', {}],
];
function sameRow(a, b, cols) { for (const c of cols) { const x = a[c] ?? null, y = b[c] ?? null; if (String(x) !== String(y)) return false; } return true; }
async function restoreBackup(env, user, data, apply) {
  if (!data || typeof data !== 'object' || !data.tables || typeof data.tables !== 'object') fail(400, 'الملف ليس نسخة احتياطية من هذا النظام');
  if (!String(data.app || '').includes('MGU')) fail(400, 'الملف ليس نسخة احتياطية من نظام بوابة الآليات');
  const report = { apply, backup_exported_at: data.exported_at || null, backup_version: data.app_version || null, tables: {}, skipped_tables: [] };
  for (const t of ['users', 'settings', 'sessions']) if (data.tables[t]) report.skipped_tables.push(t);
  const ok = {};          // table -> Set of ids that are present and identical (or newly added) after the merge
  const stmts = [];
  for (const [t, pk, refs] of RESTORE_ORDER) {
    const rows = Array.isArray(data.tables[t]) ? data.tables[t] : [];
    const cols = (await env.DB.prepare(`PRAGMA table_info(${t})`).all()).results.map(r => r.name);
    const rep = { in_backup: rows.length, identical: 0, added: 0, conflicts: 0, skipped_missing_parent: 0, examples: [] };
    const existing = new Map();
    for (const r of (await env.DB.prepare(`SELECT * FROM ${t}`).all()).results) existing.set(pk ? Number(r.id) : r.employee_id + '/' + r.month, r);
    ok[t] = new Set();
    for (const row of rows) {
      if (!row || typeof row !== 'object') continue;
      // parent check: a child is only restored when every parent it points to is present and identical
      let orphan = false;
      for (const [fk, parent] of Object.entries(refs)) { if (!parent || row[fk] === null || row[fk] === undefined) continue; if (!ok[parent] || !ok[parent].has(Number(row[fk]))) { orphan = true; break; } }
      const keyCols = cols.filter(c => c in row);
      if (pk && !(Number.isInteger(Number(row.id)) && Number(row.id) > 0)) continue;
      const cur = existing.get(pk ? Number(row.id) : row.employee_id + '/' + row.month) || null;
      if (cur) {
        const cmp = keyCols.filter(c => !['updated_at', 'updated_by', 'updated_by_name'].includes(c) || t === 'audit');
        if (sameRow(cur, row, cmp)) { rep.identical++; if (pk) ok[t].add(Number(row.id)); }
        else { rep.conflicts++; if (rep.examples.length < 5) rep.examples.push({ id: row.id ?? (row.employee_id + '/' + row.month), why: 'يوجد سجل بنفس الرقم ومحتوى مختلف — لم يُستبدل' }); }
        continue;
      }
      if (orphan) { rep.skipped_missing_parent++; continue; }
      rep.added++; if (pk) ok[t].add(Number(row.id));
      if (apply) { const c2 = keyCols.filter(c => row[c] !== undefined); stmts.push(env.DB.prepare(`INSERT INTO ${t} (${c2.join(',')}) VALUES (${c2.map(() => '?').join(',')})`).bind(...c2.map(c => row[c] === undefined ? null : (typeof row[c] === 'object' && row[c] !== null ? JSON.stringify(row[c]) : row[c])))); }
    }
    report.tables[t] = rep;
  }
  report.total_added = Object.values(report.tables).reduce((a, r) => a + r.added, 0);
  report.total_conflicts = Object.values(report.tables).reduce((a, r) => a + r.conflicts, 0);
  if (apply && stmts.length) {
    for (let i = 0; i < stmts.length; i += 80) await env.DB.batch(stmts.slice(i, i + 80));
    await audit(env, user, 'restore_backup', null, null, `استرجاع نسخة احتياطية (دمج): أضيف ${report.total_added} سجلًا، وتُرك ${report.total_conflicts} سجلًا مختلفًا دون استبدال`, null, { exported_at: report.backup_exported_at, added: Object.fromEntries(Object.entries(report.tables).map(([k, v]) => [k, v.added])) });
  }
  return report;
}


// ---------- v1.3: statements, finger signatures, driver expense requests, daily backup ----------
const STMT_DAYS = 30;
const STAFF = ['admin', 'accountant'];
const EXP_KINDS = { diesel: 'ديزل', expense: 'مصروف', other: 'غيره' };
const ledgerSigHash = r => sha256(JSON.stringify(['ledger', r.id, r.employee_id, r.date, r.type, r.description, r.amount_cents, r.category ?? null, r.payment_method ?? null, r.recipient_name ?? null, r.notes ?? null]));
async function readPng(req) {
  const mime = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (mime !== 'image/png') fail(400, 'التوقيع يجب أن يكون صورة PNG');
  const buf = await req.arrayBuffer();
  if (buf.byteLength < 100) fail(400, 'التوقيع فارغ'); if (buf.byteLength > 1024 * 1024) fail(413, 'صورة التوقيع كبيرة جدًا');
  const b = new Uint8Array(buf); if (b[0] !== 0x89 || b[1] !== 0x50 || b[2] !== 0x4e || b[3] !== 0x47) fail(400, 'ملف التوقيع غير صالح');
  return buf;
}
// statement snapshot: what the driver is allowed to see (never the rule, divisors or breakdown)
async function statementData(env, eid, month) {
  if (!/^\d{4}-\d{2}$/.test(month)) fail(400, 'الشهر غير صحيح');
  const e = await env.DB.prepare('SELECT id, emp_no, full_name, phone, job_title FROM employees WHERE id=?').bind(eid).first();
  if (!e) fail(404, 'الموظف غير موجود');
  const s = await getSettings(env);
  const rows = (await env.DB.prepare(`SELECT l.id, l.date, l.type, l.description, l.amount_cents, l.category, l.settle_dir, l.notes, l.sig_at, l.sig_cleared_at, (SELECT MAX(id) FROM attachments a WHERE a.entity='ledger' AND a.entity_id=l.id AND a.kind='signature') AS sig_id FROM ledger l WHERE l.employee_id=? AND l.voided=0 AND substr(l.date,1,7)=? ORDER BY l.date, l.id`).bind(eid, month).all()).results;
  const t = { advance: 0, expense: 0, refund: 0, settlement: 0, diesel: 0, other: 0, count: rows.length };
  for (const r of rows) { t[r.type] += r.amount_cents; if (r.type === 'expense') { if (r.category === 'fuel') t.diesel += r.amount_cents; else t.other += r.amount_cents; } }
  const show_net = s.driver_sees_net === 'on' && s.net_confirmed === 'on';
  let net_cents = null;
  if (show_net) { const lm = await env.DB.prepare('SELECT lines FROM ledger_month WHERE employee_id=? AND month=?').bind(eid, month).first(); let lines = []; try { lines = JSON.parse(lm && lm.lines || '[]'); } catch {} lines = lines.concat(await tripLines(env, eid, month)); net_cents = netFor(s, lines, rows); }
  const content_hash = await sha256(JSON.stringify(['statement', eid, month, rows.map(r => [r.id, r.date, r.type, r.description, r.amount_cents, r.notes ?? null]), show_net, net_cents]));
  return { employee: e, month, entries: rows, totals: t, show_net, net_cents, content_hash, pending: (await env.DB.prepare(`SELECT COUNT(*) n FROM expense_requests WHERE employee_id=? AND status='pending'`).bind(eid).first()).n };
}
function stmtPublic(st, staff, cur) {
  if (!st) return null;
  const o = { id: st.id, employee_id: st.employee_id, month: st.month, created_at: st.created_at, pdf_at: st.pdf_at, size: st.size, expires_at: st.expires_at, revoked: !!st.revoked_at, expired: st.expires_at < now(), signed: !!st.sig_at, sig_at: st.sig_at, sig_user_name: st.sig_user_name, sig_mode: st.sig_mode, created_by_name: st.created_by_name };
  if (cur) { o.pdf_stale = st.content_hash !== cur; o.sig_stale = !!st.sig_at && st.sig_hash !== cur; o.pdf_missing_sig = !!st.sig_at && (!st.pdf_at || st.pdf_at < st.sig_at); }
  if (staff) o.token = st.token;
  return o;
}
async function stmtFor(env, user, id) {
  const st = await env.DB.prepare('SELECT * FROM statements WHERE id=?').bind(id).first();
  if (!st) fail(404, 'الكشف غير موجود');
  if (user.role === 'driver') { const eid = await driverEmployee(env, user); if (st.employee_id !== eid) fail(403, 'لا يمكنك الاطلاع على كشف موظف آخر'); }
  else need(user, STAFF);
  return st;
}
function pdfResponse(obj, name) {
  return new Response(obj.body, { headers: { 'content-type': 'application/pdf', 'cache-control': 'private, no-store', 'content-disposition': `inline; filename*=UTF-8''${encodeURIComponent(name)}`, 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'no-referrer' } });
}
function msgPage(title, text, status) {
  const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>body{font-family:Tajawal,system-ui,sans-serif;background:#141517;color:#F4F4F2;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px;text-align:center}div{max-width:420px;background:#1f2124;border:1px solid #3a3d42;border-radius:16px;padding:26px}h1{font-size:20px;color:#c9a46a}p{color:#bbb;line-height:1.8}</style></head><body><div><h1>${title}</h1><p>${text}</p><p style="font-size:12px">شركة بوابة الآليات المتحدة المحدودة</p></div></body></html>`;
  return new Response(h, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' } });
}
async function publicStatement(env, token) {
  await init(env);
  if (!/^[A-Za-z0-9_-]{30,80}$/.test(token || '')) return msgPage('الرابط غير صالح', 'تأكد من نسخ الرابط كاملًا.', 404);
  const st = await env.DB.prepare('SELECT s.*, e.full_name FROM statements s LEFT JOIN employees e ON e.id=s.employee_id WHERE s.token=?').bind(token).first();
  if (!st || !st.r2_key) return msgPage('الرابط غير صالح', 'هذا الكشف غير موجود.', 404);
  if (st.revoked_at) return msgPage('تم إلغاء هذا الرابط', 'اطلب من الإدارة رابطًا جديدًا لكشف الحساب.', 410);
  if (st.expires_at < now()) return msgPage('انتهت صلاحية الرابط', 'الرابط صالح ٣٠ يومًا. اطلب من الإدارة رابطًا جديدًا، أو افتح كشوفاتك من التطبيق.', 410);
  const obj = await env.FILES.get(st.r2_key); if (!obj) return msgPage('الملف غير موجود', 'اطلب من الإدارة إعادة إنشاء الكشف.', 404);
  return pdfResponse(obj, `كشف-حساب-${st.full_name || ''}-${st.month}.pdf`);
}
async function expReqFor(env, user, id) {
  const r = await env.DB.prepare('SELECT x.*, e.full_name AS employee_name, e.phone AS employee_phone FROM expense_requests x LEFT JOIN employees e ON e.id=x.employee_id WHERE x.id=?').bind(id).first();
  if (!r) fail(404, 'الطلب غير موجود');
  if (user.role === 'driver') { const eid = await driverEmployee(env, user); if (r.employee_id !== eid) fail(403, 'لا يمكنك الاطلاع على طلبات موظف آخر'); }
  else need(user, STAFF);
  return r;
}
const expOut = r => { const o = { ...r }; delete o.photo_key; o.has_photo = !!r.photo_key; return o; };

// daily backup: full DB JSON (same format the restore accepts) in R2 as backups/YYYY-MM-DD.json, last 30 days kept
const BACKUP_KEEP_DAYS = 30;
let backupDayMem = null;
async function runBackup(env, day, by) {
  const data = await backup(env);
  data.note += ' (نسخة يومية تلقائية)';
  const body = JSON.stringify(data);
  await env.FILES.put(`backups/${day}.json`, body, { httpMetadata: { contentType: 'application/json; charset=utf-8' }, customMetadata: { by: by || 'auto', at: now() } });
  const cutoff = new Date(Date.parse(day + 'T00:00:00Z') - (BACKUP_KEEP_DAYS - 1) * 864e5).toISOString().slice(0, 10);
  const del = [];
  let cursor;
  do { const l = await env.FILES.list({ prefix: 'backups/', cursor }); for (const o of l.objects) { const d = o.key.slice(8, 18); if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d < cutoff) del.push(o.key); } cursor = l.truncated ? l.cursor : null; } while (cursor);
  if (del.length) await env.FILES.delete(del);
  await env.DB.prepare(`INSERT INTO sys_state (key, value, at) VALUES ('last_backup', ?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, at=excluded.at`).bind(JSON.stringify({ day, size: body.length, by: by || 'auto', deleted: del.length }), now()).run();
  return { day, size: body.length, deleted: del };
}
async function maybeDailyBackup(env, ctx) {
  const day = todayRiyadh();
  if (backupDayMem === day || !ctx || !ctx.waitUntil) return;
  // claim today's run atomically: only the first authenticated request of the Riyadh day wins
  const r = await env.DB.prepare(`INSERT INTO sys_state (key, value, at) VALUES ('backup_day', ?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, at=excluded.at WHERE sys_state.value < excluded.value`).bind(day, now()).run();
  backupDayMem = day;
  if (!r.meta.changes) return;
  ctx.waitUntil(runBackup(env, day, 'auto').catch(async e => {
    backupDayMem = null;
    try { await env.DB.prepare(`UPDATE sys_state SET value='' WHERE key='backup_day' AND value=?`).bind(day).run(); await env.DB.prepare(`INSERT INTO sys_state (key, value, at) VALUES ('backup_error', ?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, at=excluded.at`).bind(String(e && e.message || e).slice(0, 300), now()).run(); } catch {}
  }));
}
async function listBackups(env) {
  const out = []; let cursor;
  do { const l = await env.FILES.list({ prefix: 'backups/', cursor }); for (const o of l.objects) { const d = o.key.slice(8, 18); if (/^\d{4}-\d{2}-\d{2}$/.test(d)) out.push({ day: d, size: o.size, uploaded: o.uploaded }); } cursor = l.truncated ? l.cursor : null; } while (cursor);
  out.sort((a, b) => a.day < b.day ? 1 : -1);
  const st = await env.DB.prepare(`SELECT key, value, at FROM sys_state WHERE key IN ('last_backup','backup_error')`).all();
  const kv = {}; for (const r of st.results) kv[r.key] = r;
  const last = out[0] || null; const today = todayRiyadh();
  const age = last ? Math.round((Date.parse(today + 'T00:00:00Z') - Date.parse(last.day + 'T00:00:00Z')) / 864e5) : null;
  return { today, items: out, last, age_days: age, warn: !last || age > 2, keep_days: BACKUP_KEEP_DAYS, trigger: 'lazy', last_error: kv.backup_error ? { at: kv.backup_error.at, error: kv.backup_error.value } : null };
}

async function api13(req, env, url, path, m, user) {
  // ----- statements -----
  if (path === '/api/statement-data' && m === 'GET') {
    let eid = parseInt(url.searchParams.get('employee_id'), 10);
    if (user.role === 'driver') { const own = await driverEmployee(env, user); if (eid && eid !== own) fail(403, 'لا يمكنك الاطلاع على كشف موظف آخر'); eid = own; }
    else need(user, STAFF);
    const d = await statementData(env, eid, String(url.searchParams.get('month') || ''));
    const st = await env.DB.prepare('SELECT * FROM statements WHERE employee_id=? AND month=? ORDER BY id DESC LIMIT 1').bind(eid, d.month).first();
    d.statement = stmtPublic(st, user.role !== 'driver', d.content_hash);
    if (user.role === 'driver' && (!st || st.revoked_at)) { const s = await getSettings(env); if (s.driver_sees_ledger !== 'on') fail(403, 'غير مسموح'); d.statement = null; }
    return json(d);
  }
  if (path === '/api/statements' && m === 'GET') {
    if (user.role === 'driver') {
      const eid = await driverEmployee(env, user);
      const rows = (await env.DB.prepare('SELECT * FROM statements WHERE employee_id=? AND r2_key IS NOT NULL AND revoked_at IS NULL ORDER BY month DESC, id DESC').bind(eid).all()).results;
      return json(rows.map(r => stmtPublic(r, false)));
    }
    need(user, STAFF);
    const month = url.searchParams.get('month');
    const rows = (await env.DB.prepare(`SELECT s.*, e.full_name, e.phone FROM statements s LEFT JOIN employees e ON e.id=s.employee_id ${month ? 'WHERE s.month=?' : ''} ORDER BY s.month DESC, s.id DESC LIMIT 500`).bind(...(month ? [month] : [])).all()).results;
    return json(rows.map(r => ({ ...stmtPublic(r, true), full_name: r.full_name, phone: r.phone })));
  }
  if (path === '/api/statements' && m === 'POST') {
    need(user, STAFF);
    const eid = parseInt(url.searchParams.get('employee_id'), 10); const month = String(url.searchParams.get('month') || '');
    const d = await statementData(env, eid, month);
    if ((req.headers.get('content-type') || '').split(';')[0].trim() !== 'application/pdf') fail(400, 'الملف يجب أن يكون PDF');
    const buf = await req.arrayBuffer();
    if (buf.byteLength < 200 || buf.byteLength > 15 * 1024 * 1024) fail(400, 'حجم ملف PDF غير صالح');
    const head = new TextDecoder().decode(new Uint8Array(buf, 0, 5)); if (head !== '%PDF-') fail(400, 'الملف ليس PDF');
    const key = `statements/${eid}/${month}/${crypto.randomUUID()}.pdf`;
    await env.FILES.put(key, buf, { httpMetadata: { contentType: 'application/pdf' } });
    let st = await env.DB.prepare('SELECT * FROM statements WHERE employee_id=? AND month=? AND revoked_at IS NULL AND expires_at>? ORDER BY id DESC LIMIT 1').bind(eid, month, now()).first();
    const exp = new Date(Date.now() + STMT_DAYS * 864e5).toISOString();
    if (st) {
      await env.DB.prepare('UPDATE statements SET r2_key=?, size=?, content_hash=?, show_net=?, pdf_at=?, expires_at=? WHERE id=?').bind(key, buf.byteLength, d.content_hash, d.show_net ? 1 : 0, now(), exp, st.id).run();
      if (st.r2_key && st.r2_key !== key) { try { await env.FILES.delete(st.r2_key); } catch {} }   // old version removed only after the row points to the new one
      await audit(env, user, 'statement', 'statements', st.id, `تحديث كشف حساب ${d.employee.full_name} لشهر ${month}`, { pdf_at: st.pdf_at, content_hash: st.content_hash }, { content_hash: d.content_hash, size: buf.byteLength, expires_at: exp });
    } else {
      const token = newToken();
      const r = await env.DB.prepare('INSERT INTO statements (employee_id, month, token, r2_key, size, content_hash, show_net, created_at, created_by, created_by_name, pdf_at, expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)').bind(eid, month, token, key, buf.byteLength, d.content_hash, d.show_net ? 1 : 0, now(), user.id, user.name, now(), exp).run();
      st = { id: r.meta.last_row_id };
      await audit(env, user, 'statement', 'statements', st.id, `إنشاء كشف حساب ${d.employee.full_name} لشهر ${month} (رابط صالح ${STMT_DAYS} يومًا)`, null, { employee_id: eid, month, size: buf.byteLength, show_net: d.show_net, expires_at: exp });
    }
    st = await env.DB.prepare('SELECT * FROM statements WHERE id=?').bind(st.id).first();
    return json({ ...stmtPublic(st, true, d.content_hash), url: `${url.origin}/s/${st.token}`, employee: d.employee });
  }
  let sm = path.match(/^\/api\/statements\/(\d+)(?:\/(pdf|sig|sign|revoke))?$/);
  if (sm) {
    const id = parseInt(sm[1], 10); const act = sm[2] || '';
    if (act === 'pdf' && m === 'GET') { const st = await stmtFor(env, user, id); if (st.revoked_at && user.role === 'driver') fail(410, 'تم إلغاء هذا الكشف'); const obj = st.r2_key && await env.FILES.get(st.r2_key); if (!obj) fail(404, 'الملف غير موجود'); return pdfResponse(obj, `كشف-حساب-${st.month}.pdf`); }
    if (act === 'sig' && m === 'GET') { const st = await stmtFor(env, user, id); const obj = st.sig_key && await env.FILES.get(st.sig_key); if (!obj) fail(404, 'لا يوجد توقيع'); return new Response(obj.body, { headers: { 'content-type': 'image/png', 'cache-control': 'private, max-age=600' } }); }
    if (act === 'revoke' && m === 'POST') {
      need(user, STAFF); const st = await stmtFor(env, user, id); if (st.revoked_at) fail(409, 'الرابط ملغى مسبقًا');
      await env.DB.prepare('UPDATE statements SET revoked_at=?, revoked_by_name=? WHERE id=?').bind(now(), user.name, id).run();
      await audit(env, user, 'statement_revoke', 'statements', id, `إلغاء رابط كشف الحساب لشهر ${st.month}`, { revoked: false }, { revoked: true });
      return json({ ok: true });
    }
    if (act === 'sign' && m === 'POST') {
      const st = await stmtFor(env, user, id);
      if (st.revoked_at) fail(409, 'الكشف ملغى');
      if (user.role !== 'driver') need(user, STAFF);
      const png = await readPng(req);
      const d = await statementData(env, st.employee_id, st.month);
      const key = `sig/statement/${id}/${crypto.randomUUID()}.png`;
      await env.FILES.put(key, png, { httpMetadata: { contentType: 'image/png' } });
      const ua = (req.headers.get('user-agent') || '').slice(0, 300); const mode = user.role === 'driver' ? 'driver' : 'handed';
      await env.DB.prepare('UPDATE statements SET sig_key=?, sig_at=?, sig_user_id=?, sig_user_name=?, sig_ua=?, sig_hash=?, sig_mode=? WHERE id=?').bind(key, now(), user.id, user.name, ua, d.content_hash, mode, id).run();
      await audit(env, user, 'sign', 'statements', id, `توقيع «أقر بصحة الكشف» — ${d.employee.full_name} — ${st.month}${mode === 'handed' ? ' (على جهاز ' + user.name + ')' : ''}`, { sig_at: st.sig_at || null }, { sig_at: now(), sha256: d.content_hash, mode, ua });
      return json({ ok: true, sig_hash: d.content_hash });
    }
  }
  // ----- finger signature on a ledger entry -----
  let lsm = path.match(/^\/api\/ledger\/(\d+)\/sign$/);
  if (lsm && m === 'POST') {
    const id = parseInt(lsm[1], 10);
    const r = await env.DB.prepare('SELECT * FROM ledger WHERE id=?').bind(id).first(); if (!r) fail(404, 'القيد غير موجود');
    if (user.role === 'driver') {
      const eid = await driverEmployee(env, user); if (r.employee_id !== eid) fail(403, 'لا يمكنك توقيع قيد موظف آخر');
      const s = await getSettings(env); if (s.driver_sees_ledger !== 'on') fail(403, 'غير مسموح');
    } else need(user, STAFF);
    if (r.voided) fail(409, 'لا يمكن توقيع قيد ملغى');
    const png = await readPng(req);
    const hash = await ledgerSigHash(r);
    const key = `att/ledger/${id}/${crypto.randomUUID()}`;
    await env.FILES.put(key, png, { httpMetadata: { contentType: 'image/png' } });
    const ua = (req.headers.get('user-agent') || '').slice(0, 300); const mode = user.role === 'driver' ? 'driver' : 'handed';
    await env.DB.batch([
      env.DB.prepare(`UPDATE attachments SET kind='signature_old' WHERE entity='ledger' AND entity_id=? AND kind='signature'`).bind(id),
      env.DB.prepare('INSERT INTO attachments (entity, entity_id, kind, r2_key, filename, mime, size, uploaded_by, uploaded_by_name, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind('ledger', id, 'signature', key, 'توقيع-السائق.png', 'image/png', png.byteLength, user.id, user.name, now()),
      env.DB.prepare('UPDATE ledger SET sig_at=?, sig_user_id=?, sig_user_name=?, sig_ua=?, sig_hash=?, sig_mode=?, sig_cleared_at=NULL WHERE id=?').bind(now(), user.id, user.name, ua, hash, mode, id),
    ]);
    await audit(env, user, 'sign', 'ledger', id, `توقيع السائق بالإصبع: ${r.description}${mode === 'handed' ? ' (على جهاز ' + user.name + ')' : ''}`, { sig_at: r.sig_at || null }, { sig_at: now(), sha256: hash, mode, ua });
    return json({ ok: true, sig_hash: hash });
  }
  // ----- driver expense requests (pending approval; not in the ledger until approved) -----
  if (path === '/api/expense-requests' && m === 'GET') {
    const st = url.searchParams.get('status');
    if (user.role === 'driver') {
      const eid = await driverEmployee(env, user); const want = url.searchParams.get('employee_id'); if (want && parseInt(want, 10) !== eid) fail(403, 'لا يمكنك الاطلاع على طلبات موظف آخر');
      return json((await env.DB.prepare('SELECT * FROM expense_requests WHERE employee_id=? ORDER BY id DESC LIMIT 300').bind(eid).all()).results.map(expOut));
    }
    need(user, STAFF);
    const rows = (await env.DB.prepare(`SELECT x.*, e.full_name AS employee_name, e.phone AS employee_phone FROM expense_requests x LEFT JOIN employees e ON e.id=x.employee_id ${st ? 'WHERE x.status=?' : ''} ORDER BY CASE x.status WHEN 'pending' THEN 0 ELSE 1 END, x.id DESC LIMIT 500`).bind(...(st ? [st] : [])).all()).results;
    return json(rows.map(expOut));
  }
  if (path === '/api/expense-requests' && m === 'POST') {
    need(user, ['driver']);
    const eid = await driverEmployee(env, user); const d = await body(req);
    if (d.employee_id && parseInt(d.employee_id, 10) !== eid) fail(403, 'لا يمكنك رفع مصروف لموظف آخر');
    const v = await validate(env, { cols: { date: 'date!', description: 'text!', amount_cents: 'money!' } }, { date: d.date || todayRiyadh(), description: d.description, amount_cents: d.amount }, false);
    if (v.date > todayRiyadh()) fail(400, 'التاريخ لا يمكن أن يكون في المستقبل');
    const kind = EXP_KINDS[d.kind] ? d.kind : fail(400, 'اختر النوع: ديزل أو مصروف أو غيره');
    const r = await env.DB.prepare(`INSERT INTO expense_requests (employee_id, user_id, user_name, date, kind, description, amount_cents, status, created_at) VALUES (?,?,?,?,?,?,?,'pending',?)`).bind(eid, user.id, user.name, v.date, kind, v.description, v.amount_cents, now()).run();
    const id = r.meta.last_row_id;
    await audit(env, user, 'expreq_create', 'expense_requests', id, `طلب مصروف من السائق (${EXP_KINDS[kind]}): ${v.description}`, null, { date: v.date, kind, description: v.description, amount_cents: v.amount_cents });
    return json({ id });
  }
  let em = path.match(/^\/api\/expense-requests\/(\d+)(?:\/(photo|approve|reject))?$/);
  if (em) {
    const id = parseInt(em[1], 10); const act = em[2] || '';
    const x = await expReqFor(env, user, id);
    if (!act && m === 'GET') return json(expOut(x));
    if (act === 'photo' && m === 'GET') { const obj = x.photo_key && await env.FILES.get(x.photo_key); if (!obj) fail(404, 'لا توجد صورة'); return new Response(obj.body, { headers: { 'content-type': x.photo_mime || 'image/jpeg', 'cache-control': 'private, max-age=3600', 'x-content-type-options': 'nosniff' } }); }
    if (act === 'photo' && m === 'POST') {
      need(user, ['driver']); if (x.status !== 'pending') fail(409, 'لا يمكن تعديل طلب تمت مراجعته');
      const mime = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(mime)) fail(400, 'الصورة يجب أن تكون JPG أو PNG');
      const buf = await req.arrayBuffer(); if (!buf.byteLength) fail(400, 'ملف فارغ'); if (buf.byteLength > MAX_FILE) fail(413, 'الحد الأقصى للصورة ١٠ ميغابايت');
      const key = `expreq/${id}/${crypto.randomUUID()}`;
      await env.FILES.put(key, buf, { httpMetadata: { contentType: mime } });
      await env.DB.prepare('UPDATE expense_requests SET photo_key=?, photo_mime=?, photo_size=? WHERE id=?').bind(key, mime, buf.byteLength, id).run();
      if (x.photo_key) { try { await env.FILES.delete(x.photo_key); } catch {} }
      await audit(env, user, 'attach', 'expense_requests', id, 'صورة فاتورة لطلب المصروف', null, { size: buf.byteLength, mime });
      return json({ ok: true });
    }
    if (act === 'approve' && m === 'POST') {
      need(user, STAFF); if (x.status !== 'pending') fail(409, 'تمت مراجعة هذا الطلب مسبقًا');
      const d = await body(req);
      const v = await validate(env, { cols: { amount_cents: 'money!', description: 'text!', date: 'date!' } }, { amount_cents: d.amount ?? (x.amount_cents / 100).toFixed(2), description: d.description ?? x.description, date: d.date ?? x.date }, false);
      // claim the request first so a double tap cannot create two entries
      const c = await env.DB.prepare(`UPDATE expense_requests SET status='approving' WHERE id=? AND status='pending'`).bind(id).run();
      if (!c.meta.changes) fail(409, 'تمت مراجعة هذا الطلب مسبقًا');
      let lid;
      try {
        const res = await createEntity(env, 'ledger', ENT.ledger, { employee_id: x.employee_id, date: v.date, type: 'expense', description: v.description, amount_cents: (v.amount_cents / 100).toFixed(2), category: x.kind === 'diesel' ? 'fuel' : null, notes: `من طلب السائق رقم ${id} (${EXP_KINDS[x.kind]})` + (v.amount_cents !== x.amount_cents ? ` — المبلغ المطلوب ${(x.amount_cents / 100).toFixed(2)}` : ''), recipient_name: x.employee_name || null }, user);
        lid = res.id;
      } catch (e) { await env.DB.prepare(`UPDATE expense_requests SET status='pending' WHERE id=?`).bind(id).run(); throw e; }
      const stm = [env.DB.prepare(`UPDATE expense_requests SET status='approved', approved_amount_cents=?, decided_at=?, decided_by=?, decided_by_name=?, ledger_id=? WHERE id=?`).bind(v.amount_cents, now(), user.id, user.name, lid, id),
        env.DB.prepare('UPDATE ledger SET src_request_id=? WHERE id=?').bind(id, lid)];
      if (x.photo_key) stm.push(env.DB.prepare('INSERT INTO attachments (entity, entity_id, kind, r2_key, filename, mime, size, uploaded_by, uploaded_by_name, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind('ledger', lid, 'receipt', x.photo_key, 'فاتورة-من-السائق.jpg', x.photo_mime || 'image/jpeg', x.photo_size || 0, x.user_id, x.user_name, now()));
      await env.DB.batch(stm);
      await audit(env, user, 'expreq_approve', 'expense_requests', id, `اعتماد طلب مصروف ${x.employee_name || ''}: ${v.description} → قيد رقم ${lid}`, { status: 'pending', amount_cents: x.amount_cents }, { status: 'approved', amount_cents: v.amount_cents, ledger_id: lid, category: x.kind === 'diesel' ? 'fuel' : null });
      await autoJournal(env, 'ledger', lid, user);
      return json({ ok: true, ledger_id: lid });
    }
    if (act === 'reject' && m === 'POST') {
      need(user, STAFF); if (x.status !== 'pending') fail(409, 'تمت مراجعة هذا الطلب مسبقًا');
      const d = await body(req); const reason = cleanStr(d.reason, 500); if (!reason) fail(400, 'سبب الرفض مطلوب');
      const c = await env.DB.prepare(`UPDATE expense_requests SET status='rejected', reason=?, decided_at=?, decided_by=?, decided_by_name=? WHERE id=? AND status='pending'`).bind(reason, now(), user.id, user.name, id).run();
      if (!c.meta.changes) fail(409, 'تمت مراجعة هذا الطلب مسبقًا');
      await audit(env, user, 'expreq_reject', 'expense_requests', id, `رفض طلب مصروف ${x.employee_name || ''}: ${x.description}`, { status: 'pending' }, { status: 'rejected', reason });
      return json({ ok: true });
    }
  }
  // ----- daily backups (admin) -----
  if (path === '/api/backups' && m === 'GET') { need(user, ['admin']); return json(await listBackups(env)); }
  if (path === '/api/backups/run' && m === 'POST') { need(user, ['admin']); const r = await runBackup(env, todayRiyadh(), user.username); await audit(env, user, 'backup', null, null, `نسخة احتياطية يدوية في التخزين: ${r.day}`, null, { day: r.day, size: r.size }); return json(r); }
  let bm = path.match(/^\/api\/backups\/(\d{4}-\d{2}-\d{2})$/);
  if (bm && m === 'GET') {
    need(user, ['admin']);
    const obj = await env.FILES.get(`backups/${bm[1]}.json`); if (!obj) fail(404, 'النسخة غير موجودة');
    return new Response(obj.body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'content-disposition': `attachment; filename="mgu-backup-${bm[1]}.json"` } });
  }
  return null;
}

// ---------- router ----------

// ====================== v1.4: trips → statement, auto journal, journal/accounts/trial balance, month dashboard, export data ======================
const AJ_OPEX = { fuel: '5102', maintenance: '5103', tires: '5104', insurance: '5108', salaries: '5201', vehicles: '5109', admin: '5209', other: '5209' };
const PAY_AR = { paid: 'مدفوعة', unpaid: 'غير مدفوعة', partial: 'مدفوعة جزئيًا' };
function cashAcc(pm) { return /بنك|تحويل|شبكة|مدى|bank|transfer/i.test(String(pm || '')) ? '1102' : '1101'; }
async function tripLines(env, eid, month) {
  const r = (await env.DB.prepare(`SELECT price_cents, COUNT(*) n FROM trips WHERE employee_id=? AND voided=0 AND substr(date,1,7)=? GROUP BY price_cents ORDER BY price_cents`).bind(eid, month).all()).results;
  return r.map(x => ({ count: x.n, price_cents: x.price_cents, src: 'trips' }));
}
async function nextEntryNo(env) { const r = await env.DB.prepare('SELECT MAX(entry_no) n FROM journal').first(); return (r && r.n || 0) + 1; }
function ajSpec(name, row, names) {
  if (!row || row.voided) return null;
  const who = names.emp ? ' — ' + names.emp : '';
  if (name === 'trips') {
    const paid = row.pay_status === 'paid';
    return { date: row.date, description: 'نقلة' + (row.invoice_no ? ' فاتورة ' + row.invoice_no : '') + (names.cust ? ' — ' + names.cust : '') + who, doc_no: row.invoice_no, lines: [[paid ? '1101' : '1201', row.price_cents, 0], ['4101', 0, row.price_cents]] };
  }
  if (name === 'ledger') {
    const c = cashAcc(row.payment_method);
    if (row.type === 'advance') return { date: row.date, description: 'سلفة' + who + ' — ' + row.description, doc_no: row.receipt_no, lines: [['1202', row.amount_cents, 0], [c, 0, row.amount_cents]] };
    if (row.type === 'refund') return { date: row.date, description: 'سداد سلفة' + who + ' — ' + row.description, doc_no: row.receipt_no, lines: [[c, row.amount_cents, 0], ['1202', 0, row.amount_cents]] };
    if (row.type === 'expense') { const a = row.category === 'fuel' ? '5102' : (AJ_OPEX[row.category] || '5209'); return { date: row.date, description: (row.category === 'fuel' ? 'ديزل' : 'مصروف') + who + ' — ' + row.description, doc_no: row.receipt_no, lines: [[a, row.amount_cents, 0], [c, 0, row.amount_cents]] }; }
    return null;
  }
  if (name === 'opex') { const c = cashAcc(row.payment_method); return { date: row.date, description: 'مصروف تشغيلي — ' + row.description, doc_no: row.receipt_no || row.reference, lines: [[AJ_OPEX[row.category] || '5209', row.amount_cents, 0], [c, 0, row.amount_cents]] }; }
  return null;
}
// rebuilds the automatic journal entry of one source record (deleted when the record is voided or the setting is off at creation)
async function autoJournal(env, name, id, user) {
  if (!['trips', 'ledger', 'opex'].includes(name)) return;
  try {
    const s = await getSettings(env);
    const old = await env.DB.prepare(`SELECT id, entry_no FROM journal WHERE src_entity=? AND src_id=? AND auto=1`).bind(name, id).first();
    if (!old && s.auto_journal !== 'on') return;
    const row = await env.DB.prepare(`SELECT * FROM ${name} WHERE id=?`).bind(id).first();
    const names = {};
    if (row && row.employee_id) { const e = await env.DB.prepare('SELECT full_name FROM employees WHERE id=?').bind(row.employee_id).first(); names.emp = e && e.full_name; }
    if (row && row.customer_id) { const c = await env.DB.prepare('SELECT name FROM customers WHERE id=?').bind(row.customer_id).first(); names.cust = c && c.name; }
    const sp = ajSpec(name, row, names);
    const st = [];
    if (old) { st.push(env.DB.prepare('DELETE FROM journal_lines WHERE journal_id=?').bind(old.id)); st.push(env.DB.prepare('DELETE FROM journal WHERE id=?').bind(old.id)); }
    if (st.length) await env.DB.batch(st);
    if (!sp) return;
    const no = old ? old.entry_no : await nextEntryNo(env); const t = now();
    const r = await env.DB.prepare(`INSERT INTO journal (entry_no,date,description,ref,doc_no,auto,src_entity,src_id,created_at,created_by,created_by_name,updated_at,updated_by) VALUES (?,?,?,?,?,1,?,?,?,?,?,?,?)`).bind(no, sp.date, sp.description.slice(0, 300), 'تلقائي', sp.doc_no || null, name, id, t, user ? user.id : null, user ? user.name : 'النظام', t, user ? user.id : null).run();
    const jid = r.meta.last_row_id;
    await env.DB.batch(sp.lines.map((l, i) => env.DB.prepare('INSERT INTO journal_lines (journal_id,pos,account_code,debit_cents,credit_cents) VALUES (?,?,?,?,?)').bind(jid, i, l[0], l[1], l[2])));
  } catch (e) { console.error('autoJournal', e && e.stack || e); }
}
function cents(v, allowZero) {
  if (v === null || v === undefined || v === '') return 0;
  const s = String(v).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,،\s]/g, '').replace('٫', '.');
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(s)) fail(400, 'المبلغ غير صحيح');
  const [i, f = ''] = s.split('.'); return parseInt(i, 10) * 100 + parseInt((f + '00').slice(0, 2), 10);
}
async function journalInput(env, d) {
  const date = cleanStr(d.date, 10); if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(400, 'تاريخ القيد غير صحيح');
  const description = cleanStr(d.description, 300); if (!description) fail(400, 'بيان القيد مطلوب');
  if (!Array.isArray(d.lines) || d.lines.length > 40) fail(400, 'أسطر القيد غير صالحة');
  const codes = new Set((await env.DB.prepare('SELECT code FROM accounts').all()).results.map(r => r.code));
  const lines = []; let dr = 0, cr = 0;
  for (const l of d.lines) {
    const code = cleanStr(l.account_code, 20); const a = cents(l.debit), b = cents(l.credit);
    if (!code && !a && !b) continue;
    if (!code || !codes.has(code)) fail(400, 'اختر حسابًا صحيحًا من دليل الحسابات لكل سطر');
    if (code.length === 1) fail(400, 'سجّل القيد على الحسابات الفرعية وليس الرئيسية');
    if ((a && b) || (!a && !b)) fail(400, 'كل سطر إما مدين أو دائن');
    lines.push({ account_code: code, debit_cents: a, credit_cents: b, line_desc: cleanStr(l.line_desc, 300) }); dr += a; cr += b;
  }
  if (lines.length < 2) fail(400, 'القيد يحتاج سطرين على الأقل');
  if (dr !== cr) fail(400, 'القيد غير متوازن: المدين ' + (dr / 100).toFixed(2) + ' والدائن ' + (cr / 100).toFixed(2));
  return { date, description, ref: cleanStr(d.ref, 100), doc_no: cleanStr(d.doc_no, 100), lines, total: dr };
}
async function journalList(env, url) {
  const p = url.searchParams; const where = ['j.voided=0']; const b = [];
  if (p.get('state') === 'voided') where[0] = 'j.voided=1';
  if (p.get('from')) { where.push('j.date>=?'); b.push(p.get('from')); }
  if (p.get('to')) { where.push('j.date<=?'); b.push(p.get('to')); }
  if (p.get('q')) { const like = '%' + p.get('q').replace(/[%_]/g, '') + '%'; where.push('(j.description LIKE ? OR j.doc_no LIKE ? OR CAST(j.entry_no AS TEXT)=?)'); b.push(like, like, p.get('q')); }
  const rows = (await env.DB.prepare(`SELECT j.* FROM journal j WHERE ${where.join(' AND ')} ORDER BY j.date DESC, j.entry_no DESC LIMIT 2000`).bind(...b).all()).results;
  if (!rows.length) return rows;
  const by = {};
  for (let i = 0; i < rows.length; i += 90) {
    const ids = rows.slice(i, i + 90).map(r => r.id);
    const ls = (await env.DB.prepare(`SELECT l.*, a.name account_name FROM journal_lines l LEFT JOIN accounts a ON a.code=l.account_code WHERE l.journal_id IN (${ids.map(() => '?').join(',')}) ORDER BY l.journal_id, l.pos`).bind(...ids).all()).results;
    for (const l of ls) (by[l.journal_id] ||= []).push(l);
  }
  for (const r of rows) { r.lines = by[r.id] || []; r.total_cents = r.lines.reduce((s, l) => s + l.debit_cents, 0); r.balanced = r.lines.reduce((s, l) => s + l.debit_cents - l.credit_cents, 0) === 0; }
  return rows;
}
function monthRange(mo) { return [mo + '-01', mo + '-31']; }
async function dash14(env, url) {
  const t = todayRiyadh(); const mo = /^\d{4}-\d{2}$/.test(url.searchParams.get('month') || '') ? url.searchParams.get('month') : t.slice(0, 7);
  const [f, to] = monthRange(mo); const s = await getSettings(env); const days = parseInt(s.expiry_days, 10) || 30;
  const lim = new Date(Date.parse(t + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10);
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const r = await env.DB.batch([
    q(`SELECT employee_id, COUNT(*) n, SUM(price_cents) s FROM trips WHERE voided=0 AND date>=? AND date<=? GROUP BY employee_id`, f, to),
    q(`SELECT employee_id, lines FROM ledger_month WHERE month=?`, mo),
    q(`SELECT employee_id, type, category, settle_dir, amount_cents, voided FROM ledger WHERE voided=0 AND date>=? AND date<=?`, f, to),
    q(`SELECT category, SUM(amount_cents) s FROM opex WHERE voided=0 AND date>=? AND date<=? GROUP BY category`, f, to),
    q(`SELECT COUNT(*) n, SUM(price_cents) s FROM trips WHERE voided=0 AND COALESCE(pay_status,'unpaid')<>'paid'`),
    q(`SELECT COUNT(*) n FROM journal j WHERE j.voided=0 AND (SELECT SUM(debit_cents)-SUM(credit_cents) FROM journal_lines l WHERE l.journal_id=j.id)<>0`),
    q(`SELECT COUNT(*) n FROM vehicles WHERE archived=0 AND ((insurance_exp IS NOT NULL AND insurance_exp<=?) OR (registration_exp IS NOT NULL AND registration_exp<=?) OR (inspection_exp IS NOT NULL AND inspection_exp<=?) OR (other_doc_exp IS NOT NULL AND other_doc_exp<=?))`, lim, lim, lim, lim),
    q(`SELECT COUNT(*) n FROM employees WHERE archived=0 AND ((iqama_exp IS NOT NULL AND iqama_exp<=?) OR (license_exp IS NOT NULL AND license_exp<=?) OR (passport_exp IS NOT NULL AND passport_exp<=?) OR (emp_other_doc_exp IS NOT NULL AND emp_other_doc_exp<=?))`, lim, lim, lim, lim),
    q(`SELECT id, full_name FROM employees WHERE archived=0`),
    q(`SELECT c.name, SUM(t.price_cents) s, COUNT(*) n FROM trips t JOIN customers c ON c.id=t.customer_id WHERE t.voided=0 AND t.date>=? AND t.date<=? GROUP BY c.id ORDER BY s DESC LIMIT 5`, f, to),
  ]);
  const per = {}; const P = id => (per[id] ||= { employee_id: id, trips: 0, trips_cents: 0, lines: [], rows: [] });
  for (const x of r[0].results) { const p = P(x.employee_id); p.trips = x.n; p.trips_cents = x.s || 0; }
  for (const x of r[1].results) { let l = []; try { l = JSON.parse(x.lines || '[]'); } catch {} if (l.length) P(x.employee_id).lines = l; }
  for (const x of r[2].results) P(x.employee_id).rows.push(x);
  const names = {}; for (const e of r[8].results) names[e.id] = e.full_name;
  let rev = 0, trips = 0, diesel = 0, dexp = 0, adv = 0, netOwed = 0, share = 0; const drivers = [];
  const sd = parseFloat(s.share_divisor) || 3, dd = parseFloat(s.diesel_divisor) || 3;
  for (const p of Object.values(per)) {
    const tl = []; if (p.trips) tl.push({ count: 1, price_cents: p.trips_cents });
    const lines = p.lines.concat(tl);
    let prev = 0, cnt = p.trips; for (const l of p.lines) { prev += (l.count || 0) * (l.price_cents || 0); cnt += (l.count || 0); }
    const rv = prev + p.trips_cents; let dsl = 0, oth = 0, ad = 0;
    for (const x of p.rows) { if (x.type === 'advance') ad += x.amount_cents; else if (x.type === 'expense') { if (x.category === 'fuel') dsl += x.amount_cents; else oth += x.amount_cents; } }
    const net = netFor(s, lines, p.rows);
    rev += rv; trips += cnt; diesel += dsl; dexp += oth; adv += ad; share += Math.round(rv / sd); if (net > 0) netOwed += net;
    drivers.push({ employee_id: p.employee_id, name: names[p.employee_id] || ('#' + p.employee_id), trips: cnt, revenue_cents: rv, share_cents: Math.round(rv / sd), diesel_cents: dsl, advances_cents: ad, expenses_cents: oth, net_cents: net });
  }
  let opexFuel = 0, opexOther = 0; for (const x of r[3].results) { if (x.category === 'fuel') opexFuel += x.s || 0; else opexOther += x.s || 0; }
  drivers.sort((a, b) => b.revenue_cents - a.revenue_cents);
  const totalDiesel = diesel + opexFuel; const totalExp = dexp + opexOther;
  // ربح تقديري = الإيراد − حصص السائقين − (الديزل − ثلث ديزل السائقين المسترد) − المصاريف التشغيلية (مصاريف السائقين تُخصم منهم)
  const profit = rev - share - (totalDiesel - Math.round(diesel / dd)) - opexOther;
  return { month: mo, today: t, revenue_cents: rev, trips, diesel_cents: totalDiesel, expenses_cents: totalExp, advances_cents: adv, net_owed_cents: netOwed, profit_cents: profit, drivers, top_customers: r[9].results,
    alerts: { unpaid_trips: r[4].results[0].n || 0, unpaid_cents: r[4].results[0].s || 0, unbalanced: r[5].results[0].n || 0, veh_expiring: r[6].results[0].n || 0, emp_expiring: r[7].results[0].n || 0 } };
}
async function exportData(env, url) {
  const p = url.searchParams; const mo = p.get('month'); const all = !mo || mo === 'all';
  if (!all && !/^\d{4}-\d{2}$/.test(mo)) fail(400, 'الشهر غير صحيح');
  const [f, to] = all ? ['0000-01-01', '9999-12-31'] : monthRange(mo);
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const r = await env.DB.batch([
    q(`SELECT e.*, v.internal_no vehicle_no, v.plate vehicle_plate FROM employees e LEFT JOIN vehicles v ON v.id=e.vehicle_id WHERE e.archived=0 ORDER BY e.full_name`),
    q(`SELECT v.*, e.full_name driver_name FROM vehicles v LEFT JOIN employees e ON e.id=v.driver_id WHERE v.archived=0 ORDER BY v.internal_no`),
    q(`SELECT name FROM customers WHERE archived=0 ORDER BY name`),
    q(`SELECT t.*, e.full_name employee_name, v.internal_no vehicle_no, v.plate vehicle_plate, c.name customer_name FROM trips t LEFT JOIN employees e ON e.id=t.employee_id LEFT JOIN vehicles v ON v.id=t.vehicle_id LEFT JOIN customers c ON c.id=t.customer_id WHERE t.voided=0 AND t.date>=? AND t.date<=? ORDER BY t.date, t.id`, f, to),
    q(`SELECT l.*, e.full_name employee_name, v.internal_no vehicle_no, v.plate vehicle_plate FROM ledger l LEFT JOIN employees e ON e.id=l.employee_id LEFT JOIN vehicles v ON v.id=l.vehicle_id WHERE l.voided=0 AND l.date>=? AND l.date<=? ORDER BY l.date, l.id`, f, to),
    q(`SELECT o.*, e.full_name employee_name, v.internal_no vehicle_no, v.plate vehicle_plate FROM opex o LEFT JOIN employees e ON e.id=o.employee_id LEFT JOIN vehicles v ON v.id=o.vehicle_id WHERE o.voided=0 AND o.date>=? AND o.date<=? ORDER BY o.date, o.id`, f, to),
    q(`SELECT lm.*, e.full_name employee_name FROM ledger_month lm LEFT JOIN employees e ON e.id=lm.employee_id WHERE lm.month>=? AND lm.month<=?`, f.slice(0, 7), to.slice(0, 7)),
    q(`SELECT code, name, acc_type, nature FROM accounts WHERE archived=0 ORDER BY code`),
  ]);
  const jr = await journalList(env, new URL('http://x/?from=' + f + '&to=' + to));
  return { month: all ? 'all' : mo, settings: await getSettings(env), employees: r[0].results, vehicles: r[1].results, customers: r[2].results.map(x => x.name), trips: r[3].results, ledger: r[4].results, opex: r[5].results, ledger_month: r[6].results.map(x => { let l = []; try { l = JSON.parse(x.lines || '[]'); } catch {} return { employee_id: x.employee_id, employee_name: x.employee_name, month: x.month, lines: l }; }), accounts: r[7].results, journal: jr.reverse() };
}
async function api14(req, env, url, path, m, user) {
  const FINR = ['admin', 'accountant'];
  if (path === '/api/dash14' && m === 'GET') { need(user, FINR); return json(await dash14(env, url)); }
  if (path === '/api/export-data' && m === 'GET') { need(user, FINR); return json(await exportData(env, url)); }
  if (path === '/api/lookup14' && m === 'GET') {
    need(user, FINR);
    const c = (await env.DB.prepare('SELECT id, name, default_price_cents FROM customers WHERE archived=0 ORDER BY name').all()).results;
    const a = (await env.DB.prepare('SELECT code, name, acc_type, nature FROM accounts WHERE archived=0 ORDER BY code').all()).results;
    const pl = (await env.DB.prepare(`SELECT DISTINCT from_place p FROM trips WHERE from_place IS NOT NULL UNION SELECT DISTINCT to_place FROM trips WHERE to_place IS NOT NULL LIMIT 300`).all()).results.map(x => x.p);
    const eq = (await env.DB.prepare(`SELECT DISTINCT equipment p FROM trips WHERE equipment IS NOT NULL LIMIT 200`).all()).results.map(x => x.p);
    return json({ customers: c, accounts: a, places: pl, equipment: eq });
  }
  if (path === '/api/last-price' && m === 'GET') {
    need(user, FINR); const p = url.searchParams; const cid = parseInt(p.get('customer_id'), 10) || null;
    const fr = p.get('from') || null, tt = p.get('to') || null;
    let r = null;
    if (cid && fr && tt) r = await env.DB.prepare(`SELECT price_cents, 'route' src FROM trips WHERE voided=0 AND customer_id=? AND from_place=? AND to_place=? ORDER BY date DESC, id DESC LIMIT 1`).bind(cid, fr, tt).first();
    if (!r && cid) r = await env.DB.prepare(`SELECT price_cents, 'customer' src FROM trips WHERE voided=0 AND customer_id=? ORDER BY date DESC, id DESC LIMIT 1`).bind(cid).first();
    if (!r && cid) { const c = await env.DB.prepare('SELECT default_price_cents price_cents FROM customers WHERE id=?').bind(cid).first(); if (c && c.price_cents) r = { price_cents: c.price_cents, src: 'default' }; }
    if (!r && fr && tt) r = await env.DB.prepare(`SELECT price_cents, 'route' src FROM trips WHERE voided=0 AND from_place=? AND to_place=? ORDER BY date DESC, id DESC LIMIT 1`).bind(fr, tt).first();
    return json(r || {});
  }
  if (path === '/api/accounts' && m === 'GET') { need(user, FINR); return json((await env.DB.prepare('SELECT * FROM accounts ORDER BY code').all()).results); }
  if (path === '/api/accounts' && m === 'POST') {
    need(user, FINR); const d = await body(req);
    const code = cleanStr(d.code, 20), name = cleanStr(d.name, 200); if (!code || !/^\d{1,10}$/.test(code)) fail(400, 'رمز الحساب أرقام فقط'); if (!name) fail(400, 'اسم الحساب مطلوب');
    const types = ['أصول', 'خصوم', 'حقوق ملكية', 'إيرادات', 'مصروفات']; const acc_type = types.includes(d.acc_type) ? d.acc_type : null; const nature = ['مدين', 'دائن'].includes(d.nature) ? d.nature : null;
    if (await env.DB.prepare('SELECT id FROM accounts WHERE code=?').bind(code).first()) fail(409, 'رمز الحساب مستخدم');
    const r = await env.DB.prepare('INSERT INTO accounts (code,name,acc_type,nature,created_at,created_by) VALUES (?,?,?,?,?,?)').bind(code, name, acc_type, nature, now(), user.id).run();
    await audit(env, user, 'create', 'accounts', r.meta.last_row_id, 'حساب: ' + code + ' - ' + name, null, { code, name, acc_type, nature });
    return json({ id: r.meta.last_row_id });
  }
  let ma = path.match(/^\/api\/accounts\/(\d+)$/);
  if (ma && m === 'PUT') {
    need(user, FINR); const d = await body(req); const id = parseInt(ma[1], 10);
    const cur = await env.DB.prepare('SELECT * FROM accounts WHERE id=?').bind(id).first(); if (!cur) fail(404, 'الحساب غير موجود');
    const name = cleanStr(d.name, 200) || cur.name; const types = ['أصول', 'خصوم', 'حقوق ملكية', 'إيرادات', 'مصروفات'];
    const acc_type = types.includes(d.acc_type) ? d.acc_type : cur.acc_type; const nature = ['مدين', 'دائن'].includes(d.nature) ? d.nature : cur.nature;
    const archived = d.archived === true || d.archived === 1 ? 1 : d.archived === false || d.archived === 0 ? 0 : cur.archived;
    await env.DB.prepare('UPDATE accounts SET name=?, acc_type=?, nature=?, archived=?, updated_at=?, updated_by=? WHERE id=?').bind(name, acc_type, nature, archived, now(), user.id, id).run();
    await audit(env, user, 'update', 'accounts', id, 'حساب: ' + cur.code, { name: cur.name, acc_type: cur.acc_type, nature: cur.nature, archived: cur.archived }, { name, acc_type, nature, archived });
    return json({ ok: true });
  }
  if (path === '/api/journal' && m === 'GET') { need(user, FINR); return json(await journalList(env, url)); }
  if (path === '/api/journal' && m === 'POST') {
    need(user, FINR); const v = await journalInput(env, await body(req)); const no = await nextEntryNo(env); const t = now();
    const r = await env.DB.prepare('INSERT INTO journal (entry_no,date,description,ref,doc_no,auto,created_at,created_by,created_by_name,updated_at,updated_by) VALUES (?,?,?,?,?,0,?,?,?,?,?)').bind(no, v.date, v.description, v.ref, v.doc_no, t, user.id, user.name, t, user.id).run();
    const jid = r.meta.last_row_id;
    await env.DB.batch(v.lines.map((l, i) => env.DB.prepare('INSERT INTO journal_lines (journal_id,pos,account_code,debit_cents,credit_cents,line_desc) VALUES (?,?,?,?,?,?)').bind(jid, i, l.account_code, l.debit_cents, l.credit_cents, l.line_desc)));
    await audit(env, user, 'create', 'journal', jid, 'قيد يومية رقم ' + no + ': ' + v.description, null, v);
    return json({ id: jid, entry_no: no });
  }
  let mj = path.match(/^\/api\/journal\/(\d+)(?:\/(void))?$/);
  if (mj && m === 'PUT' && !mj[2]) {
    need(user, FINR); const id = parseInt(mj[1], 10); const cur = await env.DB.prepare('SELECT * FROM journal WHERE id=?').bind(id).first();
    if (!cur) fail(404, 'القيد غير موجود'); if (cur.voided) fail(409, 'لا يمكن تعديل قيد ملغى');
    const v = await journalInput(env, await body(req));
    const oldLines = (await env.DB.prepare('SELECT account_code, debit_cents, credit_cents, line_desc FROM journal_lines WHERE journal_id=? ORDER BY pos').bind(id).all()).results;
    const st = [env.DB.prepare('UPDATE journal SET date=?, description=?, ref=?, doc_no=?, auto=0, updated_at=?, updated_by=? WHERE id=?').bind(v.date, v.description, v.ref, v.doc_no, now(), user.id, id), env.DB.prepare('DELETE FROM journal_lines WHERE journal_id=?').bind(id)];
    v.lines.forEach((l, i) => st.push(env.DB.prepare('INSERT INTO journal_lines (journal_id,pos,account_code,debit_cents,credit_cents,line_desc) VALUES (?,?,?,?,?,?)').bind(id, i, l.account_code, l.debit_cents, l.credit_cents, l.line_desc)));
    await env.DB.batch(st);
    await audit(env, user, 'update', 'journal', id, 'تعديل قيد رقم ' + cur.entry_no, { date: cur.date, description: cur.description, lines: oldLines }, v);
    return json({ ok: true });
  }
  if (mj && m === 'POST' && mj[2] === 'void') {
    need(user, FINR); const id = parseInt(mj[1], 10); const d = await body(req); const reason = cleanStr(d.reason, 500); if (!reason) fail(400, 'سبب الإلغاء مطلوب');
    const cur = await env.DB.prepare('SELECT * FROM journal WHERE id=?').bind(id).first(); if (!cur) fail(404, 'القيد غير موجود');
    await env.DB.prepare('UPDATE journal SET voided=1, void_reason=?, voided_by=?, voided_at=? WHERE id=?').bind(reason, user.id, now(), id).run();
    await audit(env, user, 'void', 'journal', id, 'إلغاء قيد رقم ' + cur.entry_no + ': ' + reason, { voided: 0 }, { voided: 1, reason });
    return json({ ok: true });
  }
  if (path === '/api/trial-balance' && m === 'GET') {
    need(user, FINR); const p = url.searchParams; const f = p.get('from') || '0000-01-01', to = p.get('to') || '9999-12-31';
    const rows = (await env.DB.prepare(`SELECT a.code, a.name, a.acc_type, a.nature, COALESCE(SUM(CASE WHEN j.date>=? AND j.date<=? THEN l.debit_cents END),0) dr, COALESCE(SUM(CASE WHEN j.date>=? AND j.date<=? THEN l.credit_cents END),0) cr, COALESCE(SUM(CASE WHEN j.date<? THEN l.debit_cents-l.credit_cents END),0) open_bal FROM accounts a LEFT JOIN journal_lines l ON l.account_code=a.code LEFT JOIN journal j ON j.id=l.journal_id AND j.voided=0 WHERE length(a.code)>1 GROUP BY a.code ORDER BY a.code`).bind(f, to, f, to, f).all()).results;
    return json({ from: f, to, rows: rows.filter(r => r.dr || r.cr || r.open_bal) });
  }
  if (path === '/api/settings14' && m === 'PUT') {
    need(user, ['admin']); const d = await body(req); const v = d.auto_journal === 'off' ? 'off' : 'on'; const cur = await getSettings(env);
    if (cur.auto_journal !== v) { await env.DB.prepare('INSERT OR REPLACE INTO settings (key,value) VALUES (?,?)').bind('auto_journal', v).run(); await audit(env, user, 'update', 'settings', null, 'القيود التلقائية: ' + (v === 'on' ? 'تشغيل' : 'إيقاف'), { auto_journal: cur.auto_journal }, { auto_journal: v }); }
    return json({ auto_journal: v });
  }
  return null;
}

async function api(req, env, url, ctx) {
  await init(env);
  const path = url.pathname.replace(/\/+$/, '');
  const m = req.method;
  if (m !== 'GET' && m !== 'HEAD') {
    const origin = req.headers.get('origin'); if (origin && origin !== url.origin) fail(403, 'طلب مرفوض');
    if (req.headers.get('x-mgu') !== '1') fail(403, 'طلب مرفوض');
  }
  const user = await currentUser(req, env, url);

  if (path === '/api/state' && m === 'GET') {
    const n = await env.DB.prepare('SELECT COUNT(*) n FROM users').first();
    const out = { setup_needed: n.n === 0, version: APP_VERSION, user: user ? publicUser(user) : null };
    if (user) out.settings = settingsFor(await getSettings(env), user);
    return json(out);
  }
  if (path === '/api/setup' && m === 'POST') {
    const d = await body(req);
    if ((await env.DB.prepare('SELECT COUNT(*) n FROM users').first()).n) fail(409, 'تم إعداد النظام مسبقًا');
    checkUsername(d.username); checkPassword(d.password);
    const name = cleanStr(d.name, 100) || d.username;
    const h = await makeHash(d.password);
    const r = await env.DB.prepare(`INSERT INTO users (username,name,role,pw_hash,pw_salt,pw_iter,created_at) SELECT ?,?,'admin',?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM users)`).bind(d.username, name, h.pw_hash, h.pw_salt, h.pw_iter, now()).run();
    if (!r.meta.changes) fail(409, 'تم إعداد النظام مسبقًا');
    const u = await env.DB.prepare('SELECT * FROM users WHERE username=?').bind(d.username).first();
    await audit(env, u, 'setup', 'users', u.id, 'إنشاء حساب الإدارة الأول', null, { username: u.username, name: u.name, role: 'admin' });
    return json({ ok: true, user: publicUser(u) }, 200, { 'set-cookie': await createSession(env, u, url, true, req) });
  }
  if (path === '/api/login' && m === 'POST') {
    const d = await body(req);
    const u = typeof d.username === 'string' ? await env.DB.prepare('SELECT * FROM users WHERE username=?').bind(d.username.trim()).first() : null;
    if (u && u.locked_until && u.locked_until > now()) fail(429, 'تم إيقاف الدخول مؤقتًا بسبب محاولات خاطئة متكررة. حاول بعد ١٥ دقيقة');
    const ok = u && u.active && typeof d.password === 'string' && safeEq(await pbkdf2(d.password, u.pw_salt, u.pw_iter), u.pw_hash);
    if (!ok) {
      if (u) { const f = (u.fails || 0) + 1; await env.DB.prepare('UPDATE users SET fails=?, locked_until=? WHERE id=?').bind(f >= 8 ? 0 : f, f >= 8 ? new Date(Date.now() + 15 * 6e4).toISOString() : null, u.id).run(); }
      else await pbkdf2('x', 'AAAAAAAAAAAAAAAAAAAAAA==', 1000);
      fail(401, 'اسم المستخدم أو كلمة المرور غير صحيحة');
    }
    await env.DB.prepare('UPDATE users SET fails=0, locked_until=NULL, last_login=? WHERE id=?').bind(now(), u.id).run();
    await audit(env, u, 'login', 'users', u.id, 'تسجيل دخول', null, null);
    return json({ ok: true, user: publicUser(u) }, 200, { 'set-cookie': await createSession(env, u, url, d.remember !== false, req) });
  }
  // v1.2: public activation (single-use link sent by WhatsApp). GET only reads (link previews never consume it).
  if (path === '/api/activate' && m === 'GET') {
    const a = await activationRow(env, url.searchParams.get('t'));
    return json({ username: a.username, name: a.name, role: a.role, expires_at: a.expires_at }, 200, { 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' });
  }
  if (path === '/api/activate' && m === 'POST') {
    const d = await body(req); checkPassword(d.password);
    const a = await activationRow(env, d.t);
    const used = await env.DB.prepare('UPDATE activations SET used_at=? WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>?').bind(now(), a.token_hash, now()).run();
    if (!used.meta.changes) fail(410, 'هذا الرابط استُخدم مسبقًا', { reason: 'used' });
    const h = await makeHash(d.password);
    await env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=?, pw_iter=?, must_change=0, fails=0, locked_until=NULL, last_login=? WHERE id=?').bind(h.pw_hash, h.pw_salt, h.pw_iter, now(), a.user_id).run();
    await env.DB.prepare('UPDATE activations SET revoked_at=? WHERE user_id=? AND used_at IS NULL AND revoked_at IS NULL').bind(now(), a.user_id).run();
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(a.user_id).run();
    const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(a.user_id).first();
    await audit(env, u, 'activate', 'users', u.id, 'تفعيل الحساب وتحديد كلمة المرور من رابط التفعيل', null, null);
    return json({ ok: true, user: publicUser(u) }, 200, { 'set-cookie': await createSession(env, u, url, true, req), 'cache-control': 'no-store' });
  }
  if (path === '/api/logout' && m === 'POST') {
    if (user) await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(user.token_hash).run();
    return json({ ok: true }, 200, { 'set-cookie': setCookie(url, '', 0) });
  }
  if (!user) fail(401, 'يلزم تسجيل الدخول');
  // v1.2: a temporary password set by the admin must be changed before anything else
  if (user.must_change && !(path === '/api/me/password' && m === 'POST')) fail(403, 'يجب تغيير كلمة المرور المؤقتة أولًا', { must_change: true });
  // v1.3: the first authenticated request of each Riyadh day starts the daily backup in the background
  try { await maybeDailyBackup(env, ctx); } catch (e) { console.error('backup claim', e && e.message); }
  const r13 = await api13(req, env, url, path, m, user); if (r13) return r13;

  if (path === '/api/me/password' && m === 'POST') {
    const d = await body(req); checkPassword(d.new_password);
    const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first();
    if (!u.must_change && !safeEq(await pbkdf2(String(d.old_password || ''), u.pw_salt, u.pw_iter), u.pw_hash)) fail(400, 'كلمة المرور الحالية غير صحيحة');
    const h = await makeHash(d.new_password);
    if (u.must_change && safeEq(await pbkdf2(d.new_password, u.pw_salt, u.pw_iter), u.pw_hash)) fail(400, 'اختر كلمة مرور جديدة غير المؤقتة');
    await env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=?, pw_iter=?, must_change=0 WHERE id=?').bind(h.pw_hash, h.pw_salt, h.pw_iter, user.id).run();
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(user.id, user.token_hash).run();
    await audit(env, user, 'password', 'users', user.id, 'تغيير كلمة المرور', null, null);
    return json({ ok: true });
  }
  if (path === '/api/me/prefs' && m === 'PUT') {
    const d = await body(req); const p = parsePrefs(user.prefs);
    if ('theme' in d) { if (!/^[a-z0-9-]{1,24}$/.test(String(d.theme))) fail(400, 'ثيم غير صالح'); p.theme = String(d.theme); }
    await env.DB.prepare('UPDATE users SET prefs=? WHERE id=?').bind(JSON.stringify(p), user.id).run();
    return json({ ok: true, prefs: p });
  }
  if (path === '/api/me' && m === 'GET') {
    const s = await getSettings(env);
    const out = { user: publicUser(user), settings: settingsFor(s, user) };
    if (user.employee_id) {
      const e = await env.DB.prepare('SELECT id, emp_no, full_name, phone, job_title, hire_date, status, vehicle_id, iqama_no, iqama_exp, license_no, license_exp, passport_no, passport_exp, emp_other_doc, emp_other_doc_exp FROM employees WHERE id=?').bind(user.employee_id).first();
      out.employee = e;
      if (e) {
        out.vehicles = (await env.DB.prepare('SELECT id, internal_no, plate, kind, category, make, model, year, insurance_exp, registration_exp, inspection_exp, other_doc, other_doc_exp FROM vehicles WHERE archived=0 AND (driver_id=? OR id=?)').bind(e.id, e.vehicle_id || 0).all()).results;
        if (s.driver_sees_ledger === 'on' || user.role !== 'driver') out.ledger = (await env.DB.prepare('SELECT l.id, l.date, l.type, l.description, l.amount_cents, l.payment_method, l.recipient_name, l.settle_dir, l.category, l.notes, l.recorded_by_name, l.voided, l.void_reason, l.sig_at, l.sig_cleared_at, (SELECT COUNT(*) FROM attachments a WHERE a.entity=\'ledger\' AND a.entity_id=l.id) att_count, (SELECT MAX(id) FROM attachments a WHERE a.entity=\'ledger\' AND a.entity_id=l.id AND a.kind=\'signature\') sig_id FROM ledger l WHERE l.employee_id=? ORDER BY l.date, l.id').bind(e.id).all()).results;
        if (out.ledger) {
          const lmRows = (await env.DB.prepare('SELECT month, lines FROM ledger_month WHERE employee_id=?').bind(e.id).all()).results;
          if (user.role !== 'driver') out.ledger_month = lmRows;
          else if (s.driver_sees_net === 'on' && s.net_confirmed === 'on') {
            // only the final number per month — no revenue, divisors or diesel third
            const tr14 = (await env.DB.prepare(`SELECT substr(date,1,7) month, price_cents, COUNT(*) n FROM trips WHERE employee_id=? AND voided=0 GROUP BY month, price_cents`).bind(e.id).all()).results;
            const mm14 = {}; for (const r of lmRows) { let lines = []; try { lines = JSON.parse(r.lines || '[]'); } catch {} mm14[r.month] = lines; }
            for (const t of tr14) (mm14[t.month] ||= []).push({ count: t.n, price_cents: t.price_cents });
            out.net_by_month = Object.keys(mm14).sort().map(mo => ({ month: mo, net_cents: netFor(s, mm14[mo], out.ledger.filter(x => String(x.date).slice(0, 7) === mo)) }));
          }
        }
        const mt = (await env.DB.prepare('SELECT id, person_name, date, vehicle_text, notes FROM maintenance WHERE archived=0 AND employee_id=? ORDER BY date DESC, id DESC LIMIT 200').bind(e.id).all()).results;
        for (const r of mt) r.items = (await env.DB.prepare('SELECT item, qty FROM maintenance_items WHERE maintenance_id=? ORDER BY pos').bind(r.id).all()).results;
        out.maintenance = mt;
        out.notes = (await env.DB.prepare(`SELECT id, date, description, created_at FROM contacts WHERE source='driver' AND employee_id=? ORDER BY id DESC LIMIT 50`).bind(e.id).all()).results;
      }
    }
    return json(out);
  }
  if (path === '/api/me/note' && m === 'POST') {
    if (!user.employee_id) fail(403, 'الحساب غير مرتبط بسجل موظف');
    const d = await body(req); const text = cleanStr(d.body, 2000); if (!text) fail(400, 'اكتب الملاحظة');
    const e = await env.DB.prepare('SELECT full_name, phone, vehicle_id FROM employees WHERE id=?').bind(user.employee_id).first();
    const t = now();
    const r = await env.DB.prepare(`INSERT INTO contacts (date,person_name,phone,info_type,vehicle_id,employee_id,description,source,recorded_by,recorded_by_name,created_at,created_by,updated_at,updated_by) VALUES (?,?,?,?,?,?,?,'driver',?,?,?,?,?,?)`).bind(todayRiyadh(), e ? e.full_name : user.name, e ? e.phone : null, 'ملاحظة من السائق', e ? e.vehicle_id : null, user.employee_id, text, user.id, user.name, t, user.id, t, user.id).run();
    await audit(env, user, 'create', 'contacts', r.meta.last_row_id, 'ملاحظة من السائق', null, { description: text });
    return json({ ok: true });
  }
  if (path === '/api/settings') {
    if (m === 'GET') return json(settingsFor(await getSettings(env), user));
    if (m === 'PUT') {
      need(user, ['admin']); const d = await body(req); const cur = await getSettings(env); const before = {}, after = {};
      const allowed = { driver_sees_net: ['on', 'off'], driver_sees_ledger: ['on', 'off'], salaries_enabled: ['on', 'off'], net_confirmed: ['on', 'off'], net_include_refund: ['on', 'off'], net_include_settlement: ['on', 'off'] };
      const stmts = [];
      for (const [k, v] of Object.entries(d)) {
        if (k === 'expiry_days') { const n = parseInt(v, 10); if (!(n >= 1 && n <= 365)) fail(400, 'عدد الأيام بين ١ و ٣٦٥'); if (String(n) !== cur[k]) { before[k] = cur[k]; after[k] = String(n); stmts.push(env.DB.prepare('INSERT OR REPLACE INTO settings (key,value) VALUES (?,?)').bind(k, String(n))); } continue; }
        if (k === 'share_divisor' || k === 'diesel_divisor') { const s2 = String(v).trim(); const n = Number(s2); if (!/^\d{1,3}(\.\d{1,2})?$/.test(s2) || !(n > 0)) fail(400, 'المقسوم عليه يجب أن يكون رقمًا أكبر من صفر'); if (s2 !== cur[k]) { before[k] = cur[k]; after[k] = s2; stmts.push(env.DB.prepare('INSERT OR REPLACE INTO settings (key,value) VALUES (?,?)').bind(k, s2)); } continue; }
        if (!allowed[k] || !allowed[k].includes(v)) fail(400, 'إعداد غير صالح');
        if (v !== cur[k]) { before[k] = cur[k]; after[k] = v; stmts.push(env.DB.prepare('INSERT OR REPLACE INTO settings (key,value) VALUES (?,?)').bind(k, v)); }
      }
      if (stmts.length) { await env.DB.batch(stmts); await audit(env, user, 'update', 'settings', null, 'تعديل الإعدادات', before, after); }
      return json(await getSettings(env));
    }
  }
  if (path === '/api/dashboard' && m === 'GET') { need(user, ['admin', 'accountant']); return json(await dashboard(env, url)); }
  if (path === '/api/lookup' && m === 'GET') {
    need(user, ['admin', 'accountant', 'maintenance']);
    const e = (await env.DB.prepare('SELECT id, emp_no, full_name, job_title, phone, vehicle_id, archived FROM employees ORDER BY full_name').all()).results;
    const v = (await env.DB.prepare('SELECT id, internal_no, plate, kind, category, driver_id, archived FROM vehicles ORDER BY internal_no').all()).results;
    if (user.role === 'maintenance') e.forEach(x => { delete x.phone; });
    return json({ employees: e, vehicles: v });
  }
  if (path === '/api/backup' && m === 'GET') {
    need(user, ['admin']);
    await audit(env, user, 'backup', null, null, 'تصدير نسخة احتياطية كاملة', null, null);
    return json(await backup(env), 200, { 'content-disposition': `attachment; filename="mgu-backup-${todayRiyadh()}.json"` });
  }
  if (path === '/api/audit' && m === 'GET') {
    need(user, ['admin']);
    const p = url.searchParams; const w = []; const b = [];
    if (p.get('entity')) { w.push('entity=?'); b.push(p.get('entity')); }
    if (p.get('user_id')) { w.push('user_id=?'); b.push(p.get('user_id')); }
    if (p.get('action')) { w.push('action=?'); b.push(p.get('action')); }
    if (p.get('from')) { w.push('at>=?'); b.push(p.get('from')); }
    if (p.get('to')) { w.push('at<=?'); b.push(p.get('to') + 'T23:59:59Z'); }
    if (p.get('q')) { w.push('(summary LIKE ? OR before_json LIKE ? OR after_json LIKE ? OR user_name LIKE ?)'); const l = '%' + p.get('q') + '%'; b.push(l, l, l, l); }
    const { results } = await env.DB.prepare(`SELECT * FROM audit ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY id DESC LIMIT 1000`).bind(...b).all();
    return json(results);
  }
  // users (admin)
  if (path === '/api/users' && m === 'GET') { need(user, ['admin']); return json((await env.DB.prepare(`SELECT u.id, u.username, u.name, u.role, u.employee_id, u.active, u.last_login, u.created_at, u.phone, u.must_change, e.full_name employee_name, e.phone employee_phone,
      (SELECT MAX(a.created_at) FROM activations a WHERE a.user_id=u.id) act_sent_at,
      (SELECT MAX(a.used_at) FROM activations a WHERE a.user_id=u.id) act_used_at,
      (SELECT COUNT(*) FROM activations a WHERE a.user_id=u.id AND a.used_at IS NULL AND a.revoked_at IS NULL AND a.expires_at>?) act_open
      FROM users u LEFT JOIN employees e ON e.id=u.employee_id ORDER BY u.id`).bind(now()).all()).results); }
  if (path === '/api/users' && m === 'POST') {
    need(user, ['admin']); const d = await body(req);
    checkUsername(d.username);
    // v1.2: the password is optional — without one the user sets his own from the single-use activation link;
    // with one it is a TEMPORARY password that must be changed at first login.
    const temp = d.password !== undefined && d.password !== null && d.password !== '';
    if (temp) checkPassword(d.password);
    const phone = cleanPhone(d.phone);
    if (!ROLES.includes(d.role)) fail(400, 'دور غير صالح');
    const name = cleanStr(d.name, 100); if (!name) fail(400, 'الاسم مطلوب');
    let eid = d.employee_id ? parseInt(d.employee_id, 10) : null;
    if (eid) { const e = await env.DB.prepare('SELECT id FROM employees WHERE id=?').bind(eid).first(); if (!e) fail(400, 'الموظف غير موجود'); }
    if (d.role === 'driver' && !eid) fail(400, 'حساب السائق يجب ربطه بسجل موظف');
    if (await env.DB.prepare('SELECT id FROM users WHERE username=?').bind(d.username).first()) fail(409, 'اسم المستخدم مستخدم مسبقًا');
    const h = await makeHash(temp ? d.password : newToken());
    const r = await env.DB.prepare('INSERT INTO users (username,name,role,employee_id,pw_hash,pw_salt,pw_iter,created_at,created_by,must_change,phone) VALUES (?,?,?,?,?,?,?,?,?,?,?)').bind(d.username, name, d.role, eid, h.pw_hash, h.pw_salt, h.pw_iter, now(), user.id, temp ? 1 : 0, phone).run();
    const uid = r.meta.last_row_id;
    await audit(env, user, 'create', 'users', uid, 'مستخدم: ' + d.username, null, { username: d.username, name, role: d.role, employee_id: eid, phone, password: temp ? '(كلمة مرور مؤقتة — تُغيَّر عند أول دخول)' : '(يحددها المستخدم من رابط التفعيل)' });
    const act = await issueActivation(env, uid, user.id);
    await audit(env, user, 'activation_link', 'users', uid, 'إنشاء رابط تفعيل لـ ' + d.username + ' (صالح ٧ أيام، لمرة واحدة)', null, { expires_at: act.expires_at });
    return json({ id: uid, activation: act });
  }
  let mu = path.match(/^\/api\/users\/(\d+)$/);
  if (mu && m === 'PUT') {
    need(user, ['admin']); const id = parseInt(mu[1], 10); const d = await body(req);
    const cur = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(id).first(); if (!cur) fail(404, 'غير موجود');
    const upd = {};
    if ('name' in d) { const n = cleanStr(d.name, 100); if (!n) fail(400, 'الاسم مطلوب'); upd.name = n; }
    if ('role' in d) { if (!ROLES.includes(d.role)) fail(400, 'دور غير صالح'); upd.role = d.role; }
    if ('employee_id' in d) { const eid = d.employee_id ? parseInt(d.employee_id, 10) : null; if (eid && !(await env.DB.prepare('SELECT id FROM employees WHERE id=?').bind(eid).first())) fail(400, 'الموظف غير موجود'); upd.employee_id = eid; }
    if ('active' in d) upd.active = d.active ? 1 : 0;
    if ('phone' in d) upd.phone = cleanPhone(d.phone);
    const role = upd.role ?? cur.role; const eidF = 'employee_id' in upd ? upd.employee_id : cur.employee_id;
    if (role === 'driver' && !eidF) fail(400, 'حساب السائق يجب ربطه بسجل موظف');
    if (id === user.id && (upd.active === 0 || (upd.role && upd.role !== 'admin'))) fail(400, 'لا يمكنك إيقاف حسابك أو تغيير دورك');
    if (cur.role === 'admin' && (role !== 'admin' || upd.active === 0)) { const c = await env.DB.prepare(`SELECT COUNT(*) n FROM users WHERE role='admin' AND active=1 AND id<>?`).bind(id).first(); if (!c.n) fail(400, 'يجب أن يبقى حساب إدارة واحد على الأقل'); }
    const before = {}, after = {};
    for (const k of Object.keys(upd)) if ((cur[k] ?? null) !== upd[k]) { before[k] = cur[k] ?? null; after[k] = upd[k]; }
    if (d.password) { checkPassword(d.password); Object.assign(upd, await makeHash(d.password)); upd.fails = 0; upd.locked_until = null; if (id !== user.id) { upd.must_change = 1; after.password = '(كلمة مرور مؤقتة — تُغيَّر عند أول دخول)'; } else after.password = '(تم تعيين كلمة مرور جديدة)'; }
    const ks = Object.keys(upd);
    if (ks.length) await env.DB.prepare(`UPDATE users SET ${ks.map(k => k + '=?').join(',')} WHERE id=?`).bind(...ks.map(k => upd[k]), id).run();
    if (upd.active === 0 || d.password || upd.role) await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(id).run();
    if (Object.keys(after).length) await audit(env, user, 'update', 'users', id, 'مستخدم: ' + cur.username, before, after);
    return json({ ok: true });
  }
  let ma = path.match(/^\/api\/users\/(\d+)\/activation$/);
  if (ma && m === 'POST') {
    need(user, ['admin']); const id = parseInt(ma[1], 10);
    const cur = await env.DB.prepare('SELECT id, username, active FROM users WHERE id=?').bind(id).first(); if (!cur) fail(404, 'غير موجود');
    if (!cur.active) fail(400, 'الحساب موقوف — فعّله أولًا');
    const act = await issueActivation(env, id, user.id);
    await audit(env, user, 'activation_link', 'users', id, 'رابط تفعيل جديد لـ ' + cur.username + ' (الروابط السابقة أُلغيت)', null, { expires_at: act.expires_at });
    return json(act);
  }
  if (path === '/api/ledger-month') {
    const p = url.searchParams;
    if (m === 'GET') {
      const eid = parseInt(p.get('employee_id'), 10); const month = p.get('month') || '';
      if (!/^\d{4}-\d{2}$/.test(month) || !eid) fail(400, 'بيانات غير صالحة');
      need(user, ['admin', 'accountant']);   // v1.1: drivers never read the invoice lines (revenue breakdown)
      const r = await env.DB.prepare('SELECT * FROM ledger_month WHERE employee_id=? AND month=?').bind(eid, month).first();
      const trip_lines = await tripLines(env, eid, month);
      return json(r ? { ...r, lines: JSON.parse(r.lines || '[]'), trip_lines } : { employee_id: eid, month, lines: [], notes: null, trip_lines });
    }
    if (m === 'PUT') {
      need(user, ['admin', 'accountant']); const d = await body(req);
      const eid = parseInt(d.employee_id, 10); const month = String(d.month || '');
      if (!/^\d{4}-\d{2}$/.test(month)) fail(400, 'الشهر غير صحيح');
      if (!eid || !(await env.DB.prepare('SELECT id FROM employees WHERE id=?').bind(eid).first())) fail(400, 'الموظف غير موجود');
      if (!Array.isArray(d.lines) || d.lines.length > 50) fail(400, 'بيانات الفواتير غير صالحة');
      const lines = [];
      for (const l of d.lines) {
        const c = String(l.count ?? '').trim(), pr = String(l.price ?? '').trim();
        if (!c && !pr) continue;
        if (!/^\d{1,6}$/.test(c)) fail(400, 'عدد الفواتير يجب أن يكون رقمًا صحيحًا');
        if (!/^\d{1,9}(\.\d{1,2})?$/.test(pr)) fail(400, 'السعر غير صحيح');
        const [i, f = ''] = pr.split('.');
        lines.push({ count: parseInt(c, 10), price_cents: parseInt(i, 10) * 100 + parseInt((f + '00').slice(0, 2), 10) });
      }
      const notes = cleanStr(d.notes, 1000);
      const cur = await env.DB.prepare('SELECT * FROM ledger_month WHERE employee_id=? AND month=?').bind(eid, month).first();
      const before = cur ? { lines: JSON.parse(cur.lines || '[]'), notes: cur.notes } : null;
      await env.DB.prepare('INSERT OR REPLACE INTO ledger_month (employee_id,month,lines,notes,updated_at,updated_by,updated_by_name) VALUES (?,?,?,?,?,?,?)').bind(eid, month, JSON.stringify(lines), notes, now(), user.id, user.name).run();
      const emp = await env.DB.prepare('SELECT full_name FROM employees WHERE id=?').bind(eid).first();
      await audit(env, user, cur ? 'update' : 'create', 'ledger_month', eid, `فواتير شهر ${month}: ${emp.full_name}`, before, { month, lines, notes });
      return json({ ok: true, lines, notes });
    }
  }

  // ---------- v1.1 endpoints ----------
  if (path === '/api/suggest' && m === 'GET') {
    need(user, ['admin', 'accountant', 'maintenance']);
    const fin = user.role !== 'maintenance'; const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
    const st = [
      q(`SELECT i.item AS v, COUNT(*) n, (SELECT qty FROM maintenance_items x WHERE x.item=i.item AND x.qty IS NOT NULL ORDER BY x.id DESC LIMIT 1) AS last_qty FROM maintenance_items i JOIN maintenance mm ON mm.id=i.maintenance_id AND mm.archived=0 GROUP BY i.item ORDER BY n DESC LIMIT 300`),
      q(`SELECT person_name AS v, COUNT(*) n FROM maintenance WHERE archived=0 GROUP BY person_name ORDER BY n DESC LIMIT 300`),
      q(`SELECT vehicle_text AS v, COUNT(*) n FROM maintenance WHERE archived=0 AND vehicle_text IS NOT NULL GROUP BY vehicle_text ORDER BY n DESC LIMIT 100`),
    ];
    if (fin) st.push(
      q(`SELECT description AS v, type, COUNT(*) n FROM ledger WHERE voided=0 GROUP BY description, type ORDER BY n DESC LIMIT 300`),
      q(`SELECT description AS v, category, COUNT(*) n FROM opex WHERE voided=0 GROUP BY description, category ORDER BY n DESC LIMIT 300`),
      q(`SELECT recipient_name AS v, COUNT(*) n FROM ledger WHERE recipient_name IS NOT NULL GROUP BY recipient_name ORDER BY n DESC LIMIT 100`),
      q(`SELECT info_type AS v, COUNT(*) n FROM contacts WHERE info_type IS NOT NULL GROUP BY info_type ORDER BY n DESC LIMIT 50`),
      q(`SELECT reference AS v, COUNT(*) n FROM opex WHERE reference IS NOT NULL GROUP BY reference ORDER BY n DESC LIMIT 50`));
    const r = await env.DB.batch(st);
    const out = { items: r[0].results, persons: r[1].results, vehicle_texts: r[2].results };
    if (fin) Object.assign(out, { ledger_desc: r[3].results, opex_desc: r[4].results, recipients: r[5].results, info_types: r[6].results, references: r[7].results });
    return json(out);
  }
  if (path === '/api/search' && m === 'GET') {
    const term = (url.searchParams.get('q') || '').trim().slice(0, 80);
    if (term.length < 2) return json({ results: [] });
    const like = '%' + term.replace(/[%_]/g, '') + '%'; const out = [];
    const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
    if (user.role === 'driver') {
      const eid = await driverEmployee(env, user); const s = await getSettings(env);
      const st = [q(`SELECT m.id, m.date, m.person_name t, (SELECT GROUP_CONCAT(item, '، ') FROM maintenance_items WHERE maintenance_id=m.id) d FROM maintenance m WHERE m.archived=0 AND m.employee_id=? AND (m.notes LIKE ? OR m.id IN (SELECT maintenance_id FROM maintenance_items WHERE item LIKE ?)) ORDER BY m.date DESC LIMIT 10`, eid, like, like)];
      if (s.driver_sees_ledger === 'on') st.push(q(`SELECT id, date, description t, amount_cents a, type FROM ledger WHERE employee_id=? AND voided=0 AND (description LIKE ? OR notes LIKE ?) ORDER BY date DESC LIMIT 10`, eid, like, like));
      const r = await env.DB.batch(st);
      r[0].results.forEach(x => out.push({ kind: 'maintenance', id: x.id, title: 'صيانة: ' + (x.d || ''), sub: x.date }));
      if (r[1]) r[1].results.forEach(x => out.push({ kind: 'ledger', id: x.id, title: x.t, sub: x.date, amount_cents: x.a, type: x.type }));
      return json({ results: out });
    }
    const fin = user.role !== 'maintenance'; const st = [];
    st.push(q(`SELECT m.id, m.date, m.person_name t, (SELECT GROUP_CONCAT(item, '، ') FROM maintenance_items WHERE maintenance_id=m.id) d FROM maintenance m WHERE m.archived=0 AND (m.person_name LIKE ? OR m.vehicle_text LIKE ? OR m.notes LIKE ? OR m.id IN (SELECT maintenance_id FROM maintenance_items WHERE item LIKE ?)) ORDER BY m.date DESC LIMIT 8`, like, like, like, like));
    if (fin) st.push(
      q(`SELECT id, full_name t, emp_no, job_title, phone FROM employees WHERE archived=0 AND (full_name LIKE ? OR emp_no LIKE ? OR phone LIKE ? OR job_title LIKE ? OR iqama_no LIKE ?) ORDER BY full_name LIMIT 8`, like, like, like, like, like),
      q(`SELECT id, internal_no t, plate, kind FROM vehicles WHERE archived=0 AND (internal_no LIKE ? OR plate LIKE ? OR kind LIKE ? OR make LIKE ? OR model LIKE ?) ORDER BY internal_no LIMIT 8`, like, like, like, like, like),
      q(`SELECT l.id, l.date, l.description t, l.amount_cents a, l.type, l.employee_id, e.full_name en FROM ledger l LEFT JOIN employees e ON e.id=l.employee_id WHERE l.voided=0 AND (l.description LIKE ? OR l.notes LIKE ? OR l.recipient_name LIKE ? OR e.full_name LIKE ?) ORDER BY l.date DESC LIMIT 8`, like, like, like, like),
      q(`SELECT id, date, description t, amount_cents a, category FROM opex WHERE voided=0 AND (description LIKE ? OR reference LIKE ? OR notes LIKE ?) ORDER BY date DESC LIMIT 8`, like, like, like),
      q(`SELECT id, date, person_name t, description d FROM contacts WHERE archived=0 AND (person_name LIKE ? OR description LIKE ? OR notes LIKE ? OR phone LIKE ?) ORDER BY date DESC LIMIT 8`, like, like, like, like));
    const r = await env.DB.batch(st);
    r[0].results.forEach(x => out.push({ kind: 'maintenance', id: x.id, title: x.t, sub: x.date + (x.d ? ' · ' + x.d : '') }));
    if (fin) {
      r[1].results.forEach(x => out.push({ kind: 'employees', id: x.id, title: x.t, sub: [x.emp_no, x.job_title].filter(Boolean).join(' · ') }));
      r[2].results.forEach(x => out.push({ kind: 'vehicles', id: x.id, title: x.t, sub: [x.plate, x.kind].filter(Boolean).join(' · ') }));
      r[3].results.forEach(x => out.push({ kind: 'ledger', id: x.id, eid: x.employee_id, title: x.t, sub: x.date + ' · ' + (x.en || ''), amount_cents: x.a, type: x.type }));
      r[4].results.forEach(x => out.push({ kind: 'opex', id: x.id, title: x.t, sub: x.date, amount_cents: x.a, category: x.category }));
      r[5].results.forEach(x => out.push({ kind: 'contacts', id: x.id, title: x.t, sub: x.date + (x.d ? ' · ' + x.d.slice(0, 60) : '') }));
    }
    return json({ results: out });
  }
  if (path === '/api/notifications' && m === 'GET') {
    const s = await getSettings(env); const days = parseInt(s.expiry_days, 10) || 30; const t = todayRiyadh();
    const lim = new Date(Date.parse(t + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10);
    const VD = [['insurance_exp', 'التأمين'], ['registration_exp', 'الاستمارة'], ['inspection_exp', 'الفحص الدوري'], ['other_doc_exp', null]];
    const ED = [['iqama_exp', 'الإقامة'], ['license_exp', 'رخصة القيادة'], ['passport_exp', 'الجواز'], ['emp_other_doc_exp', null]];
    let vs, es, notes = [];
    if (user.role === 'driver') {
      const eid = await driverEmployee(env, user);
      es = (await env.DB.prepare('SELECT * FROM employees WHERE id=?').bind(eid).all()).results;
      vs = (await env.DB.prepare('SELECT v.* FROM vehicles v WHERE v.archived=0 AND (v.driver_id=? OR v.id=(SELECT vehicle_id FROM employees WHERE id=?))').bind(eid, eid).all()).results;
    } else {
      vs = (await env.DB.prepare('SELECT * FROM vehicles WHERE archived=0').all()).results;
      es = user.role === 'maintenance' ? [] : (await env.DB.prepare('SELECT * FROM employees WHERE archived=0').all()).results;
      if (user.role !== 'maintenance') notes = (await env.DB.prepare(`SELECT id, date, person_name, description, created_at FROM contacts WHERE source='driver' AND archived=0 AND created_at>=? ORDER BY id DESC LIMIT 30`).bind(new Date(Date.now() - 30 * 864e5).toISOString()).all()).results;
    }
    const out = [];
    for (const v of vs) for (const [k, l] of VD) if (v[k] && v[k] <= lim) out.push({ key: `v${v.id}-${k}-${v[k]}`, kind: 'doc', entity: 'vehicles', id: v.id, title: (l || v.other_doc || 'مستند') + ' — ' + v.internal_no + (v.plate ? ' (' + v.plate + ')' : ''), date: v[k] });
    for (const e of es) for (const [k, l] of ED) if (e[k] && e[k] <= lim) out.push({ key: `e${e.id}-${k}-${e[k]}`, kind: 'doc', entity: 'employees', id: e.id, title: (l || e.emp_other_doc || 'مستند') + ' — ' + e.full_name, date: e[k] });
    out.sort((a, b) => a.date < b.date ? -1 : 1);
    for (const n of notes) out.push({ key: `n${n.id}`, kind: 'note', entity: 'contacts', id: n.id, title: 'ملاحظة من ' + n.person_name, sub: (n.description || '').slice(0, 120), date: n.date, at: n.created_at });
    // v1.3: driver expense requests waiting for approval (staff) / decisions on the driver's own requests (driver)
    let pending = 0;
    if (user.role === 'admin' || user.role === 'accountant') {
      const px = (await env.DB.prepare(`SELECT x.id, x.date, x.kind, x.description, x.amount_cents, x.created_at, e.full_name FROM expense_requests x LEFT JOIN employees e ON e.id=x.employee_id WHERE x.status='pending' ORDER BY x.id DESC LIMIT 50`).all()).results;
      pending = px.length;
      for (const x of px) out.unshift({ key: `x${x.id}`, kind: 'expreq', entity: 'expense_requests', id: x.id, title: 'طلب مصروف بانتظار الاعتماد — ' + (x.full_name || ''), sub: (x.description || '').slice(0, 100) + ' · ' + (x.amount_cents / 100).toFixed(2), date: x.date, at: x.created_at });
    } else if (user.role === 'driver') {
      const eid = await driverEmployee(env, user);
      const dx = (await env.DB.prepare(`SELECT id, date, description, status, reason, decided_at FROM expense_requests WHERE employee_id=? AND status IN ('approved','rejected') AND decided_at>=? ORDER BY id DESC LIMIT 20`).bind(eid, new Date(Date.now() - 14 * 864e5).toISOString()).all()).results;
      for (const x of dx) out.push({ key: `x${x.id}-${x.status}`, kind: 'expreq', entity: 'expense_requests', id: x.id, title: (x.status === 'approved' ? 'تم اعتماد مصروفك: ' : 'تم رفض مصروفك: ') + (x.description || ''), sub: x.status === 'rejected' ? 'السبب: ' + (x.reason || '') : '', date: x.date, at: x.decided_at });
    }
    return json({ today: t, days, items: out, pending_requests: pending });
  }
  if (path === '/api/restore' && m === 'POST') {
    need(user, ['admin']); const d = await body(req);
    return json(await restoreBackup(env, user, d.data, d.apply === true));
  }
  let ms = path.match(/^\/api\/users\/(\d+)\/sessions$/);
  if (ms && m === 'GET') {
    need(user, ['admin']);
    const rows = (await env.DB.prepare('SELECT token_hash, created_at, expires_at, last_seen, remember, ua FROM sessions WHERE user_id=? AND expires_at>? ORDER BY COALESCE(last_seen, created_at) DESC').bind(parseInt(ms[1], 10), now()).all()).results;
    return json(rows.map(r => ({ id: r.token_hash.slice(0, 12), created_at: r.created_at, expires_at: r.expires_at, last_seen: r.last_seen, remember: r.remember !== 0, ua: r.ua, current: r.token_hash === user.token_hash })));
  }
  if (ms && m === 'DELETE') {
    need(user, ['admin']); const uid = parseInt(ms[1], 10);
    const r = await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(uid, user.token_hash).run();
    await audit(env, user, 'update', 'users', uid, 'إنهاء جلسات الدخول النشطة', null, { sessions_ended: r.meta.changes });
    return json({ ok: true, ended: r.meta.changes });
  }
  if (path === '/api/files' && m === 'POST') return json(await uploadFile(req, env, url, user));
  let mf = path.match(/^\/api\/files\/(\d+)$/);
  if (mf && m === 'GET') return serveFile(env, parseInt(mf[1], 10), user);
  // generic entities
  if (user && user.role !== 'driver') { const r14 = await api14(req, env, url, path, m, user); if (r14) return r14; }
  const g = path.match(/^\/api\/(employees|vehicles|ledger|opex|contacts|maintenance|customers|trips)(?:\/(\d+))?(?:\/(archive|restore))?$/);
  if (g) {
    const name = g[1]; const ent = ENT[name]; const id = g[2] ? parseInt(g[2], 10) : null; const act = g[3];
    if (user.role !== 'driver') need(user, ent.r);
    else if (!['employees', 'ledger', 'maintenance', 'vehicles'].includes(name) || m !== 'GET') fail(403, 'غير مسموح');
    if (!id && m === 'GET') return json(await listEntity(env, name, ent, url, user));
    if (!id && m === 'POST') { const r = await createEntity(env, name, ent, await body(req), user); await autoJournal(env, name, r.id, user); return json(r); }
    if (id && !act && m === 'GET') return json(await getOne(env, name, ent, id, user));
    if (id && !act && m === 'PUT') { const r = await updateEntity(env, name, ent, id, await body(req), user); await autoJournal(env, name, id, user); return json(r); }
    if (id && act && m === 'POST') { const r = await archiveEntity(env, name, ent, id, act === 'archive' ? await body(req) : {}, user, act === 'restore'); await autoJournal(env, name, id, user); return json(r); }
  }
  fail(404, 'غير موجود');
}

const SEC = {
  'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'referrer-policy': 'same-origin',
  'permissions-policy': 'geolocation=(), microphone=(), camera=(self)',
  'content-security-policy': "default-src 'self'; script-src 'self' https://cdn.sheetjs.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      try { const r = await api(req, env, url, ctx); if (RENEW.has(req) && !r.headers.has('set-cookie')) { try { r.headers.append('set-cookie', RENEW.get(req)); } catch {} } for (const [k, v] of Object.entries(SEC)) if (!r.headers.has(k)) { try { r.headers.set(k, v); } catch {} } return r; }
      catch (e) { if (e instanceof HttpError) return json({ error: e.message, ...(e.extra || {}) }, e.status); console.error(e && e.stack || e); return json({ error: 'خطأ في الخادم، حاول مرة أخرى' }, 500); }
    }
    // v1.3: public tokenized statement link (PDF, 30 days, revocable)
    const sp = url.pathname.match(/^\/s\/([A-Za-z0-9_-]+)\/?$/);
    if (sp && (req.method === 'GET' || req.method === 'HEAD')) { try { return await publicStatement(env, sp[1]); } catch (e) { console.error(e && e.stack || e); return msgPage('خطأ', 'حدث خطأ، حاول مرة أخرى.', 500); } }
    if (url.pathname === '/_worker.js' || url.pathname.startsWith('/tab-site')) return new Response('Not found', { status: 404 });
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SEC)) out.headers.set(k, v);
    if (url.pathname === '/sw.js' || url.pathname === '/' || url.pathname.endsWith('.html') || url.pathname === '/help' || url.pathname === '/help/') out.headers.set('cache-control', 'no-cache');
    if (url.pathname === '/activate' || url.pathname === '/activate/') { out.headers.set('cache-control', 'no-store'); out.headers.set('referrer-policy', 'no-referrer'); }
    return out;
  },
};
