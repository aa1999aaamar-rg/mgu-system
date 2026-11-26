/* بوابة الآليات المتحدة المحدودة — النظام الداخلي (MGU) */
'use strict';
var APP_VERSION = '1.4';
var CL = [
  ['1.3', '٢٤ أكتوبر ٢٠٢٦', [
    'كشف حساب شهري PDF لكل سائق من صفحة سجله، بنفس شكل السجل الورقي.',
    'زر «📲 إرسال للسائق واتساب» برابط الكشف (صالح ٣٠ يومًا ويمكن إلغاؤه)، و«تحميل PDF» و«نسخ الرابط».',
    '«كشوفات الشهر»: إنشاء كشوفات كل السائقين مرة وحدة وزر واتساب لكل سائق.',
    'توقيع السائق بإصبعه على القيود وعلى الكشف «أقر بصحة الكشف»، ويظهر التوقيع في الطباعة والـ PDF.',
    'أي تعديل على قيد موقّع يلغي التوقيع ويظهر «يحتاج توقيع جديد».',
    'السائق يرفع مصروف بصورة الفاتورة، والإدارة تعتمد أو ترفض من «طلبات المصروفات».',
    'نسخة احتياطية يومية تلقائية لآخر ٣٠ يومًا، مع التحميل والاسترجاع من الإعدادات.'
  ]],
  ['1.2', '٢٣ أكتوبر ٢٠٢٦', [
    'زر «📲 إرسال الحساب عبر واتساب» بعد إنشاء أي مستخدم، و«إعادة إرسال» من قائمة المستخدمين.',
    'الرسالة جاهزة بالاسم واسم المستخدم والصلاحية وخطوات الدخول، وتفتح محادثة الموظف مباشرة من رقم جواله.',
    'بدون إرسال كلمة المرور: رابط تفعيل لمرة واحدة صالح ٧ أيام، يحدد منه الموظف كلمة مروره ويدخل مباشرة.',
    'إرسال رابط جديد يلغي القديم تلقائيًا.',
    'كلمة المرور المؤقتة اللي تكتبها الإدارة يغيّرها المستخدم إجباريًا عند أول دخول.',
    'صفحة «الشرح المصوّر» للسائق وللموظفين: الدخول، حفظ كلمة المرور، تثبيت التطبيق.'
  ]],
  ['1.1', '٢٣ أكتوبر ٢٠٢٦', [
    'قاعدة الصافي معتمدة تلقائيًا: حصة السائق = عدد الفواتير × السعر ÷ ٣، والصافي = الحصة − ثلث الديزل − السلف − المصاريف الأخرى.',
    'السائق لا يرى القاعدة ولا تفاصيل الحسبة ولا الصافي (محمي من الخادم أيضًا)، ويمكن للإدارة إظهار الصافي له من الإعدادات.',
    'تصميم جديد أبسط وأهدأ مع لوحة جانبية بأقسام وأيقونات، وقائمة منزلقة وشريط سفلي في الجوال.',
    '٨ ثيمات: فحمي برونزي، فاتح عاجي، أصفر MGU، أزرق ليلي، أخضر زيتي، رمادي فولاذي، عنابي، أسود كامل.',
    'فلتر السائق/الموظف والفترة في كل القوائم والتقارير، ويبقى محفوظًا أثناء التنقل.',
    'زر «إضافة سريعة» لكل الأنواع: سلفة، مصروف، ديزل، صيانة، فاتورة شهرية، مصروف تشغيلي، بلاغ.',
    'اقتراحات تلقائية للأسماء والمركبات والبيان وقطع الصيانة، و«حفظ وإضافة آخر» و«تكرار آخر عملية» والتراجع خلال ١٠ ثوانٍ.',
    'الصيانة: أزرار سريعة للبنود المتكررة و«نفس صيانة المرة الماضية».',
    'وثائق الموظفين (الإقامة، الرخصة، الجواز) بتواريخ انتهاء وتنبيهات، ومركز تنبيهات وبحث شامل.',
    'رسوم بيانية بسيطة للمصروفات والديزل، واسترجاع النسخة الاحتياطية بأمان (دمج بدون استبدال).',
    '«تذكرني» عند الدخول: تبقى مسجلًا سنة كاملة ويحفظ الجوال كلمة المرور، وزر تثبيت التطبيق.'
  ]],
  ['1.0', '٢٣ أكتوبر ٢٠٢٦', [
    'الإصدار الأول من النظام الداخلي لبوابة الآليات المتحدة المحدودة.',
    'تسجيل دخول آمن وصلاحيات منفصلة: الإدارة، المحاسب، السائق، مسؤول الصيانة.',
    'الموظفون والسائقون، المركبات والمقطورات مع تواريخ انتهاء المستندات.',
    'سجل السلف والمصروفات لكل موظف بإجماليات منفصلة لكل نوع، مع المرفقات والتوقيع.',
    'الصيانة باسم الشخص وبنود غير محدودة بكمية مستقلة لكل بند (والكمية اختيارية).',
    'المصروفات التشغيلية، تسجيل البلاغات، التقارير والطباعة A4 وتصدير Excel وPDF.',
    'سجل التعديلات الكامل، والنسخ الاحتياطي من الإعدادات.'
  ]]
];
var LOGO = document.getElementById('logo-tpl').innerHTML;
var LOGO_LIGHT = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-16.0 -16.0 314.5 325.5\"><g transform=\"translate(0.00,0.00) scale(1.00000) translate(-59.5,-38.5)\"><g fill=\"#A8A9AB\"><path d=\"M120,150.5 L232,38.5 L322.5,129 L291.5,129 L232,69.5 L136,165.5 Z\"/><path d=\"M68,219.5 L180.5,332 L272.5,240 L241.5,240 L180.5,301 L83,205.5 Z\"/><path d=\"M166,151 L181,151 L203,181 L224.5,151 L288.5,151 L274.5,165 L231,165 L202.5,202.5 Z\"/><path d=\"M217,188.5 L217,222 L276.5,222 Q287,222 287,211.5 L287,184.5 L282.5,180 L245.5,180 L245.5,200 L258,200 L258,193 L274,193 L274,207 L231,207 L231,169.8 Z\"/><path d=\"M306,151.5 L292,165.5 L292,222 L331,222 Q342,222 342,211 L342,207 L306,207 Z\"/></g><g fill=\"#FED500\"><path d=\"M172,46.5 L59.5,158 L172.5,271 L187.5,256 L91,158 L186.5,61 Z\"/><path d=\"M324.5,240 L293.5,240 L227,306.5 L242,321.5 Z\"/><path d=\"M225,114 L239.8,99.2 L269.8,129 L239.8,129 Z\"/><path d=\"M166,158 L170.8,164.7 L170.8,213 L166,208.2 Z\"/><path d=\"M174,167 L178.8,173.7 L178.8,221.5 L174,216.7 Z\"/><path d=\"M333.8,158.5 L329,165.2 L329,206 L333.8,206 Z\"/><path d=\"M342,149.5 L337,156.5 L337,206 L342,206 Z\"/></g></g></svg>";
var ROLES = { admin: 'الإدارة', accountant: 'محاسب', driver: 'سائق', maintenance: 'مسؤول صيانة' };
var LT = { advance: 'سلفة', expense: 'مصروف', refund: 'استرداد', settlement: 'تسوية' };
var CATS = { fuel: 'الديزل والوقود', maintenance: 'الصيانة وقطع الغيار', tires: 'الإطارات', insurance: 'التأمين والفحص والتجديدات', salaries: 'الرواتب والمستحقات', vehicles: 'مصروفات المركبات', admin: 'المصروفات الإدارية', other: 'مصروفات أخرى' };
var VCAT = { vehicle: 'مركبة', trailer: 'مقطورة' };
var KINDS = ['شاحنة', 'رأس تريلا', 'سطحة', 'لوبد', 'مقطورة', 'مركبة خفيفة', 'معدة', 'أخرى'];
var STATUSES = ['على رأس العمل', 'إجازة', 'موقوف', 'منتهي الخدمة'];
var PAY = ['نقدًا', 'تحويل بنكي', 'شيك', 'بطاقة', 'أخرى'];
var INFO = ['عطل', 'حادث', 'طلب صيانة', 'مستند / تجديد', 'معلومة عامة', 'ملاحظة من السائق', 'أخرى'];
var ENT_AR = { employees: 'الموظفون', vehicles: 'المركبات', ledger: 'السلف والمصروفات', opex: 'المصروفات التشغيلية', contacts: 'البلاغات', maintenance: 'الصيانة', users: 'المستخدمون', settings: 'الإعدادات' };
var ACT_AR = { create: 'إضافة', update: 'تعديل', archive: 'أرشفة', void: 'إلغاء قيد', restore: 'استعادة', attach: 'مرفق', login: 'دخول', setup: 'إعداد', password: 'كلمة مرور', backup: 'نسخة احتياطية' };
var FL = { emp_no: 'الرقم الوظيفي', full_name: 'الاسم الكامل', phone: 'الجوال', job_title: 'المسمى الوظيفي', hire_date: 'تاريخ التعيين', status: 'الحالة', vehicle_id: 'المركبة', notes: 'ملاحظات',
  internal_no: 'الرقم الداخلي', plate: 'اللوحة', kind: 'النوع', category: 'التصنيف', make: 'الشركة المصنعة', model: 'الموديل', year: 'سنة الصنع', driver_id: 'السائق المرتبط', insurance_no: 'رقم وثيقة التأمين', insurance_exp: 'انتهاء التأمين', registration_no: 'رقم الاستمارة', registration_exp: 'انتهاء الاستمارة', inspection_exp: 'انتهاء الفحص الدوري', other_doc: 'مستند آخر', other_doc_exp: 'انتهاء المستند الآخر',
  employee_id: 'الموظف', date: 'التاريخ', type: 'النوع', description: 'البيان', amount_cents: 'المبلغ', payment_method: 'طريقة الدفع', recipient_name: 'اسم المستلم', settle_dir: 'أثر التسوية', reference: 'المرجع',
  person_name: 'اسم الشخص', vehicle_text: 'المركبة (نص)', items: 'البنود', info_type: 'نوع المعلومة', voided: 'ملغى', archived: 'مؤرشف', reason: 'السبب', username: 'اسم المستخدم', name: 'الاسم', role: 'الدور', active: 'نشط', password: 'كلمة المرور',
  balance_rule: 'قاعدة الرصيد', driver_sees_ledger: 'السائق يرى سجله', expiry_days: 'أيام التنبيه', salaries_enabled: 'تصنيف الرواتب', attachment_id: 'مرفق', filename: 'اسم الملف', size: 'الحجم',
  iqama_no: 'رقم الإقامة', iqama_exp: 'انتهاء الإقامة', license_no: 'رقم الرخصة', license_exp: 'انتهاء الرخصة', passport_no: 'رقم الجواز', passport_exp: 'انتهاء الجواز', emp_other_doc: 'مستند آخر للموظف', emp_other_doc_exp: 'انتهاء مستند الموظف', driver_sees_net: 'إظهار الصافي للسائق',
  share_divisor: 'قسمة حصة السائق على', diesel_divisor: 'قسمة الديزل على', net_confirmed: 'اعتماد قاعدة الصافي', net_include_refund: 'الاسترداد ضمن الصافي', net_include_settlement: 'التسويات ضمن الصافي', lines: 'الفواتير (العدد × السعر)', month: 'الشهر', category_: 'التصنيف' };

var S = { user: null, settings: {}, lk: null };
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(v) { return v === null || v === undefined ? '' : String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function money(c) { if (c === null || c === undefined || c === '') return ''; var n = Number(c) / 100; return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function M(c) { return '<span class="num">' + money(c) + '</span>'; }
function D(d) { return d ? '<span class="num">' + esc(String(d).slice(0, 10)) + '</span>' : ''; }
function DT(d) { if (!d) return ''; var x = new Date(d); if (isNaN(x)) return esc(d); var r = new Date(x.getTime() + 3 * 3600e3).toISOString(); return '<span class="num">' + r.slice(0, 10) + ' ' + r.slice(11, 16) + '</span>'; }
function today() { return new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); }
function daysTo(d) { return Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse(today() + 'T00:00:00Z')) / 864e5); }
function centsToStr(c) { return c ? (c / 100).toFixed(2).replace(/\.00$/, '') : ''; }
function waNum(p) { if (!p) return ''; var d = String(p).replace(/[^0-9]/g, ''); if (d.indexOf('00') === 0) d = d.slice(2); else if (d.indexOf('05') === 0 && d.length === 10) d = '966' + d.slice(1); else if (d.indexOf('5') === 0 && d.length === 9) d = '966' + d; return d; }
function callBtns(p) { if (!p) return ''; return '<span class="call"><a class="btn sm" href="tel:' + esc(p) + '">' + IC.phone + 'اتصال</a><a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/' + waNum(p) + '">' + IC.wa + 'واتساب</a></span>'; }
function can(roles) { return S.user && roles.indexOf(S.user.role) >= 0; }
var FIN = ['admin', 'accountant'];

var IC = (function () {
  function i(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  return {
    home: i('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
    users: i('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.4 1.9 5 5.4"/>'),
    ledger: i('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    wrench: i('<path d="M14.7 6.3a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.7-7.7z"/><path d="M14.7 6.3L17 4"/>'),
    truck: i('<path d="M2 6h11v10H2z"/><path d="M13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    coins: i('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>'),
    msg: i('<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>'),
    chart: i('<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="13" width="3" height="4"/>'),
    shield: i('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>'),
    hist: i('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>'),
    gear: i('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    plus: i('<path d="M12 5v14M5 12h14"/>'),
    print: i('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'),
    pdf: i('<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h4"/>'),
    xls: i('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/>'),
    edit: i('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    box: i('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'),
    x: i('<path d="M6 6l12 12M18 6L6 18"/>'),
    phone: i('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    wa: i('<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2 1.8 3.8 4 4.6l1.2-1.1 1.8.9"/>'),
    out: i('<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),
    clip: i('<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>'),
    star: i('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'),
    back: i('<path d="M9 6l6 6-6 6"/>'),
  };
})();

// ---------- api ----------
function api(path, opts) {
  opts = opts || {};
  var h = { 'x-mgu': '1' };
  var bodyv = opts.body;
  if (bodyv !== undefined && !(bodyv instanceof Blob) && !(bodyv instanceof ArrayBuffer)) { h['content-type'] = 'application/json'; bodyv = JSON.stringify(bodyv); }
  if (opts.headers) for (var k in opts.headers) h[k] = opts.headers[k];
  return fetch(path, { method: opts.method || (bodyv !== undefined ? 'POST' : 'GET'), headers: h, body: bodyv, credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
    if (r.status === 401 && path !== '/api/login' && path !== '/api/state') { S.user = null; go('#login'); }
    return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || ('خطأ ' + r.status)); e.status = r.status; throw e; } return j; });
  });
}
function qs(o) { var p = []; for (var k in o) if (o[k] !== '' && o[k] !== null && o[k] !== undefined && o[k] !== false) p.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); return p.length ? '?' + p.join('&') : ''; }
function toast(msg, err) { var d = document.createElement('div'); if (err) d.className = 'e'; d.textContent = msg; $('#toast').appendChild(d); setTimeout(function () { d.remove(); }, err ? 5200 : 2800); }
function lookup(force) { if (S.lk && !force) return Promise.resolve(S.lk); return api('/api/lookup').then(function (r) { S.lk = r; return r; }); }
function empName(id) { var e = S.lk && S.lk.employees.find(function (x) { return x.id == id; }); return e ? e.full_name : ''; }
function vehLabel(v) { if (!v) return ''; return v.internal_no + (v.plate ? ' — ' + v.plate : '') + (v.kind ? ' (' + v.kind + ')' : ''); }

// ---------- modal ----------
function modal(title, html, o) {
  o = o || {};
  var b = document.createElement('div'); b.className = 'mb';
  b.innerHTML = '<div class="md' + (o.wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="mh"><h2>' + esc(title) + '</h2><button class="ibtn" data-close aria-label="إغلاق">' + IC.x + '</button></div><div class="mbody">' + html + '</div></div>';
  $('#modals').appendChild(b);
  function close() { b.remove(); document.removeEventListener('keydown', key); if (o.onclose) o.onclose(); }
  function key(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', key);
  b.addEventListener('click', function (e) { if (e.target === b || e.target.closest('[data-close]')) close(); });
  var f = b.querySelector('input:not([type=hidden]):not([type=radio]):not([readonly]),select,textarea'); if (f && !o.nofocus && window.innerWidth > 700) setTimeout(function () { f.focus(); }, 30);
  b.close = close; return b;
}
function askReason(title, label) {
  return new Promise(function (res) {
    var m = modal(title, '<label class="f">' + esc(label) + ' <span class="req">*</span><textarea class="inp" id="rsn" maxlength="500"></textarea></label><div class="err" id="rerr"></div><div class="mf"><button class="btn pri" id="rok">تأكيد</button><button class="btn ghost" data-close>إلغاء</button></div>', { onclose: function () { res(null); } });
    $('#rok', m).onclick = function () { var v = $('#rsn', m).value.trim(); if (!v) { $('#rerr', m).textContent = 'السبب مطلوب'; return; } var r = res; res = function () {}; m.close(); r(v); };
  });
}

// ---------- forms ----------
// field: {k,l,t,req,opts,ph,help,full,dl,show}
function fieldHTML(f, v) {
  var val = v === null || v === undefined ? '' : v;
  var req = f.req ? ' <span class="req">*</span>' : '';
  var cls = 'f' + (f.full || f.t === 'textarea' ? ' full' : '') + (f.hide ? ' hide' : '');
  var inner;
  if (f.t === 'select') {
    inner = '<select class="inp" name="' + f.k + '"' + (f.req ? ' required' : '') + '>' + (f.req && !f.blank ? '' : '<option value="">' + esc(f.blank || '— غير محدد —') + '</option>') + f.opts.map(function (o) { var ov = Array.isArray(o) ? o[0] : o, ol = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(ov) + '"' + (String(ov) === String(val) ? ' selected' : '') + '>' + esc(ol) + '</option>'; }).join('') + '</select>';
  } else if (f.t === 'seg') {
    inner = '<div class="seg" role="radiogroup">' + f.opts.map(function (o) { return '<label><input type="radio" name="' + f.k + '" value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div>';
  } else if (f.t === 'textarea') {
    inner = '<textarea class="inp" name="' + f.k + '" maxlength="4000" placeholder="' + esc(f.ph || '') + '">' + esc(val) + '</textarea>';
  } else {
    var type = f.t === 'date' ? 'date' : f.t === 'money' ? 'text' : f.t === 'phone' ? 'tel' : f.t === 'password' ? 'password' : 'text';
    var extra = f.t === 'money' ? ' inputmode="decimal" dir="ltr" autocomplete="off"' : f.t === 'phone' ? ' inputmode="tel" dir="ltr"' : '';
    if (f.dl) extra += ' list="dl-' + f.k + '" autocomplete="off"';
    if (f.ac) extra += ' autocomplete="' + f.ac + '"';
    inner = '<input class="inp" type="' + type + '" name="' + f.k + '" value="' + esc(val) + '"' + extra + (f.req ? ' required' : '') + ' maxlength="' + (f.max || 300) + '" placeholder="' + esc(f.ph || '') + '">';
    if (f.dl) inner += '<datalist id="dl-' + f.k + '">' + f.dl.map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>';
  }
  return '<label class="' + cls + '" data-k="' + f.k + '">' + '<span>' + esc(f.l) + req + '</span>' + inner + (f.help ? '<span class="help">' + esc(f.help) + '</span>' : '') + '</label>';
}
function formHTML(fields, vals) { vals = vals || {}; return fields.map(function (f) { return fieldHTML(f, vals[f.k]); }).join(''); }
function readForm(root) {
  var o = {};
  $$('input[name],select[name],textarea[name]', root).forEach(function (el) {
    if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; else if (!(el.name in o)) o[el.name] = ''; }
    else if (el.type === 'checkbox') o[el.name] = el.checked;
    else if (el.type !== 'file') o[el.name] = el.value.trim();
  });
  return o;
}

// ---------- tables ----------
// cols: [{l, v:(row)=>html, cls, x:(row)=>excel value}]
function table(cols, rows, o) {
  o = o || {};
  if (!rows.length) return '<div class="empty">' + esc(o.empty || 'لا توجد سجلات') + '</div>';
  var h = '<div class="tw rsp"><table class="t"><thead><tr>' + cols.map(function (c) { return '<th>' + esc(c.l) + '</th>'; }).join('') + '</tr></thead><tbody>';
  rows.forEach(function (r, i) {
    var cls = []; if (o.click) cls.push('click'); if (o.rowcls) cls.push(o.rowcls(r));
    h += '<tr class="' + cls.join(' ') + '"' + (o.click ? ' data-act="' + o.click + '" data-id="' + r.id + '" tabindex="0"' : '') + '>' + cols.map(function (c) { return '<td data-l="' + esc(c.l) + '"' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' + (function (h) { return h === '' ? '' : '<span class="cv">' + h + '</span>'; })(c.v(r, i)) + '</td>'; }).join('') + '</tr>';
  });
  h += '</tbody>' + (o.foot || '') + '</table></div>';
  return h;
}
function ptable(cols, rows, foot, rowcls) {
  var h = '<table class="p"><thead><tr>' + cols.map(function (c) { return '<th' + (c.w ? ' style="width:' + c.w + '"' : '') + '>' + esc(c.l) + '</th>'; }).join('') + '</tr></thead><tbody>';
  if (!rows.length) h += '<tr><td colspan="' + cols.length + '" style="text-align:center">لا توجد سجلات</td></tr>';
  rows.forEach(function (r, i) { h += '<tr' + (rowcls ? ' class="' + rowcls(r) + '"' : '') + '>' + cols.map(function (c) { return '<td>' + (c.p ? c.p(r, i) : c.v(r, i)) + '</td>'; }).join('') + '</tr>'; });
  return h + '</tbody>' + (foot || '') + '</table>';
}

// ---------- print / export ----------
function printDoc(title, sub, html, opts) {
  opts = opts || {};
  $('#print').innerHTML = '<div class="pr-h"><div class="pr-title"><div class="pr-t">' + esc(title) + '</div>' + (sub ? '<div class="pr-s">' + sub + '</div>' : '') + '</div><div class="pr-brand"><div class="co"><b>شركة بوابة الآليات المتحدة المحدودة</b><small>Machinery Gate United Co. Ltd</small></div><div class="logo">' + LOGO_LIGHT + '</div></div></div>' +
    html + '<div class="pr-f">طُبع بتاريخ <span class="num">' + today() + '</span> بواسطة ' + esc(S.user ? S.user.name : '') + ' — شركة بوابة الآليات المتحدة المحدودة — مستند داخلي</div>';
  if (opts.pdf) toast('من نافذة الطباعة اختر «حفظ كـ PDF»');
  var imgs = $$('#print img'); var waits = imgs.map(function (im) { return im.complete ? Promise.resolve() : new Promise(function (r) { im.onload = im.onerror = r; setTimeout(r, 4000); }); });
  Promise.all(waits).then(function () { setTimeout(function () { window.print(); }, 60); });
}
var xlsxP = null;
function loadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (!xlsxP) xlsxP = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'; s.onload = function () { res(window.XLSX); }; s.onerror = function () { xlsxP = null; rej(new Error('تعذّر تحميل مكتبة Excel، تحقق من الاتصال')); }; document.head.appendChild(s); });
  return xlsxP;
}
function exportXLSX(filename, sheets) {
  return loadXLSX().then(function (X) {
    var wb = X.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
    sheets.forEach(function (sh) {
      var ws = X.utils.json_to_sheet(sh.rows.length ? sh.rows : [{ 'ملاحظة': 'لا توجد سجلات' }]);
      var keys = Object.keys(sh.rows[0] || { 'ملاحظة': 1 });
      ws['!cols'] = keys.map(function (k) { var mx = k.length; sh.rows.slice(0, 300).forEach(function (r) { var l = String(r[k] === undefined || r[k] === null ? '' : r[k]).length; if (l > mx) mx = l; }); return { wch: Math.min(60, Math.max(8, mx + 2)) }; });
      ws['!views'] = [{ RTL: true }];
      X.utils.book_append_sheet(wb, ws, String(sh.name).replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31));
    });
    X.writeFile(wb, filename + '.xlsx');
    toast('تم تصدير ملف Excel');
  }).catch(function (e) { toast(e.message, true); });
}
function num(c) { return c === null || c === undefined ? null : Math.round(Number(c)) / 100; }

// ---------- router / layout ----------
function go(h) { if (location.hash === h) render(); else location.hash = h; }
var NAV = [
  ['#dash', 'الرئيسية', 'home', FIN], ['#employees', 'الموظفون', 'users', FIN], ['#ledger', 'السلف والمصروفات', 'ledger', FIN],
  ['#maintenance', 'الصيانة', 'wrench', ['admin', 'accountant', 'maintenance']], ['#vehicles', 'المركبات والمقطورات', 'truck', FIN],
  ['#opex', 'المصروفات التشغيلية', 'coins', FIN], ['#contacts', 'البلاغات والتواصل', 'msg', FIN], ['#reports', 'التقارير', 'chart', FIN],
  ['#users', 'المستخدمون', 'shield', ['admin']], ['#audit', 'سجل التعديلات', 'hist', ['admin']],
  ['#me', 'الرئيسية', 'home', ['driver']], ['#settings', 'الإعدادات', 'gear', ['admin', 'accountant', 'driver', 'maintenance']],
];
function homeFor() { var r = S.user.role; return r === 'driver' ? '#me' : r === 'maintenance' ? '#maintenance' : '#dash'; }
function shell(content) {
  var cur = '#' + (location.hash.slice(1).split(/[\/?]/)[0] || '');
  var items = NAV.filter(function (n) { return can(n[3]); });
  var links = items.map(function (n) { return '<a href="' + n[0] + '" class="' + (n[0] === cur ? 'on' : '') + '">' + IC[n[2]] + '<span>' + n[1] + '</span></a>'; }).join('');
  return '<div class="shell"><aside class="side"><div class="brand"><div class="logo">' + LOGO + '</div><div><b>بوابة الآليات المتحدة المحدودة</b><small>Machinery Gate United</small></div></div><nav class="nav" aria-label="القائمة">' + links + '</nav>' +
    '<div class="who"><b>' + esc(S.user.name) + '</b><div class="muted tiny">' + esc(ROLES[S.user.role]) + ' · <span class="ltr">' + esc(S.user.username) + '</span></div><button class="btn sm ghost" data-act="logout" style="margin-top:8px;width:100%">' + IC.out + 'تسجيل الخروج</button></div></aside>' +
    '<div><header class="top"><div class="logo">' + LOGO + '</div><b>بوابة الآليات المتحدة المحدودة<br><span class="muted tiny">' + esc(S.user.name) + ' · ' + esc(ROLES[S.user.role]) + '</span></b><button class="ibtn" data-act="logout" aria-label="تسجيل الخروج">' + IC.out + '</button></header>' +
    '<main class="main" id="view">' + content + '<div class="foot">بوابة الآليات المتحدة المحدودة · الإصدار <span class="num">' + APP_VERSION + '</span> · <a href="#whatsnew">ما الجديد</a><br>صُنع بواسطة <b>عمار الشمري</b></div></main></div>' +
    '<nav class="tabbar" aria-label="القائمة">' + links + '</nav></div>';
}
function setView(html) { $('#app').innerHTML = shell(html); window.scrollTo(0, 0); }
function loading() { setView('<div class="empty">جاري التحميل…</div>'); }
function parseHash() { var h = location.hash.slice(1); var qi = h.indexOf('?'); var path = qi >= 0 ? h.slice(0, qi) : h; var q = {}; if (qi >= 0) h.slice(qi + 1).split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || ''); }); return { parts: path.split('/'), q: q }; }

var ROUTES = {};
function render() {
  if (!S.user) { if (S.setup) return viewSetup(); return viewLogin(); }
  var p = parseHash(); var r = p.parts[0] || ''; GF_RELOAD = null; document.body.classList.remove('drawer-open');
  if (r === 'login' || r === 'setup' || !r) { location.replace(homeFor()); return; }
  var fn = ROUTES[r];
  if (!fn) { location.replace(homeFor()); return; }
  var nav = NAV.find(function (n) { return n[0] === '#' + r; });
  if (nav && !can(nav[3])) { location.replace(homeFor()); return; }
  try { fn(p.parts, p.q); } catch (e) { console.error(e); setView('<div class="card">حدث خطأ: ' + esc(e.message) + '</div>'); }
}
window.addEventListener('hashchange', render);

// global delegation
var ACT = {};
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-act]'); if (!a) return;
  var fn = ACT[a.getAttribute('data-act')]; if (fn) { e.preventDefault(); fn(a, e); }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('tr[data-act]')) { var fn = ACT[e.target.getAttribute('data-act')]; if (fn) fn(e.target, e); } });
ACT.logout = function () { api('/api/logout', { method: 'POST', body: {} }).finally(function () { S.user = null; S.lk = null; location.hash = '#login'; render(); }); };
ACT.go = function (a) { go(a.getAttribute('data-h')); };

// ---------- auth views ----------
function authCard(inner) { $('#app').innerHTML = '<div class="auth"><div class="card"><div class="logo">' + LOGO + '</div><h1>بوابة الآليات المتحدة المحدودة</h1><div class="en">Machinery Gate United Co. Ltd.</div>' + inner + '</div></div>'; }
function viewSetup() {
  authCard('<div class="note" style="margin-bottom:14px"><b>إعداد النظام لأول مرة</b><br>أنشئ حساب الإدارة (المالك) باسم مستخدم وكلمة مرور تختارها. تظهر هذه الشاشة مرة واحدة فقط.</div><form id="sf" autocomplete="off">' +
    fieldHTML({ k: 'name', l: 'الاسم', req: 1, ph: 'مثال: عمار الشمري' }) + fieldHTML({ k: 'username', l: 'اسم المستخدم', req: 1, ac: 'username', ph: 'بدون مسافات' }) +
    fieldHTML({ k: 'password', l: 'كلمة المرور', t: 'password', req: 1, ac: 'new-password', help: '٨ أحرف على الأقل' }) + fieldHTML({ k: 'password2', l: 'تأكيد كلمة المرور', t: 'password', req: 1, ac: 'new-password' }) +
    '<div class="err" id="er"></div><button class="btn pri" type="submit">إنشاء حساب الإدارة</button></form>');
  $('#sf').onsubmit = function (e) {
    e.preventDefault(); var d = readForm(e.target); var er = $('#er');
    if (d.password.length < 8) { er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف'; return; }
    if (d.password !== d.password2) { er.textContent = 'كلمتا المرور غير متطابقتين'; return; }
    var b = e.target.querySelector('button'); b.disabled = true;
    api('/api/setup', { body: { name: d.name, username: d.username, password: d.password } }).then(function (r) { S.setup = false; return boot(); }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
  };
}
function viewLogin() {
  authCard('<form id="lf">' + fieldHTML({ k: 'username', l: 'اسم المستخدم', req: 1, ac: 'username' }) + fieldHTML({ k: 'password', l: 'كلمة المرور', t: 'password', req: 1, ac: 'current-password' }) + '<div class="err" id="er"></div><button class="btn pri" type="submit">تسجيل الدخول</button></form><p class="muted tiny" style="text-align:center;margin:14px 0 0">نسيت كلمة المرور؟ تواصل مع الإدارة لإعادة تعيينها.</p>');
  $('#lf').onsubmit = function (e) {
    e.preventDefault(); var d = readForm(e.target); var b = e.target.querySelector('button'); b.disabled = true;
    api('/api/login', { body: d }).then(function () { return boot(true); }).catch(function (x) { $('#er').textContent = x.message; b.disabled = false; });
  };
}

// ---------- dashboard ----------
function monthRange(off) { var t = today(); var y = +t.slice(0, 4), m = +t.slice(5, 7) + (off || 0); while (m < 1) { m += 12; y--; } var s = y + '-' + String(m).padStart(2, '0') + '-01'; var e = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10); if (!off) e = t; return [s, e]; }
function sumBy(arr, key, val) { var o = {}; (arr || []).forEach(function (r) { o[r[key]] = (o[r[key]] || 0) + (r[val] || 0); }); return o; }
ROUTES.dash = function (parts, q) {
  var mr = monthRange(0); var from = q.from || mr[0], to = q.to || mr[1];
  loading();
  api('/api/dashboard' + qs({ from: from, to: to })).then(function (d) {
    var la = sumBy(d.ledger_all, 'type', 's'), lp = sumBy(d.ledger_period, 'type', 's'), op = sumBy(d.opex_period, 'category', 's'), lc = sumBy(d.ledger_cat_period, 'category', 's');
    var opTotal = Object.keys(op).reduce(function (a, k) { return a + op[k]; }, 0);
    var fuel = (op.fuel || 0) + (lc.fuel || 0), mnt = (op.maintenance || 0) + (lc.maintenance || 0);
    function stat(k, v, s, br) { return '<div class="card stat' + (br ? ' br' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div>' + (s ? '<div class="s">' + s + '</div>' : '') + '</div>'; }
    var lm = monthRange(-1);
    var html = '<div class="ph"><h1>لوحة التحكم<small>الأرقام المسجلة فعليًا في النظام فقط</small></h1></div>' +
      '<div class="card" style="padding:12px 14px;margin-bottom:14px"><form class="tools" id="pf" style="margin:0"><label class="f">من<input class="inp" type="date" name="from" value="' + from + '"></label><label class="f">إلى<input class="inp" type="date" name="to" value="' + to + '"></label>' +
      '<button class="btn" type="submit">عرض</button><button class="btn ghost" type="button" data-act="go" data-h="#dash">هذا الشهر</button><button class="btn ghost" type="button" data-act="go" data-h="#dash?from=' + lm[0] + '&to=' + lm[1] + '">الشهر الماضي</button><button class="btn ghost" type="button" data-act="go" data-h="#dash?from=' + today().slice(0, 4) + '-01-01&to=' + today() + '">هذه السنة</button></form></div>' +
      '<div class="grid g4">' +
      stat('الموظفون', d.emp.n || 0, 'منهم سائقون: <span class="num">' + (d.emp.d || 0) + '</span>') +
      stat('المركبات والمقطورات', d.veh.n || 0, 'شاحنات: <span class="num">' + (d.veh.tk || 0) + '</span> · مقطورات: <span class="num">' + (d.veh.tr || 0) + '</span>') +
      stat('إجمالي السلف المسجلة', money(la.advance || 0) + ' <small>ر.س</small>', 'كل الفترات · خلال الفترة: <span class="num">' + money(lp.advance || 0) + '</span>', 1) +
      stat('مصروفات الموظفين (الفترة)', money(lp.expense || 0) + ' <small>ر.س</small>', 'من سجل السلف والمصروفات') +
      stat('المصروفات التشغيلية (الفترة)', money(opTotal) + ' <small>ر.س</small>', 'مصروفات الشركة المستقلة') +
      stat('الديزل والوقود (الفترة)', money(fuel) + ' <small>ر.س</small>', (lc.fuel ? 'منها من سجل الموظفين: <span class="num">' + money(lc.fuel) + '</span>' : 'تشغيلية + مصروفات موظفين مصنّفة')) +
      stat('الصيانة وقطع الغيار (الفترة)', money(mnt) + ' <small>ر.س</small>', (lc.maintenance ? 'منها من سجل الموظفين: <span class="num">' + money(lc.maintenance) + '</span>' : 'تشغيلية + مصروفات موظفين مصنّفة')) +
      stat('الاسترداد / التسوية (الفترة)', money(lp.refund || 0) + ' <small>/ ' + money(lp.settlement || 0) + '</small>', 'إجماليات منفصلة') +
      '</div>' + dashCharts(d) + '<div class="grid g2" style="margin-top:14px">' +
      '<div class="card"><h3>' + IC.shield + 'المستندات القريبة من الانتهاء<span class="sp"></span><span class="muted tiny">خلال <span class="num">' + d.expiry_days + '</span> يومًا</span></h3>' + expiringList(d.expiring, d.expiry_days) + empExpiringList(d.emp_expiring, d.expiry_days) + '</div>' +
      '<div class="card"><h3>' + IC.wrench + 'أحدث سجلات الصيانة<span class="sp"></span><a class="btn sm ghost" href="#maintenance">الكل</a></h3>' + (d.maint.length ? '<div class="list">' + d.maint.map(function (m) { return '<a class="li" href="#maintenance?open=' + m.id + '"><div class="grow"><b>' + esc(m.person_name) + '</b><div class="muted tiny">' + esc(m.vehicle_no || m.vehicle_text || 'بدون مركبة') + ' · <span class="num">' + m.items + '</span> بند</div></div>' + D(m.date) + '</a>'; }).join('') + '</div>' : '<div class="empty">لا توجد سجلات</div>') + '</div>' +
      '<div class="card" style="grid-column:1/-1"><h3>' + IC.hist + 'أحدث العمليات المضافة</h3>' + (d.recent.length ? '<div class="list">' + d.recent.map(function (r) { return '<div class="li"><span class="badge' + (r.action === 'void' || r.action === 'archive' ? ' r' : ' b') + '">' + esc(ACT_AR[r.action] || r.action) + '</span><div class="grow">' + esc(r.summary || '') + '<div class="muted tiny">' + esc(ENT_AR[r.entity] || '') + ' · ' + esc(r.user_name || '') + '</div></div>' + DT(r.at) + '</div>'; }).join('') + '</div>' : '<div class="empty">لا توجد سجلات</div>') + '</div></div>';
    setView(html);
    $('#pf').onsubmit = function (e) { e.preventDefault(); var f = readForm(e.target); go('#dash' + qs(f)); };
  }).catch(function (e) { setView('<div class="card">' + esc(e.message) + '</div>'); });
};
function docRows(v) {
  var out = [];
  [['insurance_exp', 'التأمين'], ['registration_exp', 'الاستمارة'], ['inspection_exp', 'الفحص الدوري'], ['other_doc_exp', null]].forEach(function (x) { if (v[x[0]]) out.push({ v: v, doc: x[1] || v.other_doc || 'مستند آخر', date: v[x[0]], days: daysTo(v[x[0]]) }); });
  return out;
}
function expBadge(days) { return days < 0 ? '<span class="badge r">منتهي منذ <span class="num">' + (-days) + '</span> يوم</span>' : days === 0 ? '<span class="badge r">ينتهي اليوم</span>' : '<span class="badge ' + (days <= 7 ? 'r' : 'y') + '">بعد <span class="num">' + days + '</span> يوم</span>'; }
function expiringList(vs, lim) {
  var rows = []; vs.forEach(function (v) { docRows(v).forEach(function (r) { if (r.days <= lim) rows.push(r); }); });
  rows.sort(function (a, b) { return a.days - b.days; });
  if (!rows.length) return '<div class="empty">لا توجد مستندات قريبة من الانتهاء<div class="tiny">تظهر هنا عند تسجيل تواريخ المستندات في قسم المركبات</div></div>';
  return '<div class="list">' + rows.map(function (r) { return '<a class="li" href="#vehicles/' + r.v.id + '"><div class="grow"><b>' + esc(r.doc) + '</b><div class="muted tiny">' + esc(vehLabel(r.v)) + '</div></div><div style="text-align:left">' + expBadge(r.days) + '<div class="tiny muted">' + D(r.date) + '</div></div></a>'; }).join('') + '</div>';
}

// ---------- employees ----------
var EMP_F = function () { return [
  { k: 'full_name', l: 'الاسم الكامل', req: 1 }, { k: 'emp_no', l: 'الرقم الوظيفي' },
  { k: 'phone', l: 'رقم الجوال', t: 'phone', ph: '05xxxxxxxx' }, { k: 'job_title', l: 'المسمى الوظيفي', dl: ['سائق', 'محاسب', 'مسؤول صيانة', 'فني', 'إداري', 'مشرف'] },
  { k: 'hire_date', l: 'تاريخ التعيين', t: 'date', help: 'اختياري' }, { k: 'status', l: 'الحالة الوظيفية', t: 'select', opts: STATUSES },
  { k: 'vehicle_id', l: 'المركبة المرتبطة', t: 'select', opts: (S.lk ? S.lk.vehicles.filter(function (v) { return !v.archived; }) : []).map(function (v) { return [v.id, vehLabel(v)]; }) },
  { k: 'iqama_no', l: 'رقم الإقامة / الهوية', ph: 'اختياري' }, { k: 'iqama_exp', l: 'انتهاء الإقامة / الهوية', t: 'date' },
  { k: 'license_no', l: 'رقم رخصة القيادة', ph: 'اختياري' }, { k: 'license_exp', l: 'انتهاء رخصة القيادة', t: 'date' },
  { k: 'passport_no', l: 'رقم الجواز', ph: 'اختياري' }, { k: 'passport_exp', l: 'انتهاء الجواز', t: 'date' },
  { k: 'emp_other_doc', l: 'مستند آخر (اسمه)', ph: 'مثال: بطاقة تشغيل' }, { k: 'emp_other_doc_exp', l: 'انتهاء المستند الآخر', t: 'date' },
  { k: 'notes', l: 'ملاحظات', t: 'textarea' }]; };
var EMP_COLS = [
  { l: 'الرقم الوظيفي', v: function (r) { return '<span class="num">' + esc(r.emp_no || '—') + '</span>'; }, x: function (r) { return r.emp_no; } },
  { l: 'الاسم', cls: 'ttl', v: function (r) { return esc(r.full_name) + (r.archived ? ' <span class="badge r">مؤرشف</span>' : ''); }, x: function (r) { return r.full_name; } },
  { l: 'المسمى', v: function (r) { return esc(r.job_title || ''); }, x: function (r) { return r.job_title; } },
  { l: 'الجوال', v: function (r) { return r.phone ? '<span class="num">' + esc(r.phone) + '</span>' : ''; }, x: function (r) { return r.phone; } },
  { l: 'الحالة', v: function (r) { return r.status ? '<span class="badge' + (r.status === 'على رأس العمل' ? ' g' : '') + '">' + esc(r.status) + '</span>' : ''; }, x: function (r) { return r.status; } },
  { l: 'المركبة', v: function (r) { return esc(r.vehicle_no ? r.vehicle_no + (r.vehicle_plate ? ' — ' + r.vehicle_plate : '') : ''); }, x: function (r) { return r.vehicle_no ? r.vehicle_no + (r.vehicle_plate ? ' — ' + r.vehicle_plate : '') : ''; } },
  { l: 'تاريخ التعيين', v: function (r) { return D(r.hire_date); }, x: function (r) { return r.hire_date; } },
];
function xrows(cols, rows) { return rows.map(function (r, i) { var o = {}; cols.forEach(function (c) { if (c.x) o[c.l] = c.x(r, i); }); return o; }); }
function listPage(cfg) {
  // cfg: {title, sub, ent, filters:[field], cols, addLabel, onAdd, click, extra(rows)->html, print(rows, f), xname}
  var st = { f: Object.assign({ state: 'active' }, cfg.q || {}) }; var rows = [];
  var gfk = GF_MAP[cfg.ent]; if (cfg.q) { if (cfg.q.employee_id) setGf({ emp: cfg.q.employee_id }); if (cfg.q.from || cfg.q.to) setGf({ from: cfg.q.from || '', to: cfg.q.to || '' }); delete st.f.employee_id; delete st.f.from; delete st.f.to; }
  cfg.filters = (cfg.filters || []).filter(function (f) { return ['from', 'to', 'employee_id', 'driver_id'].indexOf(f.k) < 0; });
  var gfk = GF_MAP[cfg.ent]; if (cfg.q) { if (cfg.q.employee_id) setGf({ emp: cfg.q.employee_id }); if (cfg.q.from || cfg.q.to) setGf({ from: cfg.q.from || '', to: cfg.q.to || '' }); }
  cfg.filters = (cfg.filters || []).filter(function (f) { return ['from', 'to', 'employee_id', 'driver_id'].indexOf(f.k) < 0; });
  var html = '<div class="ph"><h1>' + cfg.title + (cfg.sub ? '<small>' + cfg.sub + '</small>' : '') + '</h1><div class="bar">' + (cfg.onAdd ? '<button class="btn pri" id="addb">' + IC.plus + esc(cfg.addLabel) + '</button>' : '') +
    '<button class="btn" id="prb">' + IC.print + 'طباعة</button><button class="btn" id="pdb">' + IC.pdf + 'PDF</button><button class="btn" id="xlb">' + IC.xls + 'Excel</button></div></div>' +
    (gfk ? gfBar(gfk) : '') + '<div class="card"><form class="tools" id="tf" data-nosubmit><input class="inp q" name="q" type="search" placeholder="بحث…" value="' + esc(st.f.q || '') + '" aria-label="بحث">' + (cfg.filters || []).map(function (f) { return f.t === 'date' ? '<label class="f tiny">' + f.l + '<input class="inp" type="date" name="' + f.k + '" value="' + esc(st.f[f.k] || '') + '"></label>' : '<select class="inp" name="' + f.k + '" aria-label="' + esc(f.l) + '"><option value="">' + esc(f.l) + ': الكل</option>' + f.opts.map(function (o) { var ov = Array.isArray(o) ? o[0] : o, ol = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(ov) + '"' + (String(st.f[f.k] || '') === String(ov) ? ' selected' : '') + '>' + esc(ol) + '</option>'; }).join('') + '</select>'; }).join('') +
    '<select class="inp" name="state" aria-label="الحالة"><option value="active">' + (cfg.fin ? 'السارية' : 'النشطة') + '</option><option value="archived">' + (cfg.fin ? 'الملغاة' : 'المؤرشفة') + '</option><option value="all">الكل</option></select></form><div id="extra"></div><div id="lst"><div class="empty">جاري التحميل…</div></div></div>';
  setView(html);
  $('[name=state]').value = st.f.state;
  function load() {
    var f = Object.assign(readForm($('#tf')), gfParams(gfk)); st.f = f;
    api('/api/' + cfg.ent + qs(Object.assign({}, cfg.fixed || {}, f))).then(function (r) {
      rows = r; $('#lst').innerHTML = (!rows.length && cfg.onAdd ? emptyAdd(cfg.addLabel) : (cfg.listHTML ? cfg.listHTML(rows) : table(cfg.cols, rows, { click: cfg.click, rowcls: cfg.rowcls, foot: cfg.foot ? cfg.foot(rows) : '' })) + '<div class="muted tiny" style="margin-top:8px">عدد السجلات: <span class="num">' + rows.length + '</span></div>');
      if (cfg.extra) $('#extra').innerHTML = cfg.extra(rows, f);
    }).catch(function (e) { $('#lst').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
  }
  var t; $('#tf').addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(load, e.target.name === 'q' ? 280 : 0); });
  $('#tf').addEventListener('change', function () { clearTimeout(t); t = setTimeout(load, 0); });
  if (cfg.onAdd) $('#addb').onclick = function () { cfg.onAdd(load); };
  $('#prb').onclick = function () { cfg.print(rows, st.f); };
  $('#pdb').onclick = function () { cfg.print(rows, st.f, true); };
  $('#xlb').onclick = function () { exportXLSX(cfg.xname + '-' + today(), cfg.xlsx ? cfg.xlsx(rows) : [{ name: cfg.title, rows: xrows(cfg.cols, rows) }]); };
  load(); GF_RELOAD = load;
  return { reload: load };
}
function filterSub(f) { var p = []; var ge = f.employee_id || f.driver_id; if (ge) p.push((f.driver_id ? 'السائق: ' : 'الموظف: ') + esc(empName(ge) || S.gf.empName || '')); if (f.from || f.to) p.push('الفترة: <span class="num">' + (f.from || '…') + '</span> إلى <span class="num">' + (f.to || '…') + '</span>'); if (f.q) p.push('بحث: ' + esc(f.q)); if (f.state === 'archived') p.push('المؤرشفة/الملغاة فقط'); return p.join(' · '); }
ROUTES.employees = function (parts) {
  if (parts[1]) return viewEmployee(+parts[1]);
  lookup(true).then(function () {
    listPage({ title: 'السائقون والموظفون', ent: 'employees', cols: EMP_COLS, addLabel: 'إضافة موظف', click: 'emp', xname: 'الموظفين',
      filters: [{ k: 'status', l: 'الحالة', opts: STATUSES }],
      onAdd: function (reload) { empForm(null, reload); },
      print: function (rows, f, pdf) { printDoc('سجل الموظفين والسائقين', filterSub(f), ptable(EMP_COLS.map(function (c) { return { l: c.l, v: function (r) { return esc(c.x(r) || ''); } }; }), rows), { pdf: pdf }); } });
  });
};
ACT.emp = function (a) { go('#employees/' + a.getAttribute('data-id')); };
function empForm(row, done) {
  lookup().then(function () {
    var m = modal(row ? 'تعديل بيانات موظف' : 'إضافة موظف', '<form class="frm" id="ef">' + formHTML(EMP_F(), row || { status: 'على رأس العمل' }) + '</form><div class="err" id="eer"></div><div class="mf"><button class="btn pri" id="esv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>');
    $('#esv', m).onclick = function () {
      var d = readForm($('#ef', m)); if (!d.full_name) { $('#eer', m).textContent = 'الاسم الكامل مطلوب'; return; }
      this.disabled = true; var b = this;
      api('/api/employees' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { m.close(); toast('تم الحفظ'); S.lk = null; done && done(r); }).catch(function (e) { $('#eer', m).textContent = e.message; b.disabled = false; });
    };
  });
}
function histHTML(h) {
  if (!h || !h.length) return '<div class="empty">لا توجد تعديلات</div>';
  return '<div class="hist">' + h.map(function (x) { return '<div class="h"><div class="bar"><span class="badge' + (x.action === 'void' || x.action === 'archive' ? ' r' : ' b') + '">' + esc(ACT_AR[x.action] || x.action) + '</span><b>' + esc(x.user_name || '') + '</b><span class="muted">' + DT(x.at) + '</span></div>' + diffHTML(x) + '</div>'; }).join('') + '</div>';
}
function fmtVal(k, v) {
  if (v === null || v === undefined || v === '') return '<span class="muted">—</span>';
  if (k === 'amount_cents') return M(v);
  if (k === 'type') return esc(LT[v] || v);
  if (k === 'category') return esc(CATS[v] || VCAT[v] || v);
  if (k === 'settle_dir') return v == 1 ? 'تزيد الرصيد' : 'تُنقص الرصيد';
  if (k === 'lines' && Array.isArray(v)) return v.length ? v.map(function (l) { return '<span class="num">' + l.count + ' × ' + money(l.price_cents) + '</span>'; }).join('<br>') : '<span class="muted">—</span>';
  if (/^(net_|driver_sees|salaries_enabled)/.test(k)) return v === 'on' ? 'مفعّل' : v === 'off' ? 'غير مفعّل' : esc(v);
  if (k === 'items' && Array.isArray(v)) return v.map(function (i) { return esc(i.item) + (i.qty ? ' — <span class="num">' + esc(i.qty) + '</span>' : ''); }).join('<br>');
  if (k === 'role') return esc(ROLES[v] || v);
  if ((k === 'voided' || k === 'archived' || k === 'active')) return v ? 'نعم' : 'لا';
  if (typeof v === 'object') return esc(JSON.stringify(v));
  return esc(v);
}
function diffHTML(x) {
  var b = x.before_json ? JSON.parse(x.before_json) : null, a = x.after_json ? JSON.parse(x.after_json) : null;
  if (!a && !b) return x.summary ? '<div class="muted small">' + esc(x.summary) + '</div>' : '';
  var keys = Object.keys(Object.assign({}, b || {}, a || {}));
  return (x.summary ? '<div class="small" style="margin-top:4px">' + esc(x.summary) + '</div>' : '') + '<table class="diff"><tr><th>الحقل</th>' + (b ? '<th>قبل</th>' : '') + '<th>' + (b ? 'بعد' : 'القيمة') + '</th></tr>' + keys.map(function (k) { return '<tr><td>' + esc(FL[k] || k) + '</td>' + (b ? '<td class="old">' + fmtVal(k, b[k]) + '</td>' : '') + '<td class="new">' + fmtVal(k, a ? a[k] : null) + '</td></tr>'; }).join('') + '</table>';
}
function viewEmployee(id) {
  loading();
  Promise.all([api('/api/employees/' + id), api('/api/ledger' + qs({ employee_id: id })), api('/api/maintenance' + qs({ employee_id: id })), lookup()]).then(function (r) {
    var e = r[0], led = r[1], mt = r[2];
    var t = ledgerTotals(led);
    var html = '<div class="ph"><a class="btn ghost sm" href="#employees">' + IC.back + 'الموظفون</a><h1>' + esc(e.full_name) + '<small>' + esc(e.job_title || '') + (e.emp_no ? ' · الرقم الوظيفي <span class="num">' + esc(e.emp_no) + '</span>' : '') + '</small></h1><div class="bar">' +
      '<button class="btn" id="ed">' + IC.edit + 'تعديل</button>' + (e.archived ? '<button class="btn" id="rs">استعادة</button>' : '<button class="btn dng" id="ar">' + IC.box + 'أرشفة</button>') + '</div></div>' +
      (e.archived ? '<div class="note" style="margin-bottom:14px">هذا الموظف مؤرشف — السبب: ' + esc(e.archive_reason || '') + '. سجلاته التاريخية محفوظة.</div>' : '') +
      '<div class="grid g2"><div class="card"><h3>البيانات</h3><dl class="kv"><dt>الجوال</dt><dd>' + (e.phone ? '<span class="num">' + esc(e.phone) + '</span> ' + callBtns(e.phone) : '—') + '</dd><dt>الحالة</dt><dd>' + esc(e.status || '—') + '</dd><dt>تاريخ التعيين</dt><dd>' + (D(e.hire_date) || '—') + '</dd><dt>المركبة</dt><dd>' + (e.vehicle_id ? '<a href="#vehicles/' + e.vehicle_id + '">' + esc(e.vehicle_no + (e.vehicle_plate ? ' — ' + e.vehicle_plate : '')) + '</a>' : '—') + '</dd><dt>ملاحظات</dt><dd>' + esc(e.notes || '—') + '</dd></dl>' + empDocsHTML(e) + '</div>' +
      '<div class="card"><h3>سجل السلف والمصروفات<span class="sp"></span><a class="btn sm pri" href="#ledger/' + e.id + '">فتح السجل</a></h3>' + totalsHTML(t) + '</div></div>' +
      '<div class="card"><h3>' + IC.wrench + 'سجل الصيانة المرتبط باسمه<span class="sp"></span><a class="btn sm ghost" href="#maintenance?employee_id=' + e.id + '">عرض الكل</a></h3>' + (mt.length ? mt.slice(0, 5).map(maintCard).join('') : '<div class="empty">لا توجد سجلات</div>') + '</div>' +
      '<div class="card"><h3>' + IC.hist + 'سجل التعديلات</h3>' + histHTML(e.history) + '</div>';
    setView(html);
    $('#ed').onclick = function () { empForm(e, function () { viewEmployee(id); }); };
    if ($('#ar')) $('#ar').onclick = function () { askReason('أرشفة الموظف', 'سبب الأرشفة').then(function (rs) { if (rs) api('/api/employees/' + id + '/archive', { body: { reason: rs } }).then(function () { toast('تمت الأرشفة'); viewEmployee(id); }).catch(function (x) { toast(x.message, true); }); }); };
    if ($('#rs')) $('#rs').onclick = function () { api('/api/employees/' + id + '/restore', { body: {} }).then(function () { toast('تمت الاستعادة'); viewEmployee(id); }).catch(function (x) { toast(x.message, true); }); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
}

// ---------- ledger ----------
function ledgerTotals(rows) {
  var t = { advance: 0, expense: 0, refund: 0, settlement: 0, sPlus: 0, sMinus: 0, sNone: 0, diesel: 0, other: 0, n: 0 };
  rows.forEach(function (r) { if (r.voided) return; t.n++; t[r.type] += r.amount_cents; if (r.type === 'expense') { if (r.category === 'fuel') t.diesel += r.amount_cents; else t.other += r.amount_cents; } if (r.type === 'settlement') { if (r.settle_dir == 1) t.sPlus += r.amount_cents; else if (r.settle_dir == -1) t.sMinus += r.amount_cents; else t.sNone += r.amount_cents; } });
  return t;
}
function totalsHTML(t) {
  return '<div class="grid g4">' + ['advance', 'expense', 'refund', 'settlement'].map(function (k) { return '<div class="card stat' + (k === 'advance' ? ' br' : '') + '" style="padding:10px 12px"><div class="k t-' + k + '">إجمالي ' + LT[k] + '</div><div class="v" style="font-size:19px">' + money(t[k]) + '</div></div>'; }).join('') + '</div><div class="muted tiny" style="margin-top:8px">الإجماليات منفصلة لكل نوع، ولا يُخلط بين السلفة والمصروف.</div>';
}
// monthly net (rule from settings; shown only once the admin confirms it)
function netCalc(t, lines, st) {
  var rev = 0; (lines || []).forEach(function (l) { rev += l.count * l.price_cents; });
  var sd = parseFloat(st.share_divisor) || 3, dd = parseFloat(st.diesel_divisor) || 3;
  var share = Math.round(rev / sd), dThird = Math.round(t.diesel / dd);
  var net = share - dThird - t.advance - t.other;
  if (st.net_include_refund === 'on') net += t.refund;
  if (st.net_include_settlement === 'on') net += t.sPlus - t.sMinus;
  return { rev: rev, share: share, dThird: dThird, net: net, sd: sd, dd: dd, invoices: (lines || []).reduce(function (a, l) { return a + l.count; }, 0) };
}
function ruleText(st) {
  var sd = st.share_divisor || '3', dd = st.diesel_divisor || '3';
  return 'حصة السائق = (عدد الفواتير × السعر) ÷ ' + sd + ' · الصافي = حصة السائق − (إجمالي الديزل ÷ ' + dd + ') − إجمالي السلف − المصاريف الأخرى' + (st.net_include_refund === 'on' ? ' + الاسترداد' : '') + (st.net_include_settlement === 'on' ? ' ± التسويات حسب أثرها' : '');
}
function netWord(n) { return n < 0 ? 'عليه' : n > 0 ? 'له' : ''; }
function summaryHTML(t, lines, st, print) {
  var c = netCalc(t, lines, st); var ok = st.net_confirmed === 'on';
  var rows = [['عدد الفواتير', '<span class="num">' + c.invoices + '</span>'], ['الإيراد (الفواتير × السعر)', M(c.rev)], ['حصة السائق (÷ ' + esc(st.share_divisor || 3) + ')', M(c.share)], ['إجمالي الديزل', M(t.diesel)], ['ثلث الديزل (÷ ' + esc(st.diesel_divisor || 3) + ')', M(c.dThird)], ['إجمالي السلف', M(t.advance)], ['المصاريف الأخرى', M(t.other)]];
  var netv = ok ? '<b>' + M(Math.abs(c.net)) + '</b> ' + (c.net ? '<span class="badge ' + (c.net < 0 ? 'r' : 'g') + '">' + netWord(c.net) + '</span>' : '') : '<span class="muted">— يظهر بعد اعتماد القاعدة من الإعدادات</span>';
  if (print) {
    return '<div class="pr-sum"><div class="pr-sum-h">الملخص المالي الشهري</div><div class="pr-sum-3"><div><span>إجمالي السلف</span><b class="num">' + money(t.advance) + '</b></div><div><span>إجمالي الديزل</span><b class="num">' + money(t.diesel) + '</b></div><div><span>الصافي</span><b>' + (ok ? '<span class="num">' + money(Math.abs(c.net)) + '</span> ' + netWord(c.net) : '—') + '</b></div></div>' +
      '<table class="pr-steps">' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '<tr><td><b>الصافي</b></td><td>' + (ok ? '<b class="num">' + money(Math.abs(c.net)) + '</b> ' + netWord(c.net) : 'غير معتمد بعد') + '</td></tr></table>' +
      '<div class="pr-formula">' + (ok ? 'القاعدة المعتمدة: ' : 'القاعدة (غير معتمدة بعد): ') + esc(ruleText(st)) + '</div>' + (t.refund || t.settlement ? '<div class="pr-formula">الاسترداد: <span class="num">' + money(t.refund) + '</span> · التسوية: <span class="num">' + money(t.settlement) + '</span>' + (st.net_include_refund === 'on' || st.net_include_settlement === 'on' ? '' : ' (خارج الصافي)') + '</div>' : '') + '</div>';
  }
  return '<div class="card" style="margin-top:14px;border-color:rgba(176,141,87,.4)"><h3>الملخص المالي الشهري <span class="badge ' + (ok ? 'g">معتمد' : 'y">القاعدة غير معتمدة بعد') + '</span><span class="sp"></span>' + (can(FIN) ? '<button class="btn sm" data-act="inv">' + IC.edit + 'الفواتير والسعر</button>' : '') + '</h3>' +
    '<div class="grid g3" style="margin-bottom:12px"><div class="card stat br" style="padding:10px 12px"><div class="k">إجمالي السلف</div><div class="v" style="font-size:19px">' + money(t.advance) + '</div></div><div class="card stat" style="padding:10px 12px"><div class="k">إجمالي الديزل</div><div class="v" style="font-size:19px">' + money(t.diesel) + '</div></div><div class="card stat" style="padding:10px 12px"><div class="k">الصافي</div><div class="v" style="font-size:19px">' + (ok ? money(Math.abs(c.net)) + ' <small>' + netWord(c.net) + '</small>' : '—') + '</div></div></div>' +
    '<dl class="kv">' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '<dt><b>الصافي</b></dt><dd>' + netv + '</dd></dl>' +
    '<div class="muted tiny" style="margin-top:8px">' + (ok ? 'القاعدة المعتمدة: ' : 'القاعدة المقترحة (تُعتمد من الإعدادات): ') + esc(ruleText(st)) + '. الاسترداد والتسوية ' + (st.net_include_refund === 'on' || st.net_include_settlement === 'on' ? 'مضمّنة حسب الإعدادات.' : 'تظهر منفصلة ولا تدخل في الصافي.') + '</div></div>';
}
function ledCols(withEmp) {
  var c = [{ l: '#', v: function (r, i) { return '<span class="num muted">' + (i + 1) + '</span>'; } }, { l: 'التاريخ', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } }];
  if (withEmp) c.push({ l: 'الموظف', v: function (r) { return esc(r.employee_name); }, x: function (r) { return r.employee_name; } });
  c.push({ l: 'النوع', v: function (r) { return '<span class="t-' + r.type + '">' + LT[r.type] + '</span>' + (r.voided ? ' <span class="badge r">ملغى</span>' : ''); }, x: function (r) { return LT[r.type] + (r.voided ? ' (ملغى)' : ''); } },
    { l: 'البيان', cls: 'desc', v: function (r) { return esc(r.description) + (r.type === 'settlement' && r.settle_dir ? ' <span class="muted tiny">(' + (r.settle_dir == 1 ? 'تزيد الرصيد' : 'تُنقص الرصيد') + ')</span>' : '') + (r.voided ? '<div class="tiny" style="color:#f0b3a7;text-decoration:none">سبب الإلغاء: ' + esc(r.void_reason || '') + '</div>' : ''); }, x: function (r) { return r.description; } });
  ['advance', 'expense', 'refund', 'settlement'].forEach(function (k) { c.push({ l: LT[k], v: function (r) { return r.type === k ? M(r.amount_cents) : ''; }, x: function (r) { return r.type === k ? num(r.amount_cents) : null; } }); });
  c.push({ l: 'طريقة الدفع', v: function (r) { return esc(r.payment_method || ''); }, x: function (r) { return r.payment_method; } },
    { l: 'المستلم', v: function (r) { return esc(r.recipient_name || ''); }, x: function (r) { return r.recipient_name; } },
    { l: 'المسجّل', v: function (r) { return esc(r.recorded_by_name || ''); }, x: function (r) { return r.recorded_by_name; } },
    { l: 'مرفقات', v: function (r) { return r.att_count ? '<span class="badge">' + IC.clip.replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px"') + ' <span class="num">' + r.att_count + '</span></span>' : ''; }, x: function (r) { return r.att_count || 0; } },
    { l: 'ملاحظات', v: function (r) { return esc(r.notes || ''); }, x: function (r) { return r.notes; } });
  return c;
}
ROUTES.ledger = function (parts, q) {
  if (parts[1]) return viewLedger(+parts[1], q);
  // overview: employees with totals per type (period)
  if (q.from || q.to) setGf({ from: q.from || '', to: q.to || '' });
  var mr = [S.gf.from || '', S.gf.to || ''];
  loading(); GF_RELOAD = function () { ROUTES.ledger(['ledger'], {}); };
  Promise.all([lookup(true), api('/api/ledger' + qs({ from: mr[0], to: mr[1], employee_id: S.gf.emp || '' }))]).then(function (r) {
    var led = r[1]; var by = {};
    led.forEach(function (x) { (by[x.employee_id] = by[x.employee_id] || []).push(x); });
    var emps = S.lk.employees.filter(function (e) { return (!e.archived || by[e.id]) && (!S.gf.emp || e.id == S.gf.emp); });
    var rows = emps.map(function (e) { var t = ledgerTotals(by[e.id] || []); return { id: e.id, name: e.full_name, emp_no: e.emp_no, t: t }; });
    var all = ledgerTotals(led);
    var cols = [{ l: 'الرقم الوظيفي', v: function (r) { return '<span class="num">' + esc(r.emp_no || '—') + '</span>'; }, x: function (r) { return r.emp_no; } }, { l: 'الموظف', cls: 'ttl', v: function (r) { return esc(r.name); }, x: function (r) { return r.name; } }];
    ['advance', 'expense', 'refund', 'settlement'].forEach(function (k) { cols.push({ l: 'إجمالي ' + LT[k], v: function (r) { return M(r.t[k]); }, x: function (r) { return num(r.t[k]); } }); });
    cols.push({ l: 'عدد القيود', v: function (r) { return '<span class="num">' + r.t.n + '</span>'; }, x: function (r) { return r.t.n; } });
    var foot = '<tfoot><tr><td data-l="">الإجمالي</td><td></td>' + ['advance', 'expense', 'refund', 'settlement'].map(function (k) { return '<td data-l="' + LT[k] + '">' + M(all[k]) + '</td>'; }).join('') + '<td>' + all.n + '</td></tr></tfoot>';
    var html = '<div class="ph"><h1>السلف والمصروفات<small>سجل مستقل ومستمر لكل موظف — اختر الموظف لفتح سجله</small></h1><div class="bar"><button class="btn pri" id="nl">' + IC.plus + 'إضافة عملية</button><button class="btn" id="pr">' + IC.print + 'طباعة</button><button class="btn" id="pd">' + IC.pdf + 'PDF</button><button class="btn" id="xl">' + IC.xls + 'Excel</button></div></div>' +
      gfBar(GF_MAP.ledger) + '<div class="card"><form class="tools" id="pf"><input class="inp q" type="search" id="sq" placeholder="بحث باسم الموظف…" aria-label="بحث"></form>' + totalsHTML(all) + '<div style="margin-top:14px" id="tb">' + table(cols, rows, { click: 'led', foot: foot, empty: 'لا يوجد موظفون — أضف موظفًا من قسم الموظفين' }) + '</div></div>';
    setView(html);
    $('#pf').onsubmit = function (e) { e.preventDefault(); };
    $('#sq').oninput = function () { var v = this.value.trim(); $('#tb').innerHTML = table(cols, rows.filter(function (r) { return !v || r.name.indexOf(v) >= 0 || String(r.emp_no || '').indexOf(v) >= 0; }), { click: 'led', foot: foot }); };
    $('#nl').onclick = function () { ledgerForm(null, null, function () { ROUTES.ledger(parts, q); }); };
    var sub = (mr[0] || mr[1]) ? 'الفترة: <span class="num">' + (mr[0] || '…') + '</span> إلى <span class="num">' + (mr[1] || '…') + '</span>' : 'كل الفترات';
    function pr(pdf) { printDoc('إجمالي السلف والمصروفات حسب الفترة', sub, ptable(cols.map(function (c) { return { l: c.l, v: function (r) { var v = c.x(r); return typeof v === 'number' && c.l !== 'عدد القيود' ? '<span class="num">' + v.toLocaleString('en-US', { minimumFractionDigits: 2 }) + '</span>' : esc(v); } }; }), rows, foot), { pdf: pdf }); }
    $('#pr').onclick = function () { pr(); }; $('#pd').onclick = function () { pr(true); };
    $('#xl').onclick = function () { exportXLSX('إجمالي-السلف-والمصروفات-' + today(), [{ name: 'الإجماليات حسب الموظف', rows: xrows(cols, rows) }, { name: 'كل القيود', rows: xrows(ledCols(true), led) }]); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};
ACT.led = function (a) { go('#ledger/' + a.getAttribute('data-id')); };
function viewLedger(eid, q) {
  loading();
  var month = q.month || today().slice(0, 7); var allm = q.all === '1';
  Promise.all([api('/api/employees/' + eid), lookup(), allm ? Promise.resolve(null) : api('/api/ledger-month' + qs({ employee_id: eid, month: month }))]).then(function (r) {
    var e = r[0]; var lm = r[2] || { lines: [] }; var f = { type: q.type || '', q: q.q || '' }; var rows = [];
    var range = allm ? { from: '', to: '' } : { from: month + '-01', to: month + '-31' };
    var emps = S.lk.employees.filter(function (x) { return !x.archived || x.id === eid; });
    var html = '<div class="ph"><a class="btn ghost sm" href="#ledger">' + IC.back + 'السلف والمصروفات</a><h1>سجل السلف والمصروفات<small>سجل مستقل ومستمر لكل موظف — يُعرض شهريًا كما في السجل الورقي</small></h1><div class="bar">' +
      '<button class="btn pri" id="nl">' + IC.plus + 'إضافة عملية</button><button class="btn" id="pr">' + IC.print + 'طباعة</button><button class="btn" id="pd">' + IC.pdf + 'PDF</button>' + (allm ? '' : '<button class="btn stm" data-act="stmt" data-e="' + eid + '" data-m="' + month + '">' + IC.pdf + 'كشف حساب PDF</button>') + '<button class="btn" id="xl">' + IC.xls + 'Excel</button><button class="btn ghost" id="cv">غلاف للطباعة</button></div></div>' +
      '<div class="card"><h3>بيانات الموظف</h3><form class="tools" id="hf" data-nosubmit style="margin-bottom:4px"><label class="f">اسم الموظف<select class="inp" name="emp">' + emps.map(function (x) { return '<option value="' + x.id + '"' + (x.id === eid ? ' selected' : '') + '>' + esc(x.full_name) + (x.emp_no ? ' (' + esc(x.emp_no) + ')' : '') + '</option>'; }).join('') + '</select></label><label class="f">الشهر والسنة<input class="inp" type="month" name="month" value="' + month + '"' + (allm ? ' disabled' : '') + ' dir="ltr"></label><label class="chk" style="margin-bottom:10px"><input type="checkbox" name="all"' + (allm ? ' checked' : '') + '> كل الأشهر (السجل المستمر)</label></form>' +
      '<div class="muted small">' + esc(e.job_title || '') + (e.emp_no ? ' · الرقم الوظيفي <span class="num">' + esc(e.emp_no) + '</span>' : '') + (e.phone ? ' · <span class="num">' + esc(e.phone) + '</span>' : '') + '</div></div>' +
      '<div class="card"><form class="tools" id="tf" data-nosubmit><input class="inp q" name="q" type="search" placeholder="بحث في البيان والمستلم والملاحظات…" value="' + esc(f.q) + '"><select class="inp" name="type" aria-label="النوع"><option value="">كل الأنواع</option>' + Object.keys(LT).map(function (k) { return '<option value="' + k + '"' + (f.type === k ? ' selected' : '') + '>' + LT[k] + '</option>'; }).join('') + '</select><label class="chk"><input type="checkbox" name="showvoid"> إظهار القيود الملغاة</label></form><div id="lst"></div><div id="tot" style="margin-top:14px"></div></div><div id="sum"></div>';
    setView(html);
    function nav(o) { go('#ledger/' + (o.emp || eid) + qs({ month: o.all ? '' : (o.month || month), all: o.all ? '1' : '' })); }
    $('#hf').addEventListener('change', function () { var d = readForm($('#hf')); nav({ emp: d.emp, month: d.month, all: d.all }); });
    var cols = [
      { l: 'م', v: function (x, i) { return '<span class="num muted">' + (i + 1) + '</span>'; } },
      { l: 'المبلغ', v: function (x) { return '<b>' + M(x.amount_cents) + '</b>'; } },
      { l: 'التاريخ', v: function (x) { return D(x.date); } },
      { l: 'البيان', cls: 'desc', v: function (x) { return '<span class="badge t-' + x.type + '">' + LT[x.type] + '</span> ' + esc(x.description) + (x.type === 'expense' && x.category ? ' <span class="badge">' + esc(CATS[x.category]) + '</span>' : '') + (x.type === 'settlement' && x.settle_dir ? ' <span class="muted tiny">(' + (x.settle_dir == 1 ? 'تزيد' : 'تُنقص') + ')</span>' : '') + (x.voided ? ' <span class="badge r">ملغى</span><div class="tiny" style="color:#f0b3a7">سبب الإلغاء: ' + esc(x.void_reason || '') + '</div>' : '') + '<div class="muted tiny">' + [x.payment_method, x.recipient_name ? 'المستلم: ' + x.recipient_name : '', x.recorded_by_name ? 'سجّله: ' + x.recorded_by_name : '', x.att_count ? 'مرفقات: ' + x.att_count : ''].filter(Boolean).map(esc).join(' · ') + '</div>'; } },
      { l: 'التوقيع', v: function (x) { return sigCell(x, 38); } },
      { l: 'الملاحظات', v: function (x) { return esc(x.notes || ''); } },
    ];
    var xcols = [{ l: 'م', x: function (x, i) { return i + 1; } }, { l: 'التاريخ', x: function (x) { return x.date; } }, { l: 'النوع', x: function (x) { return LT[x.type] + (x.voided ? ' (ملغى)' : ''); } }, { l: 'البيان', x: function (x) { return x.description; } }, { l: 'التصنيف', x: function (x) { return x.category ? CATS[x.category] : ''; } }, { l: 'المبلغ', x: function (x) { return num(x.amount_cents); } }, { l: 'طريقة الدفع', x: function (x) { return x.payment_method; } }, { l: 'المستلم', x: function (x) { return x.recipient_name; } }, { l: 'التوقيع', x: function (x) { return x.sig_id ? 'موقّع' : ''; } }, { l: 'الملاحظات', x: function (x) { return x.notes; } }, { l: 'المسجّل', x: function (x) { return x.recorded_by_name; } }];
    function vis() { return $('[name=showvoid]').checked ? rows : rows.filter(function (x) { return !x.voided; }); }
    function draw() {
      var t = ledgerTotals(rows); var v = vis();
      $('#lst').innerHTML = table(cols, v, { click: 'lent', rowcls: function (x) { return x.voided ? 'void' : ''; }, empty: 'لا توجد سجلات' + (allm ? '' : ' في هذا الشهر') });
      $('#tot').innerHTML = totalsHTML(t);
      $('#sum').innerHTML = allm ? '<div class="card"><div class="muted small">الملخص المالي الشهري يظهر عند اختيار شهر محدد.</div></div>' : summaryHTML(t, lm.lines, S.settings);
    }
    function load() { var ff = readForm($('#tf')); f = ff; api('/api/ledger' + qs({ employee_id: eid, from: range.from, to: range.to, type: ff.type, q: ff.q, state: 'all' })).then(function (x) { rows = x; draw(); }).catch(function (x) { toast(x.message, true); }); }
    var tm; $('#tf').addEventListener('input', function (ev) { if (ev.target.name === 'showvoid') return draw(); clearTimeout(tm); tm = setTimeout(load, 280); });
    $('#tf').addEventListener('change', function (ev) { if (ev.target.name === 'showvoid') return; clearTimeout(tm); tm = setTimeout(load, 0); });
    $('#nl').onclick = function () { ledgerForm(null, e, load); };
    ACT.lent = function (a) { ledgerDetail(+a.getAttribute('data-id'), load); };
    ACT.inv = function () { invoiceForm(e, month, lm, function (n) { lm = n; draw(); }); };
    var monthAr = function (m) { var mm = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']; return mm[+m.slice(5, 7) - 1] + ' <span class="num">' + m.slice(0, 4) + '</span> (<span class="num">' + m + '</span>)'; };
    function pr(pdf) {
      var v = vis(); var t = ledgerTotals(rows);
      var pc = [{ l: 'م', w: '5%', v: function (x, i) { return '<span class="num">' + (i + 1) + '</span>'; } }, { l: 'المبلغ', w: '13%', v: function (x) { return M(x.amount_cents); } }, { l: 'التاريخ', w: '12%', v: function (x) { return D(x.date); } },
        { l: 'البيان', w: '38%', v: function (x) { return '<b>' + LT[x.type] + '</b> — ' + esc(x.description) + (x.type === 'expense' && x.category ? ' (' + esc(CATS[x.category]) + ')' : '') + (x.voided ? ' — ملغى: ' + esc(x.void_reason || '') : ''); } },
        { l: 'التوقيع', w: '14%', v: function (x) { return x.sig_id ? '<img src="/api/files/' + x.sig_id + '" alt="" style="height:30px;max-width:100px">' : ''; } }, { l: 'الملاحظات', w: '18%', v: function (x) { return esc(x.notes || ''); } }];
      var html = '<div class="pr-emp"><div class="pr-emp-h">بيانات الموظف</div><div class="pr-emp-b"><div><span>اسم الموظف:</span> <b>' + esc(e.full_name) + '</b>' + (e.emp_no ? ' <span class="num">(' + esc(e.emp_no) + ')</span>' : '') + '</div><div><span>الشهر والسنة:</span> <b>' + (allm ? 'كل الأشهر' : monthAr(month)) + '</b></div></div></div>' +
        ptable(pc, v, '', function (x) { return x.voided ? 'void' : ''; }) +
        '<div class="pr-tot">' + ['advance', 'expense', 'refund', 'settlement'].map(function (k) { return '<div>إجمالي ' + LT[k] + ': <b>' + money(t[k]) + '</b></div>'; }).join('') + '</div>' +
        (allm ? '' : summaryHTML(t, lm.lines, S.settings, true)) +
        '<div class="pr-sig"><div>توقيع المحاسب</div><div>توقيع الموظف</div><div>اعتماد الإدارة</div></div>';
      printDoc('سجل السلف والمصروفات', '', html, { pdf: pdf, paper: 1 });
    }
    $('#pr').onclick = function () { pr(); }; $('#pd').onclick = function () { pr(true); };
    $('#cv').onclick = function () { printCover(); };
    $('#xl').onclick = function () { var t = ledgerTotals(rows); var c = netCalc(t, lm.lines, S.settings); var sum = [{ 'البند': 'الموظف', 'القيمة': e.full_name }, { 'البند': 'الشهر', 'القيمة': allm ? 'كل الأشهر' : month }]; ['advance', 'expense', 'refund', 'settlement'].forEach(function (k) { sum.push({ 'البند': 'إجمالي ' + LT[k], 'القيمة': num(t[k]) }); }); if (!allm) { sum.push({ 'البند': 'عدد الفواتير', 'القيمة': c.invoices }, { 'البند': 'الإيراد', 'القيمة': num(c.rev) }, { 'البند': 'حصة السائق', 'القيمة': num(c.share) }, { 'البند': 'إجمالي الديزل', 'القيمة': num(t.diesel) }, { 'البند': 'ثلث الديزل', 'القيمة': num(c.dThird) }, { 'البند': 'المصاريف الأخرى', 'القيمة': num(t.other) }, { 'البند': 'الصافي', 'القيمة': S.settings.net_confirmed === 'on' ? num(c.net) : 'غير معتمد بعد' }, { 'البند': 'القاعدة', 'القيمة': ruleText(S.settings) }); }
      exportXLSX('سجل-' + e.full_name + '-' + (allm ? 'كامل' : month), [{ name: 'السجل', rows: xrows(xcols, vis()) }, { name: 'الملخص', rows: sum }]); };
    load();
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
}
function invoiceForm(e, month, lm, done) {
  var lines = (lm.lines || []).map(function (l) { return { count: String(l.count), price: centsToStr(l.price_cents) }; }); if (!lines.length) lines.push({ count: '', price: '' });
  var m = modal('الفواتير والسعر — ' + e.full_name + ' — ' + month, '<p class="muted small" style="margin-top:0">أدخل عدد الفواتير وسعر الفاتورة لهذا الشهر. إذا اختلف السعر أضف سطرًا لكل سعر. لا توجد قيمة افتراضية.</p><div id="il"></div><button type="button" class="btn sm" id="ia">' + IC.plus + 'إضافة سطر سعر</button><label class="f" style="margin-top:12px">ملاحظات<textarea class="inp" id="in">' + esc(lm.notes || '') + '</textarea></label><div class="err" id="ier"></div><div class="mf"><button class="btn pri" id="isv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>');
  function drawL() { $('#il', m).innerHTML = lines.map(function (l, i) { return '<div class="irow" style="grid-template-columns:1fr 1fr 40px"><input class="inp" inputmode="numeric" dir="ltr" placeholder="عدد الفواتير" aria-label="عدد الفواتير" data-i="' + i + '" data-f="count" value="' + esc(l.count) + '"><input class="inp" inputmode="decimal" dir="ltr" placeholder="السعر (ر.س)" aria-label="السعر" data-i="' + i + '" data-f="price" value="' + esc(l.price) + '"><button type="button" class="ibtn" data-del="' + i + '" aria-label="حذف">' + IC.x + '</button></div>'; }).join(''); }
  drawL();
  $('#il', m).addEventListener('input', function (ev) { var t = ev.target; if (t.dataset.i !== undefined) lines[+t.dataset.i][t.dataset.f] = t.value.trim(); });
  $('#il', m).addEventListener('click', function (ev) { var b = ev.target.closest('[data-del]'); if (b) { lines.splice(+b.dataset.del, 1); if (!lines.length) lines.push({ count: '', price: '' }); drawL(); } });
  $('#ia', m).onclick = function () { lines.push({ count: '', price: '' }); drawL(); };
  $('#isv', m).onclick = function () { var b = this; b.disabled = true; api('/api/ledger-month', { method: 'PUT', body: { employee_id: e.id, month: month, lines: lines, notes: $('#in', m).value } }).then(function (r) { m.close(); toast('تم الحفظ'); done({ lines: r.lines, notes: r.notes }); }).catch(function (x) { $('#ier', m).textContent = x.message; b.disabled = false; }); };
}
function printCover() {
  $('#print').innerHTML = '<div class="pr-cover"><div class="pr-cover-logo">' + LOGO_LIGHT + '</div><div class="pr-cover-co">شركة بوابة الآليات المتحدة المحدودة</div><div class="pr-cover-en">Machinery Gate United Co. Ltd</div><div class="pr-cover-t">سجل السلف والمصروفات</div></div>';
  setTimeout(function () { window.print(); }, 60);
}
function ledgerFields(emp, row) {
  var f = [];
  if (!emp) f.push({ k: 'employee_id', l: 'الموظف', t: 'select', req: 1, blank: '— اختر الموظف —', opts: S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return [e.id, e.full_name + (e.emp_no ? ' (' + e.emp_no + ')' : '')]; }) });
  f.push({ k: 'date', l: 'التاريخ', t: 'date', req: 1 }, { k: 'type', l: 'نوع العملية', t: 'seg', req: 1, full: 1, opts: Object.keys(LT).map(function (k) { return [k, LT[k]]; }) },
    { k: 'description', l: 'البيان', req: 1, full: 1, ph: 'مثال: سلفة نقدية / ديزل / قطع غيار…' }, { k: 'amount_cents', l: 'المبلغ (ر.س)', t: 'money', req: 1, ph: '0.00' },
    { k: 'payment_method', l: 'طريقة الدفع', t: 'select', opts: PAY, blank: '— عند الحاجة —' }, { k: 'recipient_name', l: 'اسم المستلم' },
    { k: 'settle_dir', l: 'أثر التسوية على الرصيد', t: 'select', opts: [['-1', 'تُنقص الرصيد (مثل خصم من الراتب)'], ['1', 'تزيد الرصيد']], blank: '— غير محدد (لا تدخل في الرصيد) —', hide: 1 },
    { k: 'category', l: 'تصنيف المصروف', t: 'select', opts: Object.keys(CATS).filter(function (k) { return k !== 'salaries'; }).map(function (k) { return [k, k === 'fuel' ? 'ديزل / وقود' : CATS[k]]; }), hide: 1, blank: '— مصاريف أخرى (بدون تصنيف) —', help: 'اختر «ديزل» ليُحتسب في إجمالي الديزل في الملخص الشهري' },
    { k: 'vehicle_id', l: 'المركبة (اختياري)', t: 'select', opts: S.lk.vehicles.filter(function (v) { return !v.archived; }).map(function (v) { return [v.id, vehLabel(v)]; }), hide: 1 },
    { k: 'notes', l: 'ملاحظات', t: 'textarea' });
  return f;
}
function attachUI(sig) {
  return '<div class="full" style="grid-column:1/-1"><label class="f"><span>المرفقات (صورة إيصال أو مستند — اختياري)</span><input class="inp" type="file" id="files" accept="image/*,application/pdf" multiple></label>' +
    (sig ? '<label class="chk" style="margin-top:10px"><input type="checkbox" id="sigon"> إضافة توقيع المستلم</label><div id="sigw" class="hide" style="margin-top:8px"><canvas class="sig" id="sigc" aria-label="مساحة التوقيع"></canvas><button type="button" class="btn sm ghost" id="sigx" style="margin-top:6px">مسح التوقيع</button></div>' : '') + '</div>';
}
function sigPad(root) {
  var c = $('#sigc', root); if (!c) return null; var on = $('#sigon', root); var drawn = false; var ctx;
  function setup() { var r = c.getBoundingClientRect(); var dpr = window.devicePixelRatio || 1; c.width = r.width * dpr; c.height = r.height * dpr; ctx = c.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.strokeStyle = '#141517'; drawn = false; }
  on.onchange = function () { $('#sigw', root).classList.toggle('hide', !on.checked); if (on.checked) setup(); };
  var down = false, lx, ly;
  function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  c.addEventListener('pointerdown', function (e) { down = true; c.setPointerCapture(e.pointerId); var p = pos(e); lx = p[0]; ly = p[1]; });
  c.addEventListener('pointermove', function (e) { if (!down) return; var p = pos(e); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(p[0], p[1]); ctx.stroke(); lx = p[0]; ly = p[1]; drawn = true; });
  c.addEventListener('pointerup', function () { down = false; });
  $('#sigx', root).onclick = setup;
  return { get: function () { return on.checked && drawn ? new Promise(function (res) { c.toBlob(res, 'image/png'); }) : Promise.resolve(null); } };
}
function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 900000) return Promise.resolve(file);
  return new Promise(function (res) {
    var img = new Image(); var u = URL.createObjectURL(file);
    img.onload = function () { var s = Math.min(1, 1800 / Math.max(img.width, img.height)); var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { if (!b) return res(file); b.name = file.name.replace(/\.\w+$/, '') + '.jpg'; res(b); }, 'image/jpeg', 0.85); };
    img.onerror = function () { res(file); }; img.src = u;
  });
}
function uploadAll(entity, id, root, pad) {
  var files = $('#files', root) ? Array.prototype.slice.call($('#files', root).files) : [];
  var jobs = files.map(function (f) { return shrink(f).then(function (b) { return api('/api/files' + qs({ entity: entity, id: id, kind: 'receipt' }), { method: 'POST', body: b, headers: { 'content-type': b.type || f.type, 'x-filename': encodeURIComponent(b.name || f.name) } }); }); });
  return Promise.all(jobs).then(function () { return pad ? pad.get() : null; }).then(function (b) { if (b) return api('/api/files' + qs({ entity: entity, id: id, kind: 'signature' }), { method: 'POST', body: b, headers: { 'content-type': 'image/png', 'x-filename': encodeURIComponent('توقيع-المستلم.png') } }); });
}
function ledgerForm(row, emp, done) {
  lookup().then(function () {
    var vals = row ? Object.assign({}, row, { amount_cents: centsToStr(row.amount_cents), settle_dir: row.settle_dir === null ? '' : String(row.settle_dir) }) : { date: today(), type: 'advance' };
    var m = modal(row ? 'تعديل عملية' : 'إضافة عملية' + (emp ? ' — ' + emp.full_name : ''), '<form class="frm" id="lf">' + formHTML(ledgerFields(emp || (row ? { id: row.employee_id } : null), row), vals) + (row ? '' : attachUI(true)) + '<div class="full muted tiny" style="grid-column:1/-1">المحاسب المسجّل: ' + esc(row ? row.recorded_by_name : S.user.name) + '</div></form><div class="err" id="ler"></div><div class="mf"><button class="btn pri" id="lsv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>', { wide: 1 });
    var fm = $('#lf', m); var pad = row ? null : sigPad(m);
    function tog() { var t = (fm.querySelector('[name=type]:checked') || {}).value; $('[data-k=settle_dir]', m).classList.toggle('hide', t !== 'settlement'); $('[data-k=category]', m).classList.toggle('hide', t !== 'expense'); $('[data-k=vehicle_id]', m).classList.toggle('hide', t !== 'expense'); }
    fm.addEventListener('change', tog); tog();
    $('#lsv', m).onclick = function () {
      var d = readForm(fm); var er = $('#ler', m);
      if (emp) d.employee_id = emp.id; else if (row) d.employee_id = row.employee_id;
      if (!d.employee_id) return er.textContent = 'اختر الموظف';
      if (!d.date) return er.textContent = 'التاريخ مطلوب';
      if (!d.type) return er.textContent = 'اختر نوع العملية';
      if (!d.description) return er.textContent = 'البيان مطلوب';
      if (!/^\d+([.٫]\d{1,2})?$/.test(d.amount_cents.replace(/[,،\s]/g, '').replace(/[٠-٩]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(x); })) || parseFloat(d.amount_cents.replace(/[,،]/g, '')) <= 0) return er.textContent = 'المبلغ غير صحيح';
      if (d.type !== 'expense') { d.category = ''; d.vehicle_id = ''; }
      var b = this; b.disabled = true; er.textContent = '';
      api('/api/ledger' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { return row ? r : uploadAll('ledger', r.id, m, pad).then(function () { return r; }); })
        .then(function () { m.close(); toast('تم الحفظ'); done && done(); }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
    };
  });
}
function attHTML(list) {
  if (!list || !list.length) return '<div class="muted small">لا توجد مرفقات</div>';
  return '<div class="att">' + list.map(function (a) { var img = /^image\//.test(a.mime); return '<a href="/api/files/' + a.id + '" target="_blank" rel="noopener" title="' + esc(a.filename) + '">' + (img ? '<img src="/api/files/' + a.id + '" alt="' + esc(a.filename) + '" loading="lazy">' : '<div class="pdf">PDF</div>') + '<div style="padding:3px">' + (a.kind === 'signature' ? (a.filename === 'توقيع-السائق.png' ? 'توقيع السائق' : 'توقيع المستلم') : a.kind === 'signature_old' ? 'توقيع سابق (أُلغي بالتعديل)' : esc((a.filename || '').slice(0, 18))) + '</div></a>'; }).join('') + '</div>';
}
function ledgerDetail(id, done) {
  api('/api/ledger/' + id).then(function (r) {
    var w = can(FIN);
    var m = modal(LT[r.type] + ' — ' + r.employee_name, (r.voided ? '<div class="note" style="margin-bottom:12px">قيد ملغى — السبب: ' + esc(r.void_reason || '') + '</div>' : '') +
      '<dl class="kv"><dt>التاريخ</dt><dd>' + D(r.date) + '</dd><dt>النوع</dt><dd class="t-' + r.type + '">' + LT[r.type] + (r.type === 'settlement' ? ' — ' + (r.settle_dir == 1 ? 'تزيد الرصيد' : r.settle_dir == -1 ? 'تُنقص الرصيد' : 'غير محدد الأثر') : '') + '</dd><dt>البيان</dt><dd>' + esc(r.description) + '</dd><dt>المبلغ</dt><dd><b>' + M(r.amount_cents) + '</b> ر.س</dd><dt>طريقة الدفع</dt><dd>' + esc(r.payment_method || '—') + '</dd><dt>المستلم</dt><dd>' + esc(r.recipient_name || '—') + '</dd>' + (r.category ? '<dt>التصنيف</dt><dd>' + esc(CATS[r.category]) + '</dd>' : '') + (r.vehicle_no ? '<dt>المركبة</dt><dd>' + esc(r.vehicle_no) + '</dd>' : '') + '<dt>المحاسب المسجّل</dt><dd>' + esc(r.recorded_by_name || '') + '</dd><dt>ملاحظات</dt><dd>' + esc(r.notes || '—') + '</dd></dl>' +
      (r.voided ? '' : '<div class="sigbox">' + (r.sig_id ? '<span class="badge g">' + IC.lock + ' موقّع' + (r.sig_at ? ' ' + DT(r.sig_at) + (r.sig_mode === 'handed' ? ' — على جهاز ' + esc(r.sig_user_name || '') : ' — من حساب السائق') : '') + '</span>' : r.sig_cleared_at ? '<span class="badge y">يحتاج توقيع جديد</span>' : '<span class="muted small">غير موقّع</span>') + (w ? '<button class="btn sm" id="sgn">' + IC.sign + 'توقيع السائق الآن</button>' : '') + (r.sig_hash ? '<div class="muted tiny ltr" style="margin-top:4px">SHA-256: ' + esc(r.sig_hash.slice(0, 24)) + '…</div>' : '') + '</div>') +
      '<h4 style="margin:16px 0 8px">المرفقات</h4>' + attHTML(r.attachments) + (w && !r.voided ? '<div style="margin-top:8px"><input class="inp" type="file" id="files" accept="image/*,application/pdf" multiple aria-label="إضافة مرفق"><button class="btn sm" id="upb" style="margin-top:6px">' + IC.clip + 'رفع المرفقات</button></div>' : '') +
      (r.history ? '<h4 style="margin:16px 0 8px">سجل التعديلات</h4>' + histHTML(r.history) : '') +
      (w ? '<div class="mf">' + (r.voided ? (S.user.role === 'admin' ? '<button class="btn" id="rsb">استعادة القيد</button>' : '') : '<button class="btn" id="edb">' + IC.edit + 'تعديل</button><button class="btn dng" id="vdb">إلغاء القيد</button>') + '</div>' : ''), { wide: 1, nofocus: 1 });
    if ($('#edb', m)) $('#edb', m).onclick = function () { if (r.sig_id && !confirm('هذا القيد موقّع. أي تعديل يلغي التوقيع ويحتاج توقيع جديد. متابعة؟')) return; m.close(); ledgerForm(r, null, done); };
    if ($('#sgn', m)) $('#sgn', m).onclick = function () { m.close(); signLedger(r, function () { ledgerDetail(id, done); done && done(); }); };
    if ($('#vdb', m)) $('#vdb', m).onclick = function () { askReason('إلغاء القيد (لا يُحذف نهائيًا)', 'سبب الإلغاء').then(function (rs) { if (rs) api('/api/ledger/' + id + '/archive', { body: { reason: rs } }).then(function () { m.close(); toast('تم إلغاء القيد'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
    if ($('#rsb', m)) $('#rsb', m).onclick = function () { api('/api/ledger/' + id + '/restore', { body: {} }).then(function () { m.close(); toast('تمت الاستعادة'); done && done(); }).catch(function (x) { toast(x.message, true); }); };
    if ($('#upb', m)) $('#upb', m).onclick = function () { var b = this; b.disabled = true; uploadAll('ledger', id, m, null).then(function () { m.close(); toast('تم رفع المرفقات'); ledgerDetail(id, done); done && done(); }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
  }).catch(function (x) { toast(x.message, true); });
}

// ---------- maintenance ----------
function maintCard(m) {
  return '<div class="card mcard" data-act="mopen" data-id="' + m.id + '" tabindex="0" style="margin-top:10px;padding:14px 16px"><div class="hd"><b>' + esc(m.person_name) + '</b>' + D(m.date) + (m.vehicle_no || m.vehicle_text ? '<span class="badge">' + esc(m.vehicle_no ? m.vehicle_no + (m.vehicle_plate ? ' — ' + m.vehicle_plate : '') : m.vehicle_text) + '</span>' : '') + (m.archived ? '<span class="badge r">مؤرشف</span>' : '') + '<span class="sp" style="flex:1"></span><span class="muted tiny">أدخله: ' + esc(m.entered_by_name || '') + '</span></div>' +
    '<ul class="items">' + (m.items || []).map(function (i) { return '<li><span>' + esc(i.item) + '</span><span class="q' + (i.qty ? '' : ' none') + '">' + (i.qty ? esc(i.qty) : '—') + '</span></li>'; }).join('') + '</ul>' + (m.notes ? '<div class="muted small" style="margin-top:6px">' + esc(m.notes) + '</div>' : '') + '</div>';
}
function maintPrint(list, title, sub, pdf) {
  var html = list.length ? list.map(function (m) { return '<div class="pr-rec"><h4>' + esc(m.person_name) + ' — <span class="num">' + esc(m.date) + '</span>' + (m.vehicle_no || m.vehicle_text ? ' — المركبة: ' + esc(m.vehicle_no || m.vehicle_text) : '') + '</h4>' + ptable([{ l: 'م', w: '6%', v: function (x, i) { return '<span class="num">' + (i + 1) + '</span>'; } }, { l: 'العمل / القطعة', v: function (x) { return esc(x.item); } }, { l: 'الكمية', w: '20%', v: function (x) { return x.qty ? '<span class="num">' + esc(x.qty) + '</span>' : '—'; } }], m.items || []) + (m.notes ? '<div class="pr-note">ملاحظات: ' + esc(m.notes) + '</div>' : '') + '<div class="tiny" style="font-size:8pt;color:#555;margin-top:3px">أدخله: ' + esc(m.entered_by_name || '') + '</div></div>'; }).join('') : '<p>لا توجد سجلات</p>';
  printDoc(title, sub, html, { pdf: pdf });
}
function maintX(rows) { var out = []; rows.forEach(function (m) { (m.items.length ? m.items : [{ item: '', qty: '' }]).forEach(function (i, k) { out.push({ 'رقم السجل': m.id, 'التاريخ': m.date, 'اسم الشخص': m.person_name, 'المركبة': m.vehicle_no ? m.vehicle_no + (m.vehicle_plate ? ' — ' + m.vehicle_plate : '') : (m.vehicle_text || ''), 'م': k + 1, 'العمل / القطعة': i.item, 'الكمية': i.qty || '', 'ملاحظات': k === 0 ? (m.notes || '') : '', 'أدخله': m.entered_by_name, 'الحالة': m.archived ? 'مؤرشف' : '' }); }); }); return out; }
ROUTES.maintenance = function (parts, q) {
  lookup().then(function () {
    var people = []; S.lk.employees.forEach(function (e) { if (!e.archived) people.push(e.full_name); });
    var pg = listPage({ title: 'سجلات الصيانة', sub: 'اسم الشخص ثم أعمال الصيانة وقطع الغيار والكميات', ent: 'maintenance', addLabel: 'سجل صيانة جديد', xname: 'سجل-الصيانة', q: { employee_id: q.employee_id || '', person_name: q.person || '' },
      filters: [{ k: 'from', l: 'من', t: 'date' }, { k: 'to', l: 'إلى', t: 'date' }, { k: 'vehicle_id', l: 'المركبة', opts: S.lk.vehicles.map(function (v) { return [v.id, vehLabel(v)]; }) }, { k: 'employee_id', l: 'الموظف', opts: S.lk.employees.map(function (e) { return [e.id, e.full_name]; }) }],
      listHTML: function (rows) { var ext = (q.person ? '<div class="note gray" style="margin-bottom:8px">سجل صيانة: <b>' + esc(q.person) + '</b> <a href="#maintenance">إظهار الكل</a></div>' : ''); var rs = q.person ? rows.filter(function (r) { return r.person_name === q.person; }) : rows; return ext + (rs.length ? rs.map(maintCard).join('') : '<div class="empty">لا توجد سجلات</div>'); },
      onAdd: function (reload) { maintForm(null, reload); },
      print: function (rows, f, pdf) { maintPrint(q.person ? rows.filter(function (r) { return r.person_name === q.person; }) : rows, q.person ? 'سجل الصيانة: ' + q.person : 'سجل الصيانة', filterSub(f), pdf); },
      xlsx: function (rows) { return [{ name: 'سجل الصيانة', rows: maintX(rows) }]; } });
    ACT.mopen = function (a) { maintDetail(+a.getAttribute('data-id'), pg.reload); };
    if (q.open) maintDetail(+q.open, pg.reload);
  });
};
function maintForm(row, done) {
  lookup().then(function () {
    var items = row ? row.items.map(function (i) { return { item: i.item, qty: i.qty || '' }; }) : [{ item: '', qty: '' }];
    var names = S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return e.full_name; });
    var fields = [{ k: 'person_name', l: 'اسم السائق أو الشخص', req: 1, dl: names, ph: 'اكتب الاسم أو اختر من القائمة' }, { k: 'date', l: 'تاريخ الصيانة', t: 'date', req: 1 },
      { k: 'vehicle_id', l: 'المركبة (إن وُجدت)', t: 'select', opts: S.lk.vehicles.filter(function (v) { return !v.archived; }).map(function (v) { return [v.id, vehLabel(v)]; }), blank: '— بدون مركبة / غير مسجلة —' },
      { k: 'vehicle_text', l: 'رقم المركبة أو نوعها (إن لم تكن مسجلة)', ph: 'اختياري' }];
    var m = modal(row ? 'تعديل سجل صيانة' : 'سجل صيانة جديد', '<form class="frm" id="mf">' + formHTML(fields, row || { date: today() }) +
      '<div class="full" style="grid-column:1/-1"><div class="bar" style="margin:4px 0 8px"><b style="flex:1">أعمال الصيانة وقطع الغيار</b><span class="muted tiny">الكمية اختيارية</span></div><div class="irow muted tiny" style="margin-bottom:4px"><span></span><span>اسم القطعة / العمل</span><span>الكمية</span><span></span></div><div id="il"></div><button type="button" class="btn sm" id="ia">' + IC.plus + 'إضافة بند</button></div>' +
      fieldHTML({ k: 'notes', l: 'ملاحظات', t: 'textarea' }, row ? row.notes : '') + (row ? '' : attachUI(false)) + '<div class="full muted tiny" style="grid-column:1/-1">الموظف المدخل: ' + esc(row ? row.entered_by_name : S.user.name) + '</div></form><div class="err" id="mer"></div><div class="mf"><button class="btn pri" id="msv">حفظ السجل</button><button class="btn ghost" data-close>إلغاء</button></div>', { wide: 1 });
    function drawI() { $('#il', m).innerHTML = items.map(function (it, i) { return '<div class="irow"><span class="n num">' + (i + 1) + '</span><input class="inp" data-i="' + i + '" data-f="item" value="' + esc(it.item) + '" placeholder="مثال: فلتر زيت" aria-label="اسم القطعة أو العمل ' + (i + 1) + '" maxlength="200"><input class="inp" data-i="' + i + '" data-f="qty" value="' + esc(it.qty) + '" placeholder="الكمية" aria-label="الكمية ' + (i + 1) + '" maxlength="60"><button type="button" class="ibtn" data-del="' + i + '" aria-label="حذف البند ' + (i + 1) + '">' + IC.x + '</button></div>'; }).join(''); }
    drawI();
    $('#il', m).addEventListener('input', function (ev) { var t = ev.target; if (t.dataset.i !== undefined) items[+t.dataset.i][t.dataset.f] = t.value; });
    $('#il', m).addEventListener('click', function (ev) { var b = ev.target.closest('[data-del]'); if (b) { items.splice(+b.dataset.del, 1); if (!items.length) items.push({ item: '', qty: '' }); drawI(); } });
    $('#ia', m).onclick = function () { items.push({ item: '', qty: '' }); drawI(); var ins = $$('#il input[data-f=item]', m); ins[ins.length - 1].focus(); };
    $('#msv', m).onclick = function () {
      var d = readForm($('#mf', m)); var er = $('#mer', m);
      var its = items.map(function (i) { return { item: i.item.trim(), qty: i.qty.trim() }; }).filter(function (i) { return i.item || i.qty; });
      if (!d.person_name) return er.textContent = 'اسم الشخص مطلوب';
      if (!d.date) return er.textContent = 'التاريخ مطلوب';
      if (!its.length) return er.textContent = 'أضف بندًا واحدًا على الأقل';
      if (its.some(function (i) { return !i.item; })) return er.textContent = 'كل بند يحتاج اسم القطعة أو العمل';
      var emp = S.lk.employees.find(function (e) { return e.full_name === d.person_name; }); d.employee_id = emp ? emp.id : '';
      d.items = its; var b = this; b.disabled = true;
      api('/api/maintenance' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { return row ? r : uploadAll('maintenance', r.id, m, null).then(function () { return r; }); })
        .then(function () { m.close(); toast('تم حفظ سجل الصيانة'); done && done(); }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
    };
  });
}
function maintDetail(id, done) {
  api('/api/maintenance/' + id).then(function (r) {
    var canEdit = can(FIN) || (S.user.role === 'maintenance' && r.entered_by === S.user.id);
    var m = modal('سجل صيانة — ' + r.person_name, maintCard(r).replace('data-act="mopen"', '') + '<h4 style="margin:16px 0 8px">المرفقات</h4>' + attHTML(r.attachments) + (r.history ? '<h4 style="margin:16px 0 8px">تاريخ التعديلات</h4>' + histHTML(r.history) : '') +
      '<div class="mf">' + (canEdit && !r.archived ? '<button class="btn" id="me">' + IC.edit + 'تعديل</button>' : '') + '<button class="btn" id="mp">' + IC.print + 'طباعة السجل</button><a class="btn ghost" href="#maintenance?person=' + encodeURIComponent(r.person_name) + '">سجل ' + esc(r.person_name) + ' السابق</a>' + (can(FIN) && !r.archived ? '<button class="btn dng" id="ma">' + IC.box + 'أرشفة</button>' : '') + (S.user.role === 'admin' && r.archived ? '<button class="btn" id="mr">استعادة</button>' : '') + '</div>', { wide: 1, nofocus: 1 });
    $$('a', m).forEach(function (a) { a.addEventListener('click', function () { m.close(); }); });
    if ($('#me', m)) $('#me', m).onclick = function () { m.close(); maintForm(r, function () { done && done(); }); };
    $('#mp', m).onclick = function () { maintPrint([r], 'سجل صيانة', ''); };
    if ($('#ma', m)) $('#ma', m).onclick = function () { askReason('أرشفة سجل الصيانة', 'سبب الأرشفة').then(function (rs) { if (rs) api('/api/maintenance/' + id + '/archive', { body: { reason: rs } }).then(function () { m.close(); toast('تمت الأرشفة'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
    if ($('#mr', m)) $('#mr', m).onclick = function () { api('/api/maintenance/' + id + '/restore', { body: {} }).then(function () { m.close(); toast('تمت الاستعادة'); done && done(); }).catch(function (x) { toast(x.message, true); }); };
  }).catch(function (x) { toast(x.message, true); });
}

// ---------- vehicles ----------
var VEH_F = function () { return [
  { k: 'internal_no', l: 'الرقم الداخلي', req: 1 }, { k: 'plate', l: 'رقم اللوحة' }, { k: 'kind', l: 'نوع المركبة أو المعدة', dl: KINDS }, { k: 'category', l: 'التصنيف', t: 'select', req: 1, opts: [['vehicle', 'مركبة / شاحنة'], ['trailer', 'مقطورة (سطحة، لوبد…)']] },
  { k: 'make', l: 'الشركة المصنعة' }, { k: 'model', l: 'الموديل' }, { k: 'year', l: 'سنة الصنع' },
  { k: 'driver_id', l: 'السائق المرتبط', t: 'select', opts: S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return [e.id, e.full_name]; }) },
  { k: 'insurance_no', l: 'رقم وثيقة التأمين' }, { k: 'insurance_exp', l: 'تاريخ انتهاء التأمين', t: 'date' }, { k: 'registration_no', l: 'رقم الاستمارة' }, { k: 'registration_exp', l: 'تاريخ انتهاء الاستمارة', t: 'date' },
  { k: 'inspection_exp', l: 'تاريخ انتهاء الفحص الدوري', t: 'date' }, { k: 'other_doc', l: 'مستند آخر (اسمه)' }, { k: 'other_doc_exp', l: 'تاريخ انتهاء المستند الآخر', t: 'date' }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }]; };
function docStatus(v) { var rs = docRows(v); if (!rs.length) return '<span class="muted tiny">غير مسجلة</span>'; var mn = rs.reduce(function (a, r) { return r.days < a.days ? r : a; }); var lim = +S.settings.expiry_days || 30; return mn.days <= lim ? expBadge(mn.days) + ' <span class="tiny muted">' + esc(mn.doc) + '</span>' : '<span class="badge g">سارية</span>'; }
var VEH_COLS = [
  { l: 'الرقم الداخلي', cls: 'ttl', v: function (r) { return '<span class="num">' + esc(r.internal_no) + '</span>' + (r.archived ? ' <span class="badge r">مؤرشف</span>' : ''); }, x: function (r) { return r.internal_no; } },
  { l: 'اللوحة', v: function (r) { return esc(r.plate || ''); }, x: function (r) { return r.plate; } },
  { l: 'النوع', v: function (r) { return esc(r.kind || ''); }, x: function (r) { return r.kind; } },
  { l: 'التصنيف', v: function (r) { return esc(VCAT[r.category] || ''); }, x: function (r) { return VCAT[r.category]; } },
  { l: 'المصنع / الموديل', v: function (r) { return esc([r.make, r.model, r.year].filter(Boolean).join(' ')); }, x: function (r) { return [r.make, r.model, r.year].filter(Boolean).join(' '); } },
  { l: 'السائق', v: function (r) { return esc(r.driver_name || ''); }, x: function (r) { return r.driver_name; } },
  { l: 'المستندات', v: function (r) { return docStatus(r); }, x: function (r) { return ['التأمين: ' + (r.insurance_exp || '—'), 'الاستمارة: ' + (r.registration_exp || '—'), 'الفحص: ' + (r.inspection_exp || '—')].join(' | '); } },
];
ROUTES.vehicles = function (parts) {
  if (parts[1]) return viewVehicle(+parts[1]);
  lookup(true).then(function () {
    listPage({ title: 'المركبات والمقطورات', ent: 'vehicles', cols: VEH_COLS, addLabel: 'إضافة مركبة', click: 'veh', xname: 'المركبات',
      filters: [{ k: 'category', l: 'التصنيف', opts: [['vehicle', 'مركبات'], ['trailer', 'مقطورات']] }],
      onAdd: function (reload) { vehForm(null, reload); },
      print: function (rows, f, pdf) { printDoc('سجل المركبات والمقطورات', filterSub(f), ptable(VEH_COLS.map(function (c) { return { l: c.l, v: function (r) { return esc(c.x(r) || ''); } }; }), rows), { pdf: pdf }); } });
  });
};
ACT.veh = function (a) { go('#vehicles/' + a.getAttribute('data-id')); };
function vehForm(row, done) {
  lookup().then(function () {
    var m = modal(row ? 'تعديل مركبة' : 'إضافة مركبة / مقطورة', '<p class="muted small" style="margin-top:0">كل الحقول اختيارية عدا الرقم الداخلي.</p><form class="frm" id="vf">' + formHTML(VEH_F(), row || { category: 'vehicle' }) + '</form><div class="err" id="ver"></div><div class="mf"><button class="btn pri" id="vsv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>', { wide: 1 });
    $('#vsv', m).onclick = function () { var d = readForm($('#vf', m)); if (!d.internal_no) { $('#ver', m).textContent = 'الرقم الداخلي مطلوب'; return; } var b = this; b.disabled = true;
      api('/api/vehicles' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { m.close(); toast('تم الحفظ'); S.lk = null; done && done(r); }).catch(function (x) { $('#ver', m).textContent = x.message; b.disabled = false; }); };
  });
}
function viewVehicle(id) {
  loading();
  Promise.all([api('/api/vehicles/' + id), api('/api/maintenance' + qs({ vehicle_id: id })), api('/api/opex' + qs({ vehicle_id: id })), lookup()]).then(function (r) {
    var v = r[0], mt = r[1], ox = r[2]; var docs = docRows(v);
    var otot = ox.reduce(function (a, x) { return a + x.amount_cents; }, 0);
    setView('<div class="ph"><a class="btn ghost sm" href="#vehicles">' + IC.back + 'المركبات</a><h1><span class="num">' + esc(v.internal_no) + '</span> ' + esc(v.kind || '') + '<small>' + esc([v.plate, v.make, v.model, v.year].filter(Boolean).join(' · ')) + '</small></h1><div class="bar"><button class="btn" id="ed">' + IC.edit + 'تعديل</button>' + (v.archived ? '<button class="btn" id="rs">استعادة</button>' : '<button class="btn dng" id="ar">' + IC.box + 'أرشفة</button>') + '</div></div>' +
      '<div class="grid g2"><div class="card"><h3>البيانات</h3><dl class="kv"><dt>التصنيف</dt><dd>' + esc(VCAT[v.category] || '—') + '</dd><dt>السائق</dt><dd>' + (v.driver_id ? '<a href="#employees/' + v.driver_id + '">' + esc(v.driver_name) + '</a> ' + callBtns(v.driver_phone) : '—') + '</dd><dt>التأمين</dt><dd>' + esc(v.insurance_no || '—') + '</dd><dt>الاستمارة</dt><dd>' + esc(v.registration_no || '—') + '</dd><dt>ملاحظات</dt><dd>' + esc(v.notes || '—') + '</dd></dl></div>' +
      '<div class="card"><h3>' + IC.shield + 'تواريخ انتهاء المستندات</h3>' + (docs.length ? '<div class="list">' + docs.map(function (d) { return '<div class="li"><div class="grow"><b>' + esc(d.doc) + '</b><div class="muted tiny">' + D(d.date) + '</div></div>' + (d.days <= (+S.settings.expiry_days || 30) ? expBadge(d.days) : '<span class="badge g">بعد <span class="num">' + d.days + '</span> يوم</span>') + '</div>'; }).join('') + '</div>' : '<div class="empty">لم تُسجل تواريخ المستندات</div>') + '</div></div>' +
      '<div class="card"><h3>' + IC.wrench + 'سجل الصيانة المرتبط</h3>' + (mt.length ? mt.slice(0, 10).map(maintCard).join('') : '<div class="empty">لا توجد سجلات</div>') + '</div>' +
      '<div class="card"><h3>' + IC.coins + 'المصروفات التشغيلية المرتبطة<span class="sp"></span><span class="num">' + money(otot) + '</span></h3>' + table(OPX_COLS, ox) + '</div>' +
      '<div class="card"><h3>' + IC.hist + 'سجل التعديلات</h3>' + histHTML(v.history) + '</div>');
    ACT.mopen = function (a) { maintDetail(+a.getAttribute('data-id'), function () { viewVehicle(id); }); };
    $('#ed').onclick = function () { vehForm(v, function () { viewVehicle(id); }); };
    if ($('#ar')) $('#ar').onclick = function () { askReason('أرشفة المركبة', 'سبب الأرشفة').then(function (rs) { if (rs) api('/api/vehicles/' + id + '/archive', { body: { reason: rs } }).then(function () { toast('تمت الأرشفة'); viewVehicle(id); }).catch(function (x) { toast(x.message, true); }); }); };
    if ($('#rs')) $('#rs').onclick = function () { api('/api/vehicles/' + id + '/restore', { body: {} }).then(function () { toast('تمت الاستعادة'); viewVehicle(id); }).catch(function (x) { toast(x.message, true); }); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
}

// ---------- opex ----------
var OPX_COLS = [
  { l: 'التاريخ', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } },
  { l: 'التصنيف', v: function (r) { return '<span class="badge">' + esc(CATS[r.category] || r.category) + '</span>' + (r.voided ? ' <span class="badge r">ملغى</span>' : ''); }, x: function (r) { return CATS[r.category] + (r.voided ? ' (ملغى)' : ''); } },
  { l: 'البيان', cls: 'desc', v: function (r) { return esc(r.description) + (r.voided ? '<div class="tiny" style="color:#f0b3a7">سبب الإلغاء: ' + esc(r.void_reason || '') + '</div>' : ''); }, x: function (r) { return r.description; } },
  { l: 'المبلغ', v: function (r) { return '<b>' + M(r.amount_cents) + '</b>'; }, x: function (r) { return num(r.amount_cents); } },
  { l: 'طريقة الدفع', v: function (r) { return esc(r.payment_method || ''); }, x: function (r) { return r.payment_method; } },
  { l: 'المرجع', v: function (r) { return esc(r.reference || ''); }, x: function (r) { return r.reference; } },
  { l: 'المركبة', v: function (r) { return esc(r.vehicle_no || ''); }, x: function (r) { return r.vehicle_no; } },
  { l: 'مرفقات', v: function (r) { return r.att_count ? '<span class="num">' + r.att_count + '</span>' : ''; }, x: function (r) { return r.att_count || 0; } },
  { l: 'المسجّل', v: function (r) { return esc(r.recorded_by_name || ''); }, x: function (r) { return r.recorded_by_name; } },
];
function catOpts() { return Object.keys(CATS).filter(function (k) { return k !== 'salaries' || S.settings.salaries_enabled === 'on'; }).map(function (k) { return [k, CATS[k]]; }); }
function opexSummary(rows) {
  var live = rows.filter(function (r) { return !r.voided; }); var tot = live.reduce(function (a, r) { return a + r.amount_cents; }, 0);
  function grp(keyf) { var o = {}; live.forEach(function (r) { var k = keyf(r); o[k] = (o[k] || 0) + r.amount_cents; }); return Object.keys(o).sort().map(function (k) { return [k, o[k]]; }); }
  var cat = grp(function (r) { return CATS[r.category] || r.category; }), mon = grp(function (r) { return r.date.slice(0, 7); }), veh = grp(function (r) { return r.vehicle_no || 'بدون مركبة'; });
  function box(t, arr) { return '<div class="card" style="padding:12px 14px"><h3 style="font-size:14px">' + t + '</h3>' + (arr.length ? '<dl class="kv">' + arr.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + M(x[1]) + '</dd>'; }).join('') + '</dl>' : '<div class="muted small">لا توجد سجلات</div>') + '</div>'; }
  return { tot: tot, cat: cat, mon: mon, veh: veh, html: '<div class="bar" style="margin-bottom:10px"><b>الإجمالي (السارية):</b><span class="num" style="font-size:19px;font-weight:700">' + money(tot) + '</span> ر.س</div><div class="grid g3" style="margin-bottom:14px">' + box('حسب التصنيف', cat) + box('حسب الشهر', mon) + box('حسب المركبة', veh) + '</div><div class="muted tiny" style="margin:-6px 0 12px">كل عملية تُحتسب مرة واحدة فقط؛ ربطها بمركبة أو تصنيف لا يكررها.</div>' };
}
ROUTES.opex = function () {
  lookup().then(function () {
    var pg = listPage({ title: 'المصروفات التشغيلية', sub: 'مستقلة عن سجل السلف والمصروفات الشخصي', ent: 'opex', fin: 1, cols: OPX_COLS, addLabel: 'إضافة مصروف', click: 'opx', xname: 'المصروفات-التشغيلية', rowcls: function (r) { return r.voided ? 'void' : ''; },
      filters: [{ k: 'from', l: 'من', t: 'date' }, { k: 'to', l: 'إلى', t: 'date' }, { k: 'category', l: 'التصنيف', opts: Object.keys(CATS).map(function (k) { return [k, CATS[k]]; }) }, { k: 'vehicle_id', l: 'المركبة', opts: S.lk.vehicles.map(function (v) { return [v.id, vehLabel(v)]; }) }],
      extra: function (rows) { return opexSummary(rows).html; },
      onAdd: function (reload) { opexForm(null, reload); },
      print: function (rows, f, pdf) { var s = opexSummary(rows); printDoc('المصروفات التشغيلية', filterSub(f), ptable(OPX_COLS.filter(function (c) { return c.l !== 'مرفقات'; }), rows, '<tfoot><tr><td colspan="3">الإجمالي (السارية)</td><td>' + M(s.tot) + '</td><td colspan="4"></td></tr></tfoot>', function (r) { return r.voided ? 'void' : ''; }) + '<div class="pr-tot">' + s.cat.map(function (x) { return '<div>' + esc(x[0]) + ': <b>' + money(x[1]) + '</b></div>'; }).join('') + '</div>', { pdf: pdf }); },
      xlsx: function (rows) { var s = opexSummary(rows); return [{ name: 'المصروفات', rows: xrows(OPX_COLS, rows) }, { name: 'حسب التصنيف', rows: s.cat.map(function (x) { return { 'التصنيف': x[0], 'الإجمالي': num(x[1]) }; }) }, { name: 'حسب الشهر', rows: s.mon.map(function (x) { return { 'الشهر': x[0], 'الإجمالي': num(x[1]) }; }) }, { name: 'حسب المركبة', rows: s.veh.map(function (x) { return { 'المركبة': x[0], 'الإجمالي': num(x[1]) }; }) }]; } });
    ACT.opx = function (a) { opexDetail(+a.getAttribute('data-id'), pg.reload); };
  });
};
function opexForm(row, done) {
  lookup().then(function () {
    var fields = [{ k: 'date', l: 'التاريخ', t: 'date', req: 1 }, { k: 'category', l: 'التصنيف', t: 'select', req: 1, blank: '— اختر —', opts: catOpts() }, { k: 'description', l: 'البيان', req: 1, full: 1 }, { k: 'amount_cents', l: 'المبلغ (ر.س)', t: 'money', req: 1, ph: '0.00' },
      { k: 'payment_method', l: 'طريقة الدفع', t: 'select', opts: PAY }, { k: 'reference', l: 'المرجع (رقم فاتورة / إيصال)' }, { k: 'vehicle_id', l: 'المركبة (اختياري)', t: 'select', opts: S.lk.vehicles.filter(function (v) { return !v.archived; }).map(function (v) { return [v.id, vehLabel(v)]; }) }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }];
    var m = modal(row ? 'تعديل مصروف تشغيلي' : 'إضافة مصروف تشغيلي', '<form class="frm" id="of">' + formHTML(fields, row ? Object.assign({}, row, { amount_cents: centsToStr(row.amount_cents) }) : { date: today() }) + (row ? '' : attachUI(false)) + '</form><div class="err" id="oer"></div><div class="mf"><button class="btn pri" id="osv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>', { wide: 1 });
    $('#osv', m).onclick = function () { var d = readForm($('#of', m)); var er = $('#oer', m); if (!d.date || !d.category || !d.description || !d.amount_cents) return er.textContent = 'أكمل الحقول المطلوبة'; var b = this; b.disabled = true;
      api('/api/opex' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { return row ? r : uploadAll('opex', r.id, m, null); }).then(function () { m.close(); toast('تم الحفظ'); done && done(); }).catch(function (x) { er.textContent = x.message; b.disabled = false; }); };
  });
}
function opexDetail(id, done) {
  api('/api/opex/' + id).then(function (r) {
    var m = modal('مصروف تشغيلي', (r.voided ? '<div class="note" style="margin-bottom:12px">ملغى — السبب: ' + esc(r.void_reason || '') + '</div>' : '') + '<dl class="kv"><dt>التاريخ</dt><dd>' + D(r.date) + '</dd><dt>التصنيف</dt><dd>' + esc(CATS[r.category]) + '</dd><dt>البيان</dt><dd>' + esc(r.description) + '</dd><dt>المبلغ</dt><dd><b>' + M(r.amount_cents) + '</b> ر.س</dd><dt>طريقة الدفع</dt><dd>' + esc(r.payment_method || '—') + '</dd><dt>المرجع</dt><dd>' + esc(r.reference || '—') + '</dd><dt>المركبة</dt><dd>' + esc(r.vehicle_no || '—') + '</dd><dt>سجّله</dt><dd>' + esc(r.recorded_by_name || '') + '</dd><dt>ملاحظات</dt><dd>' + esc(r.notes || '—') + '</dd></dl><h4 style="margin:16px 0 8px">المرفقات</h4>' + attHTML(r.attachments) + '<h4 style="margin:16px 0 8px">سجل التعديلات</h4>' + histHTML(r.history) +
      '<div class="mf">' + (r.voided ? (S.user.role === 'admin' ? '<button class="btn" id="rsb">استعادة</button>' : '') : '<button class="btn" id="edb">' + IC.edit + 'تعديل</button><button class="btn dng" id="vdb">إلغاء القيد</button>') + '</div>', { wide: 1, nofocus: 1 });
    if ($('#edb', m)) $('#edb', m).onclick = function () { m.close(); opexForm(r, done); };
    if ($('#vdb', m)) $('#vdb', m).onclick = function () { askReason('إلغاء المصروف (لا يُحذف نهائيًا)', 'سبب الإلغاء').then(function (rs) { if (rs) api('/api/opex/' + id + '/archive', { body: { reason: rs } }).then(function () { m.close(); toast('تم الإلغاء'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
    if ($('#rsb', m)) $('#rsb', m).onclick = function () { api('/api/opex/' + id + '/restore', { body: {} }).then(function () { m.close(); done && done(); }).catch(function (x) { toast(x.message, true); }); };
  }).catch(function (x) { toast(x.message, true); });
}

// ---------- contacts ----------
var CON_COLS = [
  { l: 'التاريخ', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } },
  { l: 'الشخص', cls: 'ttl', v: function (r) { return esc(r.person_name) + (r.source === 'driver' ? ' <span class="badge b">من السائق</span>' : '') + (r.archived ? ' <span class="badge r">مؤرشف</span>' : ''); }, x: function (r) { return r.person_name; } },
  { l: 'نوع المعلومة', v: function (r) { return esc(r.info_type || ''); }, x: function (r) { return r.info_type; } },
  { l: 'المركبة', v: function (r) { return esc(r.vehicle_no || ''); }, x: function (r) { return r.vehicle_no; } },
  { l: 'الوصف', v: function (r) { return esc(r.description || ''); }, x: function (r) { return r.description; } },
  { l: 'تواصل', v: function (r) { return r.phone ? callBtns(r.phone) : ''; }, x: function (r) { return r.phone; } },
  { l: 'سجّله', v: function (r) { return esc(r.recorded_by_name || ''); }, x: function (r) { return r.recorded_by_name; } },
];
ROUTES.contacts = function () {
  lookup().then(function () {
    var pg = listPage({ title: 'تسجيل البلاغات والتواصل', sub: 'لتوثيق ما يصل بالاتصال والواتساب — اختياري ولا يغيّر طريقة التواصل', ent: 'contacts', cols: CON_COLS, addLabel: 'تسجيل بلاغ', click: 'con', xname: 'البلاغات',
      filters: [{ k: 'from', l: 'من', t: 'date' }, { k: 'to', l: 'إلى', t: 'date' }, { k: 'info_type', l: 'النوع', opts: INFO }],
      onAdd: function (reload) { conForm(null, reload); },
      print: function (rows, f, pdf) { printDoc('سجل البلاغات والتواصل', filterSub(f), ptable(CON_COLS.map(function (c) { return { l: c.l, v: function (r) { return esc(c.x(r) || ''); } }; }), rows), { pdf: pdf }); } });
    ACT.con = function (a) { api('/api/contacts/' + a.getAttribute('data-id')).then(function (r) { var m = modal('بلاغ — ' + r.person_name, '<dl class="kv"><dt>التاريخ</dt><dd>' + D(r.date) + '</dd><dt>الشخص</dt><dd>' + esc(r.person_name) + (r.source === 'driver' ? ' <span class="badge b">ملاحظة من السائق عبر التطبيق</span>' : '') + '</dd><dt>الجوال</dt><dd>' + (r.phone ? '<span class="num">' + esc(r.phone) + '</span> ' + callBtns(r.phone) : '—') + '</dd><dt>نوع المعلومة</dt><dd>' + esc(r.info_type || '—') + '</dd><dt>المركبة</dt><dd>' + esc(r.vehicle_no || '—') + '</dd><dt>الوصف</dt><dd>' + esc(r.description || '—') + '</dd><dt>ملاحظات</dt><dd>' + esc(r.notes || '—') + '</dd><dt>سجّله</dt><dd>' + esc(r.recorded_by_name || '') + '</dd></dl><h4 style="margin:16px 0 8px">المرفقات</h4>' + attHTML(r.attachments) + '<h4 style="margin:16px 0 8px">سجل التعديلات</h4>' + histHTML(r.history) + '<div class="mf">' + (r.archived ? '' : '<button class="btn" id="ce">' + IC.edit + 'تعديل</button><button class="btn dng" id="ca">أرشفة</button>') + '</div>', { wide: 1, nofocus: 1 });
      if ($('#ce', m)) { $('#ce', m).onclick = function () { m.close(); conForm(r, pg.reload); }; $('#ca', m).onclick = function () { askReason('أرشفة البلاغ', 'سبب الأرشفة').then(function (rs) { if (rs) api('/api/contacts/' + r.id + '/archive', { body: { reason: rs } }).then(function () { m.close(); pg.reload(); }).catch(function (x) { toast(x.message, true); }); }); }; }
    }).catch(function (x) { toast(x.message, true); }); };
  });
};
function conForm(row, done) {
  lookup().then(function () {
    var fields = [{ k: 'date', l: 'تاريخ البلاغ', t: 'date', req: 1 }, { k: 'person_name', l: 'اسم الشخص', req: 1, dl: S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return e.full_name; }) }, { k: 'phone', l: 'الجوال (اختياري)', t: 'phone' }, { k: 'info_type', l: 'نوع المعلومة', dl: INFO },
      { k: 'vehicle_id', l: 'المركبة (إن وُجدت)', t: 'select', opts: S.lk.vehicles.filter(function (v) { return !v.archived; }).map(function (v) { return [v.id, vehLabel(v)]; }) }, { k: 'description', l: 'وصف مختصر', t: 'textarea' }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }];
    var m = modal(row ? 'تعديل بلاغ' : 'تسجيل بلاغ', '<form class="frm" id="cf">' + formHTML(fields, row || { date: today() }) + (row ? '' : attachUI(false)) + '<div class="full muted tiny" style="grid-column:1/-1">الموظف المسجّل: ' + esc(row ? row.recorded_by_name : S.user.name) + '</div></form><div class="err" id="cer"></div><div class="mf"><button class="btn pri" id="csv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>', { wide: 1 });
    $('#cf', m).addEventListener('change', function (ev) { if (ev.target.name === 'person_name') { var e = S.lk.employees.find(function (x) { return x.full_name === ev.target.value; }); if (e && e.phone && !$('[name=phone]', m).value) $('[name=phone]', m).value = e.phone; } });
    $('#csv', m).onclick = function () { var d = readForm($('#cf', m)); if (!d.date || !d.person_name) return $('#cer', m).textContent = 'التاريخ واسم الشخص مطلوبان'; var e = S.lk.employees.find(function (x) { return x.full_name === d.person_name; }); d.employee_id = e ? e.id : ''; var b = this; b.disabled = true;
      api('/api/contacts' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function (r) { return row ? r : uploadAll('contacts', r.id, m, null); }).then(function () { m.close(); toast('تم الحفظ'); done && done(); }).catch(function (x) { $('#cer', m).textContent = x.message; b.disabled = false; }); };
  });
}

// ---------- reports ----------
ROUTES.reports = function (parts, q) {
  if (parts[1] === 'items') return reportItems(q);
  if (parts[1] === 'docs') return reportDocs();
  lookup(true).then(function () {
    function rc(t, d, inner) { return '<div class="card"><h3>' + t + '</h3><p class="muted small" style="margin-top:-6px">' + d + '</p>' + inner + '</div>'; }
    setView('<div class="ph"><h1>التقارير والطباعة<small>كل تقرير يُطبع A4 عربي وبترويسة الشركة، ويُصدَّر Excel وPDF</small></h1></div><div class="grid g2">' +
      rc('سجل السلف والمصروفات لموظف', 'السجل الشهري كما في الورق مع الملخص المالي.', '<div class="bar"><select class="inp" id="re" style="flex:1">' + S.lk.employees.map(function (e) { return '<option value="' + e.id + '">' + esc(e.full_name) + '</option>'; }).join('') + '</select><button class="btn pri" id="reb">فتح</button></div>') +
      rc('إجمالي السلف والمصروفات حسب الفترة', 'إجماليات كل نوع لكل موظف خلال فترة.', '<a class="btn pri" href="#ledger">فتح التقرير</a>') +
      rc('سجل الصيانة لكل شخص', 'كل سجلات شخص بالبنود والكميات.', '<div class="bar"><input class="inp" id="rp" list="dl-rp" style="flex:1" placeholder="اسم الشخص"><datalist id="dl-rp">' + S.lk.employees.map(function (e) { return '<option value="' + esc(e.full_name) + '">'; }).join('') + '</datalist><button class="btn pri" id="rpb">فتح</button></div>') +
      rc('أعمال الصيانة وقطع الغيار والكميات', 'تجميع البنود حسب الاسم خلال فترة.', '<a class="btn pri" href="#reports/items">فتح التقرير</a>') +
      rc('سجل المركبات والمقطورات', 'كل المركبات مع السائق والمستندات.', '<a class="btn pri" href="#vehicles">فتح التقرير</a>') +
      rc('المصروفات التشغيلية', 'حسب الشهر والفترة والتصنيف والمركبة.', '<a class="btn pri" href="#opex">فتح التقرير</a>') +
      rc('المستندات القريبة من الانتهاء', 'التأمين والاستمارة والفحص وغيرها.', '<a class="btn pri" href="#reports/docs">فتح التقرير</a>') + '</div>');
    $('#reb').onclick = function () { if ($('#re').value) go('#ledger/' + $('#re').value); else toast('لا يوجد موظفون', true); };
    $('#rpb').onclick = function () { var v = $('#rp').value.trim(); if (v) go('#maintenance?person=' + encodeURIComponent(v)); };
  });
};
function reportItems(q) {
  if (q.from || q.to) setGf({ from: q.from || '', to: q.to || '' });
  var f = gfParams({ emp: 'employee_id', dates: 1 });
  loading(); GF_RELOAD = function () { reportItems({}); };
  api('/api/maintenance' + qs(f)).then(function (rows) {
    var agg = {}; rows.forEach(function (m) { m.items.forEach(function (i) { var k = i.item.trim(); var a = agg[k] = agg[k] || { item: k, times: 0, qty: 0, nonnum: 0, people: {} }; a.times++; a.people[m.person_name] = 1; var n = parseFloat(String(i.qty || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })); if (i.qty && !isNaN(n) && /^\s*[\d٠-٩.]+\s*$/.test(i.qty)) a.qty += n; else a.nonnum++; }); });
    var list = Object.keys(agg).map(function (k) { return agg[k]; }).sort(function (a, b) { return b.times - a.times; });
    var cols = [{ l: 'العمل / القطعة', cls: 'ttl', v: function (r) { return esc(r.item); }, x: function (r) { return r.item; } }, { l: 'عدد المرات', v: function (r) { return '<span class="num">' + r.times + '</span>'; }, x: function (r) { return r.times; } }, { l: 'مجموع الكميات الرقمية', v: function (r) { return r.qty ? '<span class="num">' + +r.qty.toFixed(2) + '</span>' : '—'; }, x: function (r) { return r.qty || null; } }, { l: 'مرات بدون كمية رقمية', v: function (r) { return r.nonnum ? '<span class="num">' + r.nonnum + '</span>' : ''; }, x: function (r) { return r.nonnum; } }, { l: 'الأشخاص', v: function (r) { return esc(Object.keys(r.people).join('، ')); }, x: function (r) { return Object.keys(r.people).join('، '); } }];
    setView('<div class="ph"><a class="btn ghost sm" href="#reports">' + IC.back + 'التقارير</a><h1>أعمال الصيانة وقطع الغيار والكميات</h1><div class="bar"><button class="btn" id="pr">' + IC.print + 'طباعة</button><button class="btn" id="pd">' + IC.pdf + 'PDF</button><button class="btn" id="xl">' + IC.xls + 'Excel</button></div></div>' + gfBar({ emp: 'employee_id', dates: 1 }) + '<div class="card">' + table(cols, list) + '<p class="muted tiny">الكميات تُجمع فقط عندما تكون رقمًا؛ لا يُفترض أي رقم للكميات المكتوبة نصًا أو الفارغة.</p></div>');
    function pr(pdf) { printDoc('أعمال الصيانة وقطع الغيار والكميات', filterSub(f), ptable(cols.map(function (c) { return { l: c.l, v: function (r) { var v = c.x(r); return esc(v === null ? '—' : v); } }; }), list) + '<h4 style="margin:14px 0 6px">التفاصيل</h4>' + ptable([{ l: 'التاريخ', v: function (r) { return D(r['التاريخ']); } }, { l: 'الشخص', v: function (r) { return esc(r['اسم الشخص']); } }, { l: 'المركبة', v: function (r) { return esc(r['المركبة']); } }, { l: 'العمل / القطعة', v: function (r) { return esc(r['العمل / القطعة']); } }, { l: 'الكمية', v: function (r) { return esc(r['الكمية'] || '—'); } }], maintX(rows)), { pdf: pdf }); }
    $('#pr').onclick = function () { pr(); }; $('#pd').onclick = function () { pr(true); };
    $('#xl').onclick = function () { exportXLSX('أعمال-الصيانة-' + today(), [{ name: 'التجميع', rows: xrows(cols, list) }, { name: 'التفاصيل', rows: maintX(rows) }]); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
}
function reportDocs() {
  loading();
  Promise.all([api('/api/vehicles'), api('/api/employees')]).then(function (rr) {
    var vs = rr[0]; var rows = []; vs.forEach(function (v) { docRows(v).forEach(function (r) { rows.push(r); }); }); rr[1].forEach(function (e) { empDocRows(e).forEach(function (r) { rows.push(r); }); }); if (S.gf.emp) rows = rows.filter(function (r) { return r.v.driver_id == S.gf.emp || r.v.id_emp == S.gf.emp; }); rows.sort(function (a, b) { return a.days - b.days; });
    var lim = +S.settings.expiry_days || 30;
    var cols = [{ l: 'المركبة / الموظف', cls: 'ttl', v: function (r) { return esc(r.v.id_emp ? r.v.full_name : vehLabel(r.v)); }, x: function (r) { return r.v.id_emp ? r.v.full_name : vehLabel(r.v); } }, { l: 'المستند', v: function (r) { return esc(r.doc); }, x: function (r) { return r.doc; } }, { l: 'تاريخ الانتهاء', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } }, { l: 'المتبقي', v: function (r) { return r.days <= lim ? expBadge(r.days) : '<span class="num">' + r.days + '</span> يوم'; }, x: function (r) { return r.days; } }, { l: 'السائق', v: function (r) { return esc(r.v.driver_name || ''); }, x: function (r) { return r.v.driver_name; } }];
    var near = rows.filter(function (r) { return r.days <= lim; });
    setView('<div class="ph"><a class="btn ghost sm" href="#reports">' + IC.back + 'التقارير</a><h1>المستندات وتواريخ الانتهاء<small>المركبات ووثائق الموظفين · القريبة من الانتهاء: خلال <span class="num">' + lim + '</span> يومًا (يُعدّل من الإعدادات)</small></h1><div class="bar"><button class="btn" id="pr">' + IC.print + 'طباعة</button><button class="btn" id="pd">' + IC.pdf + 'PDF</button><button class="btn" id="xl">' + IC.xls + 'Excel</button></div></div>' + gfBar({ emp: 1 }) + '<div class="card"><h3>القريبة من الانتهاء أو المنتهية</h3>' + table(cols, near, { empty: 'لا توجد مستندات قريبة من الانتهاء' }) + '</div><div class="card"><h3>كل المستندات المسجلة</h3>' + table(cols, rows, { empty: 'لم تُسجل تواريخ مستندات بعد' }) + '</div>');
    function pr(pdf) { printDoc('المستندات القريبة من الانتهاء', 'خلال ' + lim + ' يومًا من <span class="num">' + today() + '</span>', ptable(cols.map(function (c) { return { l: c.l, v: function (r) { return esc(c.x(r)); } }; }), near), { pdf: pdf }); }
    $('#pr').onclick = function () { pr(); }; $('#pd').onclick = function () { pr(true); };
    $('#xl').onclick = function () { exportXLSX('المستندات-' + today(), [{ name: 'القريبة من الانتهاء', rows: xrows(cols, near) }, { name: 'كل المستندات', rows: xrows(cols, rows) }]); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
}

// ---------- users ----------
ROUTES.users = function () {
  loading();
  Promise.all([api('/api/users'), lookup(true)]).then(function (r) {
    var us = r[0];
    var cols = [{ l: 'الاسم', cls: 'ttl', v: function (u) { return esc(u.name) + (u.active ? '' : ' <span class="badge r">موقوف</span>'); } }, { l: 'اسم المستخدم', v: function (u) { return '<span class="ltr">' + esc(u.username) + '</span>'; } }, { l: 'الدور', v: function (u) { return '<span class="badge b">' + esc(ROLES[u.role]) + '</span>'; } }, { l: 'الموظف المرتبط', v: function (u) { return esc(u.employee_name || ''); } }, { l: 'آخر دخول', v: function (u) { return DT(u.last_login) || '<span class="muted">—</span>'; } }];
    setView('<div class="ph"><h1>المستخدمون والصلاحيات<small>الصلاحيات تُطبّق في الخادم، وليس في الواجهة فقط</small></h1><div class="bar"><button class="btn pri" id="nu">' + IC.plus + 'مستخدم جديد</button></div></div><div class="card">' + table(cols, us, { click: 'usr' }) + '</div>' +
      '<div class="card"><h3>الأدوار</h3><dl class="kv"><dt>الإدارة</dt><dd>كل الأقسام، المستخدمون، سجل التعديلات، الإعدادات والنسخ الاحتياطي.</dd><dt>محاسب</dt><dd>الموظفون، المركبات، السلف والمصروفات، المصروفات التشغيلية، البلاغات، الصيانة، التقارير والتصدير.</dd><dt>مسؤول صيانة</dt><dd>إضافة سجلات الصيانة والبحث فيها وطباعتها، وتعديل ما أدخله فقط.</dd><dt>سائق</dt><dd>بياناته ومركبته وسجله الشخصي (حسب الإعدادات) وتنبيهاته وملاحظة اختيارية — لا يرى سجلات غيره.</dd></dl></div>');
    $('#nu').onclick = function () { userForm(null); };
    ACT.usr = function (a) { userForm(us.find(function (u) { return u.id == a.getAttribute('data-id'); })); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};
function userForm(u) {
  var emps = S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return [e.id, e.full_name + (e.emp_no ? ' (' + e.emp_no + ')' : '')]; });
  var fields = [{ k: 'name', l: 'الاسم', req: 1 }, { k: 'username', l: 'اسم المستخدم', req: 1, ac: 'off' }, { k: 'role', l: 'الدور', t: 'select', req: 1, opts: Object.keys(ROLES).map(function (k) { return [k, ROLES[k]]; }) },
    { k: 'employee_id', l: 'سجل الموظف المرتبط', t: 'select', opts: emps, help: 'إلزامي لحساب السائق' }, { k: 'password', l: u ? 'كلمة مرور جديدة (اتركها فارغة دون تغيير)' : 'كلمة المرور', t: 'password', req: !u, ac: 'new-password', help: '٨ أحرف على الأقل' }];
  var m = modal(u ? 'تعديل مستخدم' : 'مستخدم جديد', '<form class="frm" id="uf">' + formHTML(fields, u || { role: 'accountant' }) + (u ? '<label class="chk full"><input type="checkbox" name="active"' + (u.active ? ' checked' : '') + '> الحساب نشط</label>' : '') + '</form><div class="err" id="uer"></div><div class="mf"><button class="btn pri" id="usv">حفظ</button><button class="btn ghost" data-close>إلغاء</button></div>');
  if (u) $('[name=username]', m).readOnly = true;
  $('#usv', m).onclick = function () {
    var d = readForm($('#uf', m)); var er = $('#uer', m);
    if (d.role === 'driver' && !d.employee_id) return er.textContent = 'اربط حساب السائق بسجل موظف';
    if (!u && (d.password || '').length < 8) return er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف';
    if (u && d.password && d.password.length < 8) return er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف';
    var body = u ? { name: d.name, role: d.role, employee_id: d.employee_id || null, active: d.active } : d; if (u && d.password) body.password = d.password;
    var b = this; b.disabled = true;
    api('/api/users' + (u ? '/' + u.id : ''), { method: u ? 'PUT' : 'POST', body: body }).then(function () { m.close(); toast('تم الحفظ'); ROUTES.users(); }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
  };
}

// ---------- audit ----------
ROUTES.audit = function (parts, q) {
  loading();
  Promise.all([api('/api/audit' + qs(q)), api('/api/users')]).then(function (r) {
    var rows = r[0], us = r[1];
    setView('<div class="ph"><h1>سجل التعديلات<small>من أضاف أو عدّل أو أرشف، ومتى، وما الذي تغيّر</small></h1><div class="bar"><button class="btn" id="xl">' + IC.xls + 'Excel</button></div></div><div class="card"><form class="tools" id="af"><input class="inp q" type="search" name="q" placeholder="بحث…" value="' + esc(q.q || '') + '"><select class="inp" name="entity"><option value="">القسم: الكل</option>' + Object.keys(ENT_AR).map(function (k) { return '<option value="' + k + '"' + (q.entity === k ? ' selected' : '') + '>' + ENT_AR[k] + '</option>'; }).join('') + '<option value="ledger_month"' + (q.entity === 'ledger_month' ? ' selected' : '') + '>فواتير الشهر</option></select><select class="inp" name="action"><option value="">الإجراء: الكل</option>' + Object.keys(ACT_AR).map(function (k) { return '<option value="' + k + '"' + (q.action === k ? ' selected' : '') + '>' + ACT_AR[k] + '</option>'; }).join('') + '</select><select class="inp" name="user_id"><option value="">المستخدم: الكل</option>' + us.map(function (u) { return '<option value="' + u.id + '"' + (q.user_id == u.id ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('') + '</select><label class="f tiny">من<input class="inp" type="date" name="from" value="' + esc(q.from || '') + '"></label><label class="f tiny">إلى<input class="inp" type="date" name="to" value="' + esc(q.to || '') + '"></label><button class="btn">تطبيق</button></form>' +
      (rows.length ? '<div class="hist">' + rows.map(function (x) { return '<div class="h"><div class="bar"><span class="badge' + (x.action === 'void' || x.action === 'archive' ? ' r' : ' b') + '">' + esc(ACT_AR[x.action] || x.action) + '</span><span class="badge">' + esc(ENT_AR[x.entity] || (x.entity === 'ledger_month' ? 'فواتير الشهر' : x.entity || '—')) + '</span><b>' + esc(x.user_name || '') + '</b><span class="muted">' + DT(x.at) + '</span></div>' + diffHTML(x) + '</div>'; }).join('') + '</div>' : '<div class="empty">لا توجد سجلات</div>') + '</div>');
    $('#af').onsubmit = function (e) { e.preventDefault(); go('#audit' + qs(readForm(e.target))); };
    $('#xl').onclick = function () { exportXLSX('سجل-التعديلات-' + today(), [{ name: 'سجل التعديلات', rows: rows.map(function (x) { return { 'الوقت': x.at, 'المستخدم': x.user_name, 'اسم الدخول': x.username, 'الإجراء': ACT_AR[x.action] || x.action, 'القسم': ENT_AR[x.entity] || x.entity, 'رقم السجل': x.entity_id, 'الوصف': x.summary, 'قبل': x.before_json, 'بعد': x.after_json }; }) }]); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};

// ---------- settings ----------
ROUTES.settings = function () {
  var st = S.settings; var admin = can(['admin']);
  function tg(k, label, help) { return '<label class="chk" style="align-items:flex-start;margin-bottom:12px"><input type="checkbox" data-set="' + k + '"' + (st[k] === 'on' ? ' checked' : '') + '><span>' + label + (help ? '<div class="muted tiny">' + help + '</div>' : '') + '</span></label>'; }
  setView('<div class="ph"><h1>الإعدادات</h1></div>' +
    themeCard() + (admin ? '<div class="card"><h3>قاعدة الملخص المالي الشهري (الصافي) <span class="badge g">معتمدة ✓</span></h3><div class="note gray" style="margin-bottom:12px"><b>القاعدة:</b> ' + esc(ruleText(st)) + '<div class="tiny muted" style="margin-top:4px">الإيراد = مجموع (عدد الفواتير × السعر) المدخلة لكل موظف لكل شهر. إجمالي الديزل = مصروفات الموظف المصنفة «ديزل». المصاريف الأخرى = بقية المصروفات. الصافي السالب يظهر «عليه» والموجب «له».</div></div>' +
      '<div class="frm" style="margin-bottom:12px"><label class="f">قسمة حصة السائق على<input class="inp" id="sd" dir="ltr" inputmode="decimal" value="' + esc(st.share_divisor) + '"></label><label class="f">قسمة الديزل على<input class="inp" id="dd" dir="ltr" inputmode="decimal" value="' + esc(st.diesel_divisor) + '"></label></div>' +
      tg('net_include_refund', 'إضافة الاسترداد إلى الصافي', 'افتراضيًا يظهر منفصلًا ولا يدخل في الصافي') + tg('net_include_settlement', 'إضافة التسويات إلى الصافي حسب أثر كل تسوية', 'افتراضيًا تظهر منفصلة') +
      '<button class="btn pri" id="sv1">حفظ القاعدة</button></div>' +
      '<div class="card"><h3>إعدادات عامة</h3>' + tg('driver_sees_ledger', 'السائق يرى سجله من السلف والمصروفات') + tg('driver_sees_net', '<b>إظهار الصافي للسائق</b>', 'افتراضيًا مطفأ. عند التفعيل يرى السائق رقم الصافي النهائي فقط، بدون القاعدة أو تفاصيل الحسبة') + tg('salaries_enabled', 'تفعيل تصنيف «الرواتب والمستحقات» في المصروفات التشغيلية') +
      '<label class="f" style="max-width:260px">التنبيه قبل انتهاء المستندات بـ (يوم)<input class="inp" id="ed" dir="ltr" inputmode="numeric" value="' + esc(st.expiry_days) + '"></label><button class="btn pri" id="sv2" style="margin-top:12px">حفظ</button></div>' +
      '<div class="card"><h3>' + IC.shield + 'النسخ الاحتياطي</h3><p class="muted small" style="margin-top:-4px">تنزيل نسخة كاملة من قاعدة البيانات. احفظها في مكان آمن بشكل دوري. (كلمات المرور لا تُصدَّر، والمرفقات تبقى محفوظة في التخزين وتُذكر بياناتها.)</p><div class="bar"><button class="btn pri" id="bj">' + IC.ledger + 'نسخة احتياطية JSON</button><button class="btn" id="bx">' + IC.xls + 'تصدير كل الجداول Excel</button></div>' + restoreUI() + '</div>' : '') +
    '<div class="card"><h3>تغيير كلمة المرور</h3><form class="frm" id="pw">' + fieldHTML({ k: 'old_password', l: 'كلمة المرور الحالية', t: 'password', ac: 'current-password', req: 1 }) + fieldHTML({ k: 'new_password', l: 'كلمة المرور الجديدة', t: 'password', ac: 'new-password', req: 1, help: '٨ أحرف على الأقل' }) + '</form><div class="err" id="pwe"></div><button class="btn pri" id="pwb">تغيير</button></div>' +
    '<div class="card"><h3>حول التطبيق</h3><dl class="kv"><dt>الإصدار</dt><dd><span class="num">' + APP_VERSION + '</span> · <a href="#whatsnew">ما الجديد</a></dd><dt>الشركة</dt><dd>بوابة الآليات المتحدة المحدودة — Machinery Gate United Co. Ltd.</dd><dt>التثبيت</dt><dd>' + installBtnHTML() + '</dd></dl><p style="margin:12px 0 0;color:var(--bronze)">صُنع بواسطة عمار الشمري</p></div>');
  function save(o) { return api('/api/settings', { method: 'PUT', body: o }).then(function (s) { S.settings = s; toast('تم الحفظ'); ROUTES.settings(); }).catch(function (x) { toast(x.message, true); }); }
  function vals(keys) { var o = {}; keys.forEach(function (k) { o[k] = $('[data-set=' + k + ']').checked ? 'on' : 'off'; }); return o; }
  if (admin) {
    $('#sv1').onclick = function () { var o = vals(['net_include_refund', 'net_include_settlement']); o.share_divisor = $('#sd').value.trim(); o.diesel_divisor = $('#dd').value.trim(); save(o); };
    $('#sv2').onclick = function () { var o = vals(['driver_sees_ledger', 'driver_sees_net', 'salaries_enabled']); o.expiry_days = $('#ed').value.trim(); save(o); };
    $('#bj').onclick = function () { api('/api/backup').then(function (d) { var b = new Blob([JSON.stringify(d, null, 1)], { type: 'application/json' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mgu-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('تم تنزيل النسخة الاحتياطية'); }).catch(function (x) { toast(x.message, true); }); };
    bindRestore();
    $('#bx').onclick = function () { api('/api/backup').then(function (d) { var names = { users: 'المستخدمون', employees: 'الموظفون', vehicles: 'المركبات', ledger: 'السلف والمصروفات', ledger_month: 'فواتير الأشهر', opex: 'المصروفات التشغيلية', maintenance: 'الصيانة', maintenance_items: 'بنود الصيانة', contacts: 'البلاغات', attachments: 'المرفقات', audit: 'سجل التعديلات', settings: 'الإعدادات' }; exportXLSX('mgu-كل-الجداول-' + today(), Object.keys(d.tables).map(function (k) { return { name: names[k] || k, rows: d.tables[k] }; })); }).catch(function (x) { toast(x.message, true); }); };
  }
  bindThemeCard(); bindInstall();
  $('#pwb').onclick = function () { var d = readForm($('#pw')); if ((d.new_password || '').length < 8) return $('#pwe').textContent = 'كلمة المرور الجديدة يجب ألا تقل عن ٨ أحرف'; api('/api/me/password', { body: d }).then(function () { toast('تم تغيير كلمة المرور'); $('#pw').reset(); $('#pwe').textContent = ''; }).catch(function (x) { $('#pwe').textContent = x.message; }); };
};

// ---------- driver ----------
ROUTES.me = function () {
  loading();
  api('/api/me').then(function (d) {
    var e = d.employee;
    if (!e) return setView('<div class="card"><div class="empty">حسابك غير مرتبط بسجل موظف. تواصل مع الإدارة.</div></div>');
    var vs = d.vehicles || []; var lim = +d.settings.expiry_days || 30; var alerts = [];
    vs.forEach(function (v) { docRows(v).forEach(function (r) { if (r.days <= lim) alerts.push(r); }); });
    var led = d.ledger; var t = led ? ledgerTotals(led) : null;
    var month = today().slice(0, 7); var lmRow = (d.ledger_month || []).find(function (x) { return x.month === month; }); var lines = lmRow ? JSON.parse(lmRow.lines || '[]') : [];
    var monthLed = led ? led.filter(function (x) { return x.date.slice(0, 7) === month; }) : [];
    var html = '<div class="ph"><h1>أهلًا ' + esc(e.full_name) + '<small>' + esc(e.job_title || '') + '</small></h1></div><div class="grid g2">' +
      '<div class="card"><h3>بياناتي</h3><dl class="kv"><dt>الرقم الوظيفي</dt><dd class="num">' + esc(e.emp_no || '—') + '</dd><dt>الجوال</dt><dd class="num">' + esc(e.phone || '—') + '</dd><dt>الحالة</dt><dd>' + esc(e.status || '—') + '</dd><dt>تاريخ التعيين</dt><dd>' + (D(e.hire_date) || '—') + '</dd></dl></div>' +
      '<div class="card"><h3>' + IC.truck + 'مركبتي</h3>' + (vs.length ? vs.map(function (v) { return '<dl class="kv" style="margin-bottom:10px"><dt>المركبة</dt><dd>' + esc(vehLabel(v)) + '</dd><dt>المصنع / الموديل</dt><dd>' + esc([v.make, v.model, v.year].filter(Boolean).join(' ') || '—') + '</dd>' + docRows(v).map(function (r) { return '<dt>' + esc(r.doc) + '</dt><dd>' + D(r.date) + ' ' + (r.days <= lim ? expBadge(r.days) : '') + '</dd>'; }).join('') + '</dl>'; }).join('') : '<div class="empty">لا توجد مركبة مرتبطة</div>') + '</div></div>' +
      '<div class="card"><h3>' + IC.shield + 'التنبيهات والمستندات</h3>' + (alerts.length ? '<div class="list">' + alerts.map(function (r) { return '<div class="li"><div class="grow"><b>' + esc(r.doc) + '</b><div class="muted tiny">' + esc(vehLabel(r.v)) + ' · ' + D(r.date) + '</div></div>' + expBadge(r.days) + '</div>'; }).join('') + '</div>' : '<div class="empty">لا توجد تنبيهات</div>') + '</div>' +
      (led ? '<div class="card"><h3>' + IC.ledger + 'سجلي من السلف والمصروفات</h3>' + totalsHTML(t) + '<div style="margin-top:12px">' + table([{ l: 'التاريخ', v: function (x) { return D(x.date); } }, { l: 'النوع', v: function (x) { return '<span class="t-' + x.type + '">' + LT[x.type] + '</span>' + (x.voided ? ' <span class="badge r">ملغى</span>' : ''); } }, { l: 'البيان', cls: 'desc', v: function (x) { return esc(x.description) + (x.category === 'fuel' ? ' <span class="badge">ديزل</span>' : ''); } }, { l: 'المبلغ', v: function (x) { return '<b>' + M(x.amount_cents) + '</b>'; } }, { l: 'سجّله', v: function (x) { return esc(x.recorded_by_name || ''); } }], led.slice().reverse(), { rowcls: function (x) { return x.voided ? 'void' : ''; } }) + '</div></div>' + summaryHTML(ledgerTotals(monthLed), lines, d.settings).replace('الملخص المالي الشهري', 'الملخص المالي لهذا الشهر') : '') +
      '<div class="card"><h3>' + IC.wrench + 'سجل الصيانة الخاص بي</h3>' + ((d.maintenance || []).length ? d.maintenance.map(maintCard).join('').replace(/data-act="mopen"/g, '') : '<div class="empty">لا توجد سجلات</div>') + '</div>' +
      '<div class="card"><h3>' + IC.msg + 'إرسال ملاحظة للإدارة (اختياري)</h3><textarea class="inp" id="nt" maxlength="2000" placeholder="اكتب ملاحظتك…"></textarea><button class="btn pri" id="ns" style="margin-top:10px">إرسال</button>' + ((d.notes || []).length ? '<h4 style="margin:16px 0 8px">ملاحظاتي السابقة</h4><div class="list">' + d.notes.map(function (n) { return '<div class="li"><div class="grow">' + esc(n.description) + '</div>' + D(n.date) + '</div>'; }).join('') + '</div>' : '') + '</div>';
    setView(html);
    $('#ns').onclick = function () { var v = $('#nt').value.trim(); if (!v) return toast('اكتب الملاحظة', true); var b = this; b.disabled = true; api('/api/me/note', { body: { body: v } }).then(function () { toast('تم إرسال الملاحظة'); ROUTES.me(); }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};

// ---------- what's new / updates ----------
function clHTML(list) { return '<div class="cl">' + list.map(function (c) { return '<h4>الإصدار <span class="num">' + c[0] + '</span> — ' + esc(c[1]) + '</h4><ul>' + c[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }).join('') + '</div>'; }
ROUTES.whatsnew = function () { setView('<div class="ph"><h1>ما الجديد</h1></div><div class="card">' + clHTML(CL) + '</div>'); };
function whatsNewCheck() {
  try { var seen = localStorage.getItem('mgu.lastSeen'); if (!seen) { localStorage.setItem('mgu.lastSeen', APP_VERSION); return; } if (seen !== APP_VERSION) { localStorage.setItem('mgu.lastSeen', APP_VERSION); modal('🎉 ما الجديد في الإصدار ' + APP_VERSION, clHTML([CL[0]]) + '<div class="mf"><button class="btn pri" data-close>تم</button><a class="btn ghost" href="#whatsnew" data-close>كل التحديثات</a></div>'); } } catch (e) {}
}
function swSetup() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').then(function (reg) {
    function show(w) { if (!w || $('.upd')) return; var d = document.createElement('div'); d.className = 'upd'; d.innerHTML = '<span>🎉 تحديث جديد متوفر</span><button class="btn pri sm">حدّث الآن</button><button class="ibtn" aria-label="لاحقًا">' + IC.x + '</button>'; document.body.appendChild(d); d.querySelector('.btn').onclick = function () { w.postMessage('skip'); }; d.querySelector('.ibtn').onclick = function () { d.remove(); }; }
    if (reg.waiting && navigator.serviceWorker.controller) show(reg.waiting);
    reg.addEventListener('updatefound', function () { var w = reg.installing; w && w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) show(w); }); });
    setInterval(function () { reg.update().catch(function () {}); }, 30 * 60e3);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
  }).catch(function () {});
  // v1.1: reload only when an UPDATE takes over (not on the very first install, which used to reload the login page mid-typing)
  var hadCtl = !!navigator.serviceWorker.controller; var reloading = false; navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloading || !hadCtl) return; reloading = true; location.reload(); });
}

// ---------- boot ----------
function boot(fromLogin) {
  return api('/api/state').then(function (s) {
    S.setup = s.setup_needed; S.user = s.user; S.settings = s.settings || {}; S.lk = null;
    if (S.user) { var h = location.hash.slice(1).split(/[\/?]/)[0]; if (fromLogin || !h || h === 'login' || h === 'setup') location.hash = homeFor(); }
    else location.hash = S.setup ? '#setup' : '#login';
    if (S.user && !S.user.must_change) onUserReady();
    render(); whatsNewCheck();
  }).catch(function (e) { $('#app').innerHTML = '<div class="auth"><div class="card"><div class="logo">' + LOGO + '</div><p style="text-align:center">تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم أعد المحاولة.</p><button class="btn pri" style="width:100%" id="rl">إعادة المحاولة</button></div></div>'; var b = $('#rl'); if (b) b.onclick = function () { location.reload(); }; });
}

// =====================================================================
// v1.1 — themes, sidebar/drawer shell, global driver filter, quick add,
// autocomplete, notifications, global search, charts, restore, «تذكرني»
// =====================================================================
var THEMES = [['charcoal', 'فحمي برونزي', '#141517', '#b08d57'], ['ivory', 'فاتح عاجي', '#f4f0e7', '#8a6a3a'], ['mgu', 'أصفر MGU', '#141517', '#FED500'], ['navy', 'أزرق ليلي', '#0f1726', '#c9a86a'],
  ['olive', 'أخضر زيتي', '#151a12', '#b5a46a'], ['steel', 'رمادي فولاذي', '#1d2125', '#a8b3bd'], ['burgundy', 'عنابي', '#1c1012', '#c79a6b'], ['oled', 'أسود كامل', '#000000', '#b08d57']];
function themeOk(t) { return THEMES.some(function (x) { return x[0] === t; }); }
function applyTheme(t) {
  if (!themeOk(t)) t = 'charcoal';
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem('mgu-theme', t); } catch (e) {}
  var th = THEMES.find(function (x) { return x[0] === t; }); var mc = document.querySelector('meta[name=theme-color]'); if (mc && th) mc.setAttribute('content', th[2]);
  $$('[data-act=theme]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
}
function curTheme() { return document.documentElement.getAttribute('data-theme') || 'charcoal'; }
(function () { var t = 'charcoal'; try { t = localStorage.getItem('mgu-theme') || 'charcoal'; } catch (e) {} applyTheme(t); })();
function setTheme(t) { applyTheme(t); if (S.user) api('/api/me/prefs', { method: 'PUT', body: { theme: t } }).then(function () { if (S.user.prefs) S.user.prefs.theme = t; }).catch(function () {}); }
ACT.theme = function (a) { setTheme(a.getAttribute('data-t')); };
function themeDots() { return '<div class="tdots" role="group" aria-label="الثيم">' + THEMES.map(function (t) { return '<button type="button" class="tdot' + (curTheme() === t[0] ? ' on' : '') + '" data-act="theme" data-t="' + t[0] + '" title="' + t[1] + '" aria-label="ثيم ' + t[1] + '" style="--a:' + t[2] + ';--b:' + t[3] + '"></button>'; }).join('') + '</div>'; }
function themeCard() { return '<div class="card"><h3>' + IC.star + 'الثيم والمظهر</h3><div class="tgrid">' + THEMES.map(function (t) { return '<button type="button" class="tcard' + (curTheme() === t[0] ? ' on' : '') + '" data-act="theme" data-t="' + t[0] + '"><span class="tsw" style="--a:' + t[2] + ';--b:' + t[3] + '"></span><span>' + t[1] + '</span></button>'; }).join('') + '</div><p class="muted tiny" style="margin:10px 0 0">يُحفظ لحسابك على كل أجهزتك. الطباعة تبقى دائمًا بالشكل الورقي الأبيض.</p></div>'; }
function bindThemeCard() {}

// ---------- global employee/driver + date filter (persists while moving between pages) ----------
var GF_MAP = { ledger: { emp: 'employee_id', dates: 1 }, maintenance: { emp: 'employee_id', dates: 1 }, opex: { emp: 'employee_id', dates: 1 }, contacts: { emp: 'employee_id', dates: 1 }, vehicles: { emp: 'driver_id' }, employees: { emp: 'employee_id' } };
var GF_RELOAD = null;
S.gf = (function () { try { return Object.assign({ emp: '', empName: '', from: '', to: '' }, JSON.parse(localStorage.getItem('mgu-gf') || '{}')); } catch (e) { return { emp: '', empName: '', from: '', to: '' }; } })();
function setGf(o) { Object.assign(S.gf, o); if ('emp' in o) S.gf.empName = o.emp ? (empName(o.emp) || o.empName || S.gf.empName) : ''; try { localStorage.setItem('mgu-gf', JSON.stringify(S.gf)); } catch (e) {} }
function gfParams(k) { var o = {}; if (!k) return o; if (k.emp && S.gf.emp) o[k.emp] = S.gf.emp; if (k.dates) { if (S.gf.from) o.from = S.gf.from; if (S.gf.to) o.to = S.gf.to; } return o; }
function empOptions() { return (S.lk ? S.lk.employees : []).filter(function (e) { return !e.archived; }).map(function (e) { return '<option value="' + esc(e.full_name) + '">' + esc([e.emp_no, e.job_title].filter(Boolean).join(' · ')) + '</option>'; }).join(''); }
function gfBar(k) {
  if (!S.lk) lookup().then(function () { var dl = $('#dl-gfemp'); if (dl) dl.innerHTML = empOptions(); var i = $('#gfe'); if (i && S.gf.emp) i.value = empName(S.gf.emp) || S.gf.empName; });
  var mr = monthRange(0), lm = monthRange(-1);
  return '<div class="gf" role="search" aria-label="فلتر السائق والفترة"><div class="gf-emp' + (S.gf.emp ? ' on' : '') + '">' + IC.users + '<input id="gfe" list="dl-gfemp" autocomplete="off" placeholder="كل السائقين والموظفين — ابحث بالاسم" aria-label="فلتر السائق / الموظف" value="' + esc(S.gf.emp ? (empName(S.gf.emp) || S.gf.empName) : '') + '"><datalist id="dl-gfemp">' + empOptions() + '</datalist>' + (S.gf.emp ? '<button type="button" class="ibtn" data-act="gfclr" aria-label="إلغاء فلتر السائق">' + IC.x + '</button>' : '') + '</div>' +
    (k && k.dates ? '<div class="gf-dates"><label><span>من</span><input type="date" id="gff" value="' + esc(S.gf.from) + '"></label><label><span>إلى</span><input type="date" id="gft" value="' + esc(S.gf.to) + '"></label>' +
      '<button type="button" class="chip' + (S.gf.from === mr[0] && S.gf.to === mr[1] ? ' on' : '') + '" data-act="gfr" data-f="' + mr[0] + '" data-t="' + mr[1] + '">هذا الشهر</button><button type="button" class="chip' + (S.gf.from === lm[0] && S.gf.to === lm[1] ? ' on' : '') + '" data-act="gfr" data-f="' + lm[0] + '" data-t="' + lm[1] + '">الشهر الماضي</button><button type="button" class="chip' + (!S.gf.from && !S.gf.to ? ' on' : '') + '" data-act="gfr" data-f="" data-t="">كل الفترات</button></div>' : '') + '</div>';
}
function gfApply() { if (GF_RELOAD) GF_RELOAD(); else render(); }
function gfRefreshBar() { var b = $('.gf'); if (!b || !b.parentNode) return; var k = { emp: 1, dates: !!$('#gff') }; var d = document.createElement('div'); d.innerHTML = gfBar(k); setTimeout(function () { if (b.parentNode) b.parentNode.replaceChild(d.firstChild, b); }, 0); }
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.id === 'gfe') { var v = t.value.trim(); if (!v) { setGf({ emp: '' }); gfRefreshBar(); return gfApply(); } var em = (S.lk ? S.lk.employees : []).find(function (x) { return x.full_name === v; }); if (!em) { toast('اختر الاسم من القائمة', true); return; } setGf({ emp: String(em.id), empName: em.full_name }); gfRefreshBar(); gfApply(); }
  if (t.id === 'gff' || t.id === 'gft') { setGf({ from: $('#gff').value, to: $('#gft').value }); gfRefreshBar(); gfApply(); }
});
ACT.gfclr = function () { setGf({ emp: '' }); gfRefreshBar(); gfApply(); };
ACT.gfr = function (a) { setGf({ from: a.getAttribute('data-f'), to: a.getAttribute('data-t') }); gfRefreshBar(); gfApply(); };

// ---------- shell: grouped sidebar (desktop, collapsible) + drawer & bottom bar (phone) ----------
var NAV_G = [
  [null, [['#dash', 'الرئيسية', 'home', FIN], ['#me', 'الرئيسية', 'home', ['driver']]]],
  ['الأشخاص', [['#employees', 'الموظفون والسائقون', 'users', FIN]]],
  ['المالية', [['#ledger', 'السلف والمصروفات', 'ledger', FIN], ['#opex', 'المصروفات التشغيلية', 'coins', FIN]]],
  ['التشغيل', [['#maintenance', 'الصيانة', 'wrench', ['admin', 'accountant', 'maintenance']], ['#vehicles', 'المركبات والمقطورات', 'truck', FIN], ['#contacts', 'البلاغات', 'msg', FIN]]],
  ['التقارير', [['#reports', 'التقارير', 'chart', FIN]]],
  ['الإدارة', [['#users', 'المستخدمون', 'shield', ['admin']], ['#audit', 'سجل التعديلات', 'hist', ['admin']], ['#settings', 'الإعدادات', 'gear', ['admin', 'accountant', 'driver', 'maintenance']]]],
];
function svgI(d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.7) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
IC.menu = svgI('<path d="M4 7h16M4 12h16M4 17h16"/>', 1.8);
IC.bell = svgI('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>');
IC.search = svgI('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 1.8);
IC.fuel = svgI('<path d="M4 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15"/><path d="M3 20h12M7 8h4"/><path d="M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/>');
IC.cam = svgI('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>');
IC.dl = svgI('<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>');
IC.side = svgI('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>');
function navItem(n, cur) { return '<a href="' + n[0] + '" class="' + (n[0] === cur ? 'on' : '') + '" title="' + esc(n[1]) + '">' + IC[n[2]] + '<span>' + n[1] + '</span></a>'; }
function bottomItems() {
  var r = S.user.role;
  if (r === 'driver') return [['#me', 'الرئيسية', 'home'], ['notif', 'التنبيهات', 'bell'], ['#settings', 'الإعدادات', 'gear'], ['drawer', 'القائمة', 'menu']];
  if (r === 'maintenance') return [['#maintenance', 'الصيانة', 'wrench'], ['search', 'بحث', 'search'], ['qa'], ['notif', 'التنبيهات', 'bell'], ['drawer', 'القائمة', 'menu']];
  return [['#dash', 'الرئيسية', 'home'], ['#ledger', 'السلف', 'ledger'], ['qa'], ['#maintenance', 'الصيانة', 'wrench'], ['drawer', 'القائمة', 'menu']];
}
shell = function (content) {
  var cur = '#' + (location.hash.slice(1).split(/[\/?]/)[0] || '');
  var groups = NAV_G.map(function (g) { var its = g[1].filter(function (n) { return can(n[3]); }); if (!its.length) return ''; return '<div class="ng">' + (g[0] ? '<div class="ngt">' + g[0] + '</div>' : '') + its.map(function (n) { return navItem(n, cur); }).join('') + '</div>'; }).join('');
  var canAdd = S.user.role !== 'driver';
  var bb = bottomItems().map(function (b) {
    if (b[0] === 'qa') return '<button class="bb-add" data-act="qa" aria-label="إضافة سريعة">' + IC.plus + '</button>';
    if (b[0].charAt(0) === '#') return '<a href="' + b[0] + '" class="' + (b[0] === cur ? 'on' : '') + '">' + IC[b[2]] + '<span>' + b[1] + '</span></a>';
    return '<button data-act="' + b[0] + '">' + IC[b[2]] + '<span>' + b[1] + '</span>' + (b[0] === 'notif' ? '<i class="ndot" hidden></i>' : '') + '</button>';
  }).join('');
  return '<div class="shell v11">' +
    '<aside class="side" id="side" aria-label="القائمة الجانبية"><div class="brand"><div class="logo">' + LOGO + '</div><div class="bt"><b>بوابة الآليات المتحدة</b><small>Machinery Gate United</small></div><button class="ibtn sidec" data-act="collapse" aria-label="طي القائمة">' + IC.side + '</button></div>' +
    '<nav class="nav" aria-label="الأقسام">' + groups + '</nav>' +
    '<div class="sidef"><div class="who"><span class="av">' + esc((S.user.name || '?').trim().charAt(0)) + '</span><div class="wt"><b>' + esc(S.user.name) + '</b><small>' + esc(ROLES[S.user.role]) + '</small></div></div>' + themeDots() +
    '<div class="sfb">' + installBtnHTML(true) + '<button class="btn sm ghost" data-act="logout">' + IC.out + '<span>خروج</span></button></div></div></aside>' +
    '<div class="scrim" data-act="drawer"></div>' +
    '<div class="mainw"><header class="topbar"><button class="ibtn tb-menu" data-act="drawer" aria-label="القائمة">' + IC.menu + '</button><div class="tb-brand"><div class="logo">' + LOGO + '</div></div>' +
    '<div class="gsearch">' + IC.search + '<input id="gs" type="search" autocomplete="off" placeholder="بحث شامل: اسم، مركبة، بيان، قطعة…" aria-label="بحث شامل"><div class="gsr" id="gsr" hidden></div></div>' +
    '<button class="ibtn bell" data-act="notif" aria-label="التنبيهات">' + IC.bell + '<i class="ncount" hidden></i></button></header>' +
    '<main class="main" id="view">' + content + '<div class="foot">بوابة الآليات المتحدة المحدودة · الإصدار <span class="num">' + APP_VERSION + '</span> · <a href="#whatsnew">ما الجديد</a><br>صُنع بواسطة <b>عمار الشمري</b></div></main></div>' +
    '<nav class="bbar" aria-label="اختصارات">' + bb + '</nav>' +
    (canAdd ? '<button class="fab" data-act="qa">' + IC.plus + '<span>إضافة سريعة</span></button>' : '') + '</div>';
};
var _setView = setView;
setView = function (html) { _setView(html); try { if (localStorage.getItem('mgu-side-mini') === '1') document.body.classList.add('side-mini'); } catch (e) {} paintNotifCount(); };
ACT.drawer = function () { document.body.classList.toggle('drawer-open'); };
ACT.collapse = function () { var on = document.body.classList.toggle('side-mini'); try { localStorage.setItem('mgu-side-mini', on ? '1' : '0'); } catch (e) {} };
ACT.search = function () { var i = $('#gs'); if (i) { i.focus(); i.scrollIntoView({ block: 'center' }); } };
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.body.classList.remove('drawer-open'); if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); ACT.search(); } });

// ---------- global search ----------
var GS_T, GS_N = 0;
var KIND_AR = { employees: 'موظف', vehicles: 'مركبة', ledger: 'سلف/مصروفات', opex: 'مصروف تشغيلي', maintenance: 'صيانة', contacts: 'بلاغ' };
function gsLink(r) {
  if (S.user.role === 'driver') return '#me';
  if (r.kind === 'employees') return '#employees/' + r.id; if (r.kind === 'vehicles') return '#vehicles/' + r.id; if (r.kind === 'ledger') return '#ledger/' + r.eid + '?all=1';
  if (r.kind === 'maintenance') return '#maintenance?open=' + r.id; if (r.kind === 'opex') return '#opex?open=' + r.id; if (r.kind === 'contacts') return '#contacts?open=' + r.id; return '#';
}
document.addEventListener('input', function (e) {
  if (e.target.id !== 'gs') return; var v = e.target.value.trim(); var box = $('#gsr'); clearTimeout(GS_T);
  if (v.length < 2) { box.hidden = true; return; }
  GS_T = setTimeout(function () { var n = ++GS_N; api('/api/search' + qs({ q: v })).then(function (r) { if (n !== GS_N) return; box.hidden = false;
    box.innerHTML = r.results.length ? r.results.map(function (x) { return '<a href="' + gsLink(x) + '" class="gsi"><span class="badge">' + esc(KIND_AR[x.kind] || '') + '</span><span class="grow"><b>' + esc(x.title) + '</b><small>' + esc(x.sub || '') + '</small></span>' + (x.amount_cents ? M(x.amount_cents) : '') + '</a>'; }).join('') : '<div class="empty sm">لا توجد نتائج لـ «' + esc(v) + '»</div>'; }).catch(function () {}); }, 220);
});
document.addEventListener('click', function (e) { var b = $('#gsr'); if (b && !b.hidden && !e.target.closest('.gsearch')) b.hidden = true; if (e.target.closest('.gsi')) { if (b) b.hidden = true; var i = $('#gs'); if (i) i.value = ''; } });

// ---------- notifications centre ----------
S.notif = { items: [], at: 0 };
function notifSeen() { try { return JSON.parse(localStorage.getItem('mgu-nseen-' + S.user.id) || '[]'); } catch (e) { return []; } }
function loadNotif(force) { if (!S.user) return Promise.resolve(); if (!force && Date.now() - S.notif.at < 60e3) return Promise.resolve(S.notif.items); S.notif.at = Date.now(); return api('/api/notifications').then(function (r) { S.notif.items = r.items; S.notif.days = r.days; paintNotifCount(); return r.items; }).catch(function () {}); }
function paintNotifCount() { if (!S.user) return; var seen = notifSeen(); var n = S.notif.items.filter(function (x) { return seen.indexOf(x.key) < 0; }).length; $$('.ncount').forEach(function (el) { el.hidden = !n; el.textContent = n > 9 ? '9+' : n; }); $$('.ndot').forEach(function (el) { el.hidden = !n; }); }
ACT.notif = function () {
  loadNotif(true).then(function () {
    var seen = notifSeen(); var its = S.notif.items;
    var html = its.length ? '<div class="list nlist">' + its.map(function (x) { var dd = x.kind === 'doc' ? daysTo(x.date) : null; var href = S.user.role === 'driver' ? '#me' : x.kind === 'expreq' ? '#expreq' : x.entity === 'contacts' ? '#contacts?open=' + x.id : '#' + x.entity + '/' + x.id;
      return '<a class="li' + (seen.indexOf(x.key) < 0 ? ' new' : '') + '" href="' + href + '" data-close>' + (x.kind === 'doc' ? IC.shield : x.kind === 'expreq' ? IC.cam : IC.msg) + '<div class="grow"><b>' + esc(x.title) + '</b><div class="muted tiny">' + (x.kind === 'doc' ? 'ينتهي ' + D(x.date) : esc(x.sub || '') + ' · ' + D(x.date)) + '</div></div>' + (dd !== null ? expBadge(dd) : '') + '</a>'; }).join('') + '</div>' : '<div class="empty">' + IC.bell + '<b>لا توجد تنبيهات</b><span class="muted small">تظهر هنا المستندات التي تنتهي خلال <span class="num">' + (S.notif.days || 30) + '</span> يومًا وملاحظات السائقين الجديدة</span></div>';
    modal('التنبيهات', html + '<div class="mf">' + (its.length ? '<button class="btn pri" id="nall">تحديد الكل كمقروء</button>' : '') + '<button class="btn ghost" data-close>إغلاق</button></div>');
    var b = $('#nall'); if (b) b.onclick = function () { try { localStorage.setItem('mgu-nseen-' + S.user.id, JSON.stringify(its.map(function (x) { return x.key; }))); } catch (e) {} $$('.nlist .li.new').forEach(function (el) { el.classList.remove('new'); }); paintNotifCount(); };
  });
};

// ---------- install (PWA) ----------
var INSTALL_EVT = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); INSTALL_EVT = e; $$('.instb').forEach(function (b) { b.hidden = false; }); });
window.addEventListener('appinstalled', function () { INSTALL_EVT = null; $$('.instb').forEach(function (b) { b.hidden = true; }); toast('تم تثبيت التطبيق ✓'); });
function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
function installBtnHTML(small) { if (isStandalone()) return small ? '' : '<span class="badge g">التطبيق مثبّت ✓</span>'; return '<button class="btn ' + (small ? 'sm ghost' : 'pri') + ' instb" data-act="install"' + (small && !INSTALL_EVT && !isIOS() ? ' hidden' : '') + '>' + IC.dl + '<span>تثبيت التطبيق</span></button>'; }
function bindInstall() {}
ACT.install = function () {
  if (INSTALL_EVT) { INSTALL_EVT.prompt(); INSTALL_EVT.userChoice.finally(function () { INSTALL_EVT = null; }); return; }
  modal('تثبيت التطبيق', isIOS() ? '<ol class="steps"><li>اضغط زر المشاركة <b>⬆︎</b> أسفل Safari.</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b>.</li><li>اضغط <b>«إضافة»</b> — يظهر تطبيق MGU مع باقي التطبيقات.</li></ol>' : '<ol class="steps"><li>افتح قائمة المتصفح (⋮).</li><li>اختر <b>«تثبيت التطبيق»</b> أو «إضافة إلى الشاشة الرئيسية».</li></ol>', {});
};

// ---------- login with «تذكرني» (password managers offer to save it the first time) ----------
viewLogin = function () {
  var last = ''; try { last = localStorage.getItem('mgu-user') || ''; } catch (e) {}
  authCard('<form id="lf" method="post" action="/api/login" autocomplete="on">' +
    '<label class="f"><span>اسم المستخدم</span><input class="inp" id="username" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required value="' + esc(last) + '"></label>' +
    '<label class="f"><span>كلمة المرور</span><input class="inp" id="password" name="password" type="password" autocomplete="current-password" required></label>' +
    '<label class="chk rem"><input type="checkbox" id="remember" name="remember" checked> تذكرني على هذا الجهاز (سنة كاملة)</label>' +
    '<div class="err" id="er"></div><button class="btn pri big" type="submit" id="lsb">تسجيل الدخول</button></form><p class="muted tiny" style="text-align:center;margin:14px 0 0">نسيت كلمة المرور؟ تواصل مع الإدارة لإعادة تعيينها.</p>');
  if (last) setTimeout(function () { var p = $('#password'); if (p && window.innerWidth > 700) p.focus(); }, 50);
  $('#lf').onsubmit = function (e) {
    e.preventDefault(); var b = $('#lsb'); b.disabled = true; var u = $('#username').value.trim();
    api('/api/login', { body: { username: u, password: $('#password').value, remember: $('#remember').checked } }).then(function () {
      try { localStorage.setItem('mgu-user', u); } catch (x) {}
      if (window.PasswordCredential && navigator.credentials && navigator.credentials.store) { try { navigator.credentials.store(new PasswordCredential(e.target)).catch(function () {}); } catch (x) {} }
      return boot(true);
    }).catch(function (x) { $('#er').textContent = x.message; b.disabled = false; });
  };
};
function onUserReady() {
  var p = S.user.prefs || {}; if (p.theme && themeOk(p.theme) && p.theme !== curTheme()) applyTheme(p.theme); else if (!p.theme && curTheme() !== 'charcoal') api('/api/me/prefs', { method: 'PUT', body: { theme: curTheme() } }).catch(function () {});
  S.notif.at = 0; loadNotif(true); S.sug = null;
}

// ---------- employee documents ----------
var EMP_DOCS = [['iqama_exp', 'الإقامة / الهوية', 'iqama_no'], ['license_exp', 'رخصة القيادة', 'license_no'], ['passport_exp', 'الجواز', 'passport_no'], ['emp_other_doc_exp', null, 'emp_other_doc']];
function empDocRows(e) { var out = []; EMP_DOCS.forEach(function (d) { if (e[d[0]]) out.push({ doc: d[1] || e.emp_other_doc || 'مستند آخر', date: e[d[0]], days: daysTo(e[d[0]]), v: Object.assign({}, e, { id_emp: e.id }) }); }); return out; }
function empDocsHTML(e) { var lim = +(S.settings.expiry_days || 30); var rs = EMP_DOCS.filter(function (d) { return e[d[0]] || e[d[2]]; }); if (!rs.length) return '<div class="muted tiny" style="margin-top:10px">لم تُسجل وثائق (إقامة، رخصة، جواز) — أضفها من «تعديل».</div>';
  return '<h4 class="sub">الوثائق</h4><dl class="kv">' + rs.map(function (d) { var dd = e[d[0]] ? daysTo(e[d[0]]) : null; return '<dt>' + esc(d[1] || e.emp_other_doc || 'مستند آخر') + '</dt><dd>' + (e[d[2]] && d[2] !== 'emp_other_doc' ? '<span class="num">' + esc(e[d[2]]) + '</span> · ' : '') + (e[d[0]] ? D(e[d[0]]) + ' ' + (dd <= lim ? expBadge(dd) : '') : '—') + '</dd>'; }).join('') + '</dl>'; }
function empExpiringList(list, lim) { if (!list || !list.length) return ''; var rows = []; list.forEach(function (e) { empDocRows(e).forEach(function (r) { if (r.days <= lim) rows.push(r); }); }); rows.sort(function (a, b) { return a.days - b.days; });
  return '<h4 class="sub">وثائق الموظفين</h4><div class="list">' + rows.map(function (r) { return '<a class="li" href="#employees/' + r.v.id + '"><div class="grow"><b>' + esc(r.doc) + '</b><div class="muted tiny">' + esc(r.v.full_name) + ' · ' + D(r.date) + '</div></div>' + expBadge(r.days) + '</a>'; }).join('') + '</div>'; }

// ---------- dashboard charts (real data only) ----------
var MON_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
var CAT_COL = { fuel: 'var(--c1)', maintenance: 'var(--c2)', tires: 'var(--c3)', insurance: 'var(--c4)', salaries: 'var(--c5)', vehicles: 'var(--c6)', admin: 'var(--c7)', other: 'var(--c8)' };
function fmtK(c) { var n = c / 100; return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + ' م' : n >= 1e4 ? Math.round(n / 1e3) + ' ألف' : Math.round(n).toLocaleString('en-US'); }
function barChart(months, series, keys, label) {
  var tot = months.map(function (m) { return keys.reduce(function (a, k) { return a + ((series[m] || {})[k] || 0); }, 0); }); var mx = Math.max.apply(null, tot);
  if (!mx) return '<div class="empty sm">لا توجد بيانات مسجلة بعد</div>';
  var W = 600, H = 190, bw = 56, gap = (W - bw * months.length) / (months.length + 1), h = '';
  months.forEach(function (m, i) { var x = W - (gap + i * (bw + gap)) - bw; var y = H - 28; keys.forEach(function (k) { var v = (series[m] || {})[k] || 0; if (!v) return; var bh = Math.max(2, Math.round(v / mx * (H - 60))); y -= bh; h += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + (CAT_COL[k] || 'var(--c1)') + '"><title>' + esc((CATS[k] || label) + ': ' + money(v)) + '</title></rect>'; });
    if (tot[i]) h += '<text x="' + (x + bw / 2) + '" y="' + (y - 6) + '" text-anchor="middle" class="cv">' + fmtK(tot[i]) + '</text>'; h += '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" class="cl">' + MON_AR[+m.slice(5, 7) - 1] + '</text>'; });
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(label) + '"><line x1="0" x2="' + W + '" y1="' + (H - 28) + '" y2="' + (H - 28) + '" class="ax"/>' + h + '</svg>';
}
function dashCharts(d) {
  if (!d.series_from) return '';
  var months = []; var y = +d.series_from.slice(0, 4), mo = +d.series_from.slice(5, 7); for (var i = 0; i < 6; i++) { months.push(y + '-' + String(mo).padStart(2, '0')); mo++; if (mo > 12) { mo = 1; y++; } }
  var ser = {}, fuel = {}; (d.series_opex || []).concat(d.series_ledger || []).forEach(function (r) { var c = CATS[r.category] ? r.category : 'other'; ser[r.mo] = ser[r.mo] || {}; ser[r.mo][c] = (ser[r.mo][c] || 0) + r.s; if (c === 'fuel') { fuel[r.mo] = fuel[r.mo] || {}; fuel[r.mo].fuel = (fuel[r.mo].fuel || 0) + r.s; } });
  var used = Object.keys(CATS).filter(function (k) { return months.some(function (m) { return (ser[m] || {})[k]; }); });
  return '<div class="grid g2" style="margin-top:14px"><div class="card"><h3>' + IC.chart + 'المصروفات الشهرية حسب التصنيف<span class="sp"></span><span class="muted tiny">آخر ٦ أشهر · ر.س</span></h3>' + barChart(months, ser, Object.keys(CATS), 'المصروفات') +
    (used.length ? '<div class="legend">' + used.map(function (k) { return '<span><i style="background:' + CAT_COL[k] + '"></i>' + CATS[k] + '</span>'; }).join('') + '</div>' : '') + '</div>' +
    '<div class="card"><h3>' + IC.fuel + 'الديزل شهريًا<span class="sp"></span><span class="muted tiny">آخر ٦ أشهر · ر.س</span></h3>' + barChart(months, fuel, ['fuel'], 'الديزل') + '</div></div>';
}

// ---------- Arabic-Indic digits → Latin in numeric fields; Enter moves to the next field ----------
function normDigits(s) { return String(s == null ? '' : s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/٫/g, '.').replace(/[،٬,]/g, ''); }
document.addEventListener('input', function (e) { var t = e.target; if (t.matches && t.matches('input[inputmode=decimal],input[inputmode=numeric]')) { var v = normDigits(t.value); if (v !== t.value) { t.value = v; } } }, true);
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' || e.isComposing) return; var t = e.target; if (!t.matches || !t.matches('.qf input:not([type=checkbox]):not([type=radio]):not([type=file]), .qf select, #mf input, #mf select')) return;
  var form = t.closest('.qf, #mf'); if (!form) return; e.preventDefault();
  var fs = $$('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([disabled]), select, textarea', form).filter(function (el) { return el.offsetParent !== null; });
  var i = fs.indexOf(t); if (i >= 0 && i < fs.length - 1) { fs[i + 1].focus(); } else { var md = form.closest('.md'); var b = md && md.querySelector('[data-primary]'); if (b) b.click(); }
});

// ---------- photos: compress on the phone before upload ----------
shrink = function (file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 300000) return Promise.resolve(file);
  return new Promise(function (res) {
    var img = new Image(); var u = URL.createObjectURL(file);
    img.onload = function () { var s = Math.min(1, 1600 / Math.max(img.width, img.height)); var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { if (!b || b.size >= file.size) return res(file); b.name = (file.name || 'photo').replace(/\.\w+$/, '') + '.jpg'; res(b); }, 'image/jpeg', 0.8); };
    img.onerror = function () { URL.revokeObjectURL(u); res(file); }; img.src = u;
  });
};
function photoUI() { return '<div class="ph-in"><label class="btn sm">' + IC.cam + '<span>تصوير</span><input type="file" accept="image/*" capture="environment" class="qfile" hidden></label><label class="btn sm ghost">' + IC.clip + '<span>إرفاق ملف</span><input type="file" accept="image/*,application/pdf" multiple class="qfile" hidden></label><span class="muted tiny qfn"></span></div>'; }
function qFiles(root) { var out = []; $$('.qfile', root).forEach(function (i) { Array.prototype.forEach.call(i.files || [], function (f) { out.push(f); }); }); return out; }
function uploadFiles(entity, id, files) { return Promise.all(files.map(function (f) { return shrink(f).then(function (b) { return api('/api/files' + qs({ entity: entity, id: id, kind: 'receipt' }), { method: 'POST', body: b, headers: { 'content-type': b.type || f.type || 'image/jpeg', 'x-filename': encodeURIComponent(b.name || f.name || 'photo.jpg') } }); }); })); }
document.addEventListener('change', function (e) { if (e.target.classList && e.target.classList.contains('qfile')) { var r = e.target.closest('.ph-in'); var n = qFiles(r).length; $('.qfn', r).textContent = n ? 'مرفقات: ' + n : ''; } });

// ---------- suggestions (autocomplete from history) ----------
function loadSug(force) { if (S.sug && !force) return Promise.resolve(S.sug); return Promise.all([api('/api/suggest'), lookup()]).then(function (r) { S.sug = r[0]; return S.sug; }); }
function dl(id, vals) { var seen = {}; return '<datalist id="' + id + '">' + vals.filter(function (v) { if (!v || seen[v]) return false; seen[v] = 1; return true; }).map(function (v) { return '<option value="' + esc(v) + '">'; }).join('') + '</datalist>'; }
function vehText(v) { return v.internal_no + (v.plate ? ' — ' + v.plate : ''); }
function sugLists() {
  var g = S.sug || {}; var emps = (S.lk ? S.lk.employees : []).filter(function (e) { return !e.archived; }).map(function (e) { return e.full_name; });
  var vs = (S.lk ? S.lk.vehicles : []).filter(function (v) { return !v.archived; }).map(vehText).concat((g.vehicle_texts || []).map(function (x) { return x.v; }));
  return dl('dl-emp', emps) + dl('dl-person', emps.concat((g.persons || []).map(function (x) { return x.v; }))) + dl('dl-veh', vs) + dl('dl-items', (g.items || []).map(function (x) { return x.v; })) +
    dl('dl-ldesc', (g.ledger_desc || []).map(function (x) { return x.v; })) + dl('dl-odesc', (g.opex_desc || []).map(function (x) { return x.v; })) + dl('dl-recip', (g.recipients || []).map(function (x) { return x.v; }));
}
function findEmp(name) { name = (name || '').trim(); return (S.lk ? S.lk.employees : []).find(function (e) { return e.full_name === name; }); }
function findVeh(t) { t = (t || '').trim(); if (!t) return null; return (S.lk ? S.lk.vehicles : []).find(function (v) { return vehText(v) === t || v.internal_no === t || (v.plate && v.plate === t); }); }
function lastEmp() { var id = S.gf.emp; if (!id) try { id = localStorage.getItem('mgu-last-emp') || ''; } catch (e) {} var e = id && (S.lk ? S.lk.employees : []).find(function (x) { return x.id == id && !x.archived; }); return e ? e.full_name : ''; }

// ---------- undo toast (financial entries are voided with a reason, never deleted) ----------
function toastUndo(msg, undo) {
  var d = document.createElement('div'); d.className = 'undo'; var left = 10;
  d.innerHTML = '<span>✓ ' + esc(msg) + '</span><button class="btn sm">تراجع <span class="num">' + left + '</span></button>'; $('#toast').appendChild(d);
  var iv = setInterval(function () { left--; var n = d.querySelector('.num'); if (n) n.textContent = left; if (left <= 0) { clearInterval(iv); d.remove(); } }, 1000);
  d.querySelector('button').onclick = function () { clearInterval(iv); d.querySelector('button').disabled = true; undo().then(function () { d.remove(); toast('تم التراجع (محفوظ في سجل التعديلات)'); if (GF_RELOAD) GF_RELOAD(); }).catch(function (x) { d.remove(); toast(x.message, true); }); };
}

// ---------- quick add ----------
var QA_T = [['advance', 'سلفة', 'coins', FIN], ['expense', 'مصروف', 'ledger', FIN], ['diesel', 'ديزل', 'fuel', FIN], ['maint', 'صيانة', 'wrench', ['admin', 'accountant', 'maintenance']], ['invoice', 'فاتورة شهرية', 'chart', FIN], ['opex', 'مصروف تشغيلي', 'truck', FIN], ['contact', 'بلاغ', 'msg', FIN]];
ACT.qa = function (a) { openQuick(a && a.getAttribute && a.getAttribute('data-t')); };
function qField(k, label, inner, req, cls) { return '<label class="f' + (cls ? ' ' + cls : '') + '" data-k="' + k + '"><span>' + label + (req ? ' <span class="req">*</span>' : '') + '</span>' + inner + '<span class="ferr"></span></label>'; }
function qInp(k, o) { o = o || {}; return '<input class="inp' + (o.big ? ' big' : '') + '" name="' + k + '"' + (o.type ? ' type="' + o.type + '"' : ' type="text"') + (o.list ? ' list="' + o.list + '" autocomplete="off"' : '') + (o.num ? ' inputmode="decimal" dir="ltr" autocomplete="off"' : '') + (o.first ? ' data-first' : '') + ' value="' + esc(o.v || '') + '" placeholder="' + esc(o.ph || '') + '">'; }
function chips(name, opts, val) { return '<div class="chips" data-chips="' + name + '">' + opts.map(function (o) { return '<button type="button" class="chip' + (String(o[0]) === String(val) ? ' on' : '') + '" data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '<input type="hidden" name="' + name + '" value="' + esc(val || '') + '"></div>'; }
document.addEventListener('click', function (e) { var c = e.target.closest('[data-chips] .chip'); if (!c) return; var g = c.parentNode; $$('.chip', g).forEach(function (x) { x.classList.remove('on'); }); c.classList.add('on'); $('input[type=hidden]', g).value = c.getAttribute('data-v'); var f = c.closest('.f'); if (f) { f.classList.remove('bad'); var fe = $('.ferr', f); if (fe) fe.textContent = ''; } });
document.addEventListener('click', function (e) { var c = e.target.closest('[data-fill]'); if (!c) return; var f = c.closest('form'); var i = f && f.querySelector('[name="' + c.getAttribute('data-fill') + '"]'); if (i) i.value = c.getAttribute('data-v'); });
function qErr(root, k, msg) { var f = $('[data-k="' + k + '"]', root); if (f) { f.classList.add('bad'); var fe = $('.ferr', f); if (fe) fe.textContent = msg; var i = $('input:not([type=hidden]),select,textarea', f); if (i) i.focus(); } else toast(msg, true); return false; }
function qClear(root) { $$('.f.bad', root).forEach(function (f) { f.classList.remove('bad'); $('.ferr', f).textContent = ''; }); }
function moneyOk(v) { v = normDigits(v).replace(/\s/g, ''); return /^\d{1,10}(\.\d{1,2})?$/.test(v) && Number(v) > 0 ? v : null; }
function lastKey(t) { return 'mgu-last-' + S.user.id + '-' + t; }
function saveLast(t, d) { try { localStorage.setItem(lastKey(t), JSON.stringify(d)); } catch (e) {} }
function getLast(t) { try { return JSON.parse(localStorage.getItem(lastKey(t)) || 'null'); } catch (e) { return null; } }
function openQuick(type) {
  var types = QA_T.filter(function (t) { return can(t[3]); }); if (!types.length) return;
  if (!type || !types.some(function (t) { return t[0] === type; })) { try { type = localStorage.getItem('mgu-qa-type') || types[0][0]; } catch (e) { type = types[0][0]; } if (!types.some(function (t) { return t[0] === type; })) type = types[0][0]; }
  loadSug().then(function () {
    var m = modal('إضافة سريعة', '<div class="qtypes" role="tablist">' + types.map(function (t) { return '<button type="button" class="qt' + (t[0] === type ? ' on' : '') + '" data-qt="' + t[0] + '">' + IC[t[2]] + '<span>' + t[1] + '</span></button>'; }).join('') + '</div><div id="qbody"></div>' + sugLists(), { wide: 1, nofocus: 1 });
    m.classList.add('qa-sheet');
    function draw(t, pre) { type = t; try { localStorage.setItem('mgu-qa-type', t); } catch (e) {} $$('.qt', m).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-qt') === t); }); QF[t === 'advance' || t === 'expense' || t === 'diesel' ? 'ledger' : t](m, t, pre || null, draw); }
    $('.qtypes', m).addEventListener('click', function (e) { var b = e.target.closest('[data-qt]'); if (b) draw(b.getAttribute('data-qt')); });
    draw(type);
  }).catch(function (x) { toast(x.message, true); });
}
function qButtons(t) { var l = getLast(t); return '<div class="err" id="qer"></div><div class="mf qmf"><button class="btn pri big" data-primary id="qs1">حفظ</button><button class="btn" id="qs2">حفظ وإضافة آخر</button>' + (l ? '<button class="btn ghost" id="qrep">' + IC.hist + 'تكرار آخر عملية</button>' : '') + '</div>'; }
function qWire(m, t, collect, submit, draw) {
  function go(again) {
    var root = $('#qbody', m); qClear(root); $('#qer', m).textContent = ''; var d = collect(root); if (!d) return;
    var bs = $$('.qmf .btn', m); bs.forEach(function (b) { b.disabled = true; });
    submit(d, root).then(function (res) {
      saveLast(t, d.__last || {}); S.sug = null; loadSug(true).catch(function () {}); if (d.__emp) try { localStorage.setItem('mgu-last-emp', d.__emp); } catch (e) {}
      if (res && res.undo) toastUndo(res.msg || 'تم الحفظ', res.undo); else toast(res && res.msg || 'تم الحفظ');
      if (GF_RELOAD) GF_RELOAD(); loadNotif(true);
      if (again) { draw(t, d.__keep || null); var f = $('#qbody [data-first]', m); if (f) f.focus(); } else m.close();
    }).catch(function (x) { $('#qer', m).textContent = x.message; bs.forEach(function (b) { b.disabled = false; }); });
  }
  $('#qs1', m).onclick = function () { go(false); }; $('#qs2', m).onclick = function () { go(true); };
  var r = $('#qrep', m); if (r) r.onclick = function () { draw(t, Object.assign({}, getLast(t), { date: today(), __rep: 1 })); toast('تمت تعبئة آخر عملية — راجعها ثم احفظ'); };
}
var QF = {};

var QA_DESC = { advance: 'سلفة', expense: '', diesel: 'ديزل' };
function payOpts(v) { return '<select class="inp" name="pay"><option value="">—</option>' + PAY.map(function (p) { return '<option' + (v === p ? ' selected' : '') + '>' + p + '</option>'; }).join('') + '</select>'; }
QF.ledger = function (m, t, pre, draw) {
  pre = pre || {}; var e0 = pre.emp || lastEmp();
  var descSug = ((S.sug || {}).ledger_desc || []).filter(function (x) { return t === 'diesel' ? /ديزل|وقود|بنزين/.test(x.v) : x.type === (t === 'advance' ? 'advance' : 'expense'); }).map(function (x) { return x.v; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 6);
  $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' +
    qField('emp', 'الموظف / السائق', qInp('emp', { list: 'dl-emp', v: e0, ph: 'اكتب أول حروف الاسم' }), 1, 'full') +
    qField('amount', 'المبلغ (ر.س)', qInp('amount', { num: 1, big: 1, first: 1, v: pre.amount || '', ph: '0' }), 1) + qField('date', 'التاريخ', qInp('date', { type: 'date', v: pre.date || today() }), 1) +
    qField('desc', 'البيان', qInp('desc', { list: 'dl-ldesc', v: pre.desc || QA_DESC[t] || '', ph: t === 'expense' ? 'مثال: إصلاح كفر' : '' }) + (descSug.length ? '<div class="chips sm">' + descSug.map(function (v) { return '<button type="button" class="chip" data-fill="desc" data-v="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div>' : ''), 1, 'full') +
    '<details class="more full"><summary>تفاصيل إضافية (اختياري)</summary><div class="frm">' + qField('pay', 'طريقة الدفع', payOpts(pre.pay)) + qField('recip', 'اسم المستلم', qInp('recip', { list: 'dl-recip', v: pre.recip || '' })) + qField('notes', 'ملاحظات', qInp('notes', { v: '' }), 0, 'full') + '</div></details>' +
    '<div class="full">' + photoUI() + '</div></form>' + qButtons(t);
  qWire(m, t, function (root) {
    var d = readForm($('form', root)); var em = findEmp(d.emp); if (!em) return qErr(root, 'emp', d.emp ? 'اختر الاسم من القائمة' : 'اختر الموظف');
    var a = moneyOk(d.amount); if (!a) return qErr(root, 'amount', 'اكتب مبلغًا صحيحًا أكبر من صفر');
    if (!d.date) return qErr(root, 'date', 'التاريخ مطلوب'); if (!d.desc) return qErr(root, 'desc', 'البيان مطلوب');
    return { body: { employee_id: em.id, date: d.date, type: t === 'advance' ? 'advance' : 'expense', category: t === 'diesel' ? 'fuel' : null, description: d.desc, amount_cents: a, payment_method: d.pay, recipient_name: d.recip, notes: d.notes }, files: qFiles(root), __emp: em.id, __last: { emp: d.emp, amount: a, desc: d.desc, pay: d.pay, recip: d.recip }, __keep: { emp: d.emp, date: d.date } };
  }, function (d) {
    return api('/api/ledger', { body: d.body }).then(function (r) { return uploadFiles('ledger', r.id, d.files).then(function () {
      return { msg: 'حُفظ ' + ({ advance: 'السلفة', expense: 'المصروف', diesel: 'الديزل' })[t] + ' ' + d.body.amount_cents + ' ر.س — ' + d.__last.emp, undo: function () { return api('/api/ledger/' + r.id + '/archive', { body: { reason: 'تراجع فوري بعد الحفظ (خلال ١٠ ثوانٍ)' } }); } }; }); });
  }, draw);
};
QF.maint = function (m, t, pre, draw) {
  pre = pre || {}; var items = (pre.items && pre.items.length ? pre.items.map(function (i) { return { item: i.item, qty: pre.__rep ? '' : (i.qty || '') }; }) : [{ item: '', qty: '' }]);
  var sugI = ((S.sug || {}).items || []); var lastQ = {}; sugI.forEach(function (x) { lastQ[x.v] = x.last_qty; });
  var top = sugI.slice(0, 14); var p0 = pre.person || lastEmp();
  $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' +
    qField('person', 'اسم السائق أو الشخص', qInp('person', { list: 'dl-person', v: p0, ph: 'اكتب الاسم أو اختر' }), 1) + qField('date', 'التاريخ', qInp('date', { type: 'date', v: pre.date || today() }), 1) +
    qField('veh', 'المركبة (اختياري)', qInp('veh', { list: 'dl-veh', v: pre.veh || '', ph: 'رقم المركبة أو نوعها' }), 0, 'full') +
    '<div class="f full"><span>البنود المتكررة — اضغط للإضافة</span>' + (top.length ? '<div class="chips mchips">' + top.map(function (x) { return '<button type="button" class="chip" data-mi="' + esc(x.v) + '">+ ' + esc(x.v) + '</button>'; }).join('') + '</div>' : '<div class="muted tiny">تظهر هنا القطع والأعمال الأكثر استخدامًا بعد أول السجلات.</div>') +
    '<button type="button" class="btn sm ghost" id="mlast" style="margin-top:8px">' + IC.hist + 'نفس صيانة المرة الماضية لهذا الشخص</button></div>' +
    '<div class="full"><div class="irow muted tiny"><span></span><span>القطعة / العمل</span><span>الكمية (اختيارية)</span><span></span></div><div id="qil"></div><button type="button" class="btn sm" id="qia">' + IC.plus + 'إضافة بند</button></div>' +
    qField('notes', 'ملاحظات', qInp('notes', { v: pre.notes || '' }), 0, 'full') + '<div class="full">' + photoUI() + '</div></form>' + qButtons(t);
  var root = $('#qbody', m);
  function drawI(focusQty) { $('#qil', root).innerHTML = items.map(function (it, i) { var lq = lastQ[it.item]; return '<div class="irow"><span class="n num">' + (i + 1) + '</span><input class="inp" list="dl-items" autocomplete="off" data-i="' + i + '" data-f="item" value="' + esc(it.item) + '" placeholder="مثال: فلتر زيت" aria-label="القطعة ' + (i + 1) + '"><input class="inp" inputmode="decimal" dir="ltr" data-i="' + i + '" data-f="qty" value="' + esc(it.qty) + '" placeholder="' + (lq ? 'آخر مرة: ' + esc(lq) : 'الكمية') + '" aria-label="الكمية ' + (i + 1) + '"><button type="button" class="ibtn" data-del="' + i + '" aria-label="حذف البند">' + IC.x + '</button></div>'; }).join(''); if (focusQty !== undefined && window.innerWidth > 700) { var q = $$('#qil input[data-f=qty]', root)[focusQty]; if (q) q.focus(); } }
  drawI();
  $('#qil', root).addEventListener('input', function (ev) { var x = ev.target; if (x.dataset.i === undefined) return; items[+x.dataset.i][x.dataset.f] = x.value; if (x.dataset.f === 'item') { var q = x.parentNode.querySelector('[data-f=qty]'); if (q) q.placeholder = lastQ[x.value] ? 'آخر مرة: ' + lastQ[x.value] : 'الكمية'; } });
  $('#qil', root).addEventListener('click', function (ev) { var b = ev.target.closest('[data-del]'); if (b) { items.splice(+b.dataset.del, 1); if (!items.length) items.push({ item: '', qty: '' }); drawI(); } });
  $('#qil', root).addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.dataset.f === 'qty' && +ev.target.dataset.i === items.length - 1 && items[items.length - 1].item.trim()) { ev.preventDefault(); ev.stopPropagation(); items.push({ item: '', qty: '' }); drawI(); var ins = $$('#qil input[data-f=item]', root); ins[ins.length - 1].focus(); } }, true);
  $('#qia', root).onclick = function () { items.push({ item: '', qty: '' }); drawI(); var ins = $$('#qil input[data-f=item]', root); ins[ins.length - 1].focus(); };
  root.addEventListener('click', function (ev) { var c = ev.target.closest('[data-mi]'); if (!c) return; var name = c.getAttribute('data-mi'); var idx = items.findIndex(function (i) { return !i.item.trim(); }); if (idx >= 0) items[idx].item = name; else { items.push({ item: name, qty: '' }); idx = items.length - 1; } drawI(idx); c.classList.add('on'); });
  $('#mlast', root).onclick = function () {
    var p = $('[name=person]', root).value.trim(); if (!p) return qErr(root, 'person', 'اكتب اسم الشخص أولًا'); var em = findEmp(p);
    api('/api/maintenance' + qs(em ? { employee_id: em.id } : { person_name: p })).then(function (rows) { var r = rows[0]; if (!r) return toast('لا يوجد سجل سابق لـ ' + p, true);
      items = r.items.map(function (i) { return { item: i.item, qty: i.qty || '' }; }); if (!items.length) items = [{ item: '', qty: '' }]; drawI(); if (r.vehicle_id || r.vehicle_text) { var v = (S.lk.vehicles || []).find(function (x) { return x.id === r.vehicle_id; }); $('[name=veh]', root).value = v ? vehText(v) : (r.vehicle_text || ''); }
      toast('نُسخت بنود ' + r.date + ' — راجع الكميات ثم احفظ'); }).catch(function (x) { toast(x.message, true); });
  };
  qWire(m, t, function (root) {
    var d = readForm($('form', root)); if (!d.person) return qErr(root, 'person', 'اسم الشخص مطلوب'); if (!d.date) return qErr(root, 'date', 'التاريخ مطلوب');
    var its = items.map(function (i) { return { item: i.item.trim(), qty: normDigits(i.qty).trim() }; }).filter(function (i) { return i.item || i.qty; });
    if (!its.length) { $('#qer', m).textContent = 'أضف بندًا واحدًا على الأقل (اضغط بندًا متكررًا أو اكتب)'; return false; }
    if (its.some(function (i) { return !i.item; })) { $('#qer', m).textContent = 'كل بند يحتاج اسم القطعة أو العمل'; return false; }
    var em = findEmp(d.person); var v = findVeh(d.veh);
    return { body: { person_name: d.person, employee_id: em ? em.id : '', date: d.date, vehicle_id: v ? v.id : '', vehicle_text: v ? '' : d.veh, notes: d.notes, items: its }, files: qFiles(root), __emp: em ? em.id : '', __last: { person: d.person, veh: d.veh, items: its }, __keep: { date: d.date } };
  }, function (d) {
    return api('/api/maintenance', { body: d.body }).then(function (r) { return uploadFiles('maintenance', r.id, d.files).then(function () { return { msg: 'حُفظت صيانة ' + d.body.person_name + ' (' + d.body.items.length + ' بنود)', undo: function () { return api('/api/maintenance/' + r.id + '/archive', { body: { reason: 'تراجع فوري بعد الحفظ (خلال ١٠ ثوانٍ)' } }); } }; }); });
  }, draw);
};

QF.opex = function (m, t, pre, draw) {
  pre = pre || {};
  $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' + qField('cat', 'التصنيف', chips('cat', catOpts().map(function (k) { return [k, CATS[k]]; }), pre.cat || 'fuel'), 1, 'full') +
    qField('amount', 'المبلغ (ر.س)', qInp('amount', { num: 1, big: 1, first: 1, v: pre.amount || '', ph: '0' }), 1) + qField('date', 'التاريخ', qInp('date', { type: 'date', v: pre.date || today() }), 1) +
    qField('desc', 'البيان', qInp('desc', { list: 'dl-odesc', v: pre.desc || '' }), 1, 'full') + qField('veh', 'المركبة (اختياري)', qInp('veh', { list: 'dl-veh', v: pre.veh || '' })) + qField('emp', 'السائق / الموظف (اختياري)', qInp('emp', { list: 'dl-emp', v: pre.emp || '' })) +
    '<details class="more full"><summary>تفاصيل إضافية (اختياري)</summary><div class="frm">' + qField('pay', 'طريقة الدفع', payOpts(pre.pay)) + qField('ref', 'المرجع / رقم الفاتورة', qInp('ref', {})) + qField('notes', 'ملاحظات', qInp('notes', {}), 0, 'full') + '</div></details>' +
    '<div class="full">' + photoUI() + '</div></form>' + qButtons(t);
  qWire(m, t, function (root) {
    var d = readForm($('form', root)); if (!d.cat) return qErr(root, 'cat', 'اختر التصنيف'); var a = moneyOk(d.amount); if (!a) return qErr(root, 'amount', 'اكتب مبلغًا صحيحًا أكبر من صفر');
    if (!d.date) return qErr(root, 'date', 'التاريخ مطلوب'); if (!d.desc) return qErr(root, 'desc', 'البيان مطلوب');
    var v = findVeh(d.veh); if (d.veh && !v) return qErr(root, 'veh', 'اختر المركبة من القائمة أو اتركها فارغة'); var em = findEmp(d.emp); if (d.emp && !em) return qErr(root, 'emp', 'اختر الاسم من القائمة أو اتركه فارغًا');
    return { body: { date: d.date, category: d.cat, description: d.desc, amount_cents: a, vehicle_id: v ? v.id : '', employee_id: em ? em.id : '', payment_method: d.pay, reference: d.ref, notes: d.notes }, files: qFiles(root), __last: { cat: d.cat, amount: a, desc: d.desc, veh: d.veh, emp: d.emp, pay: d.pay }, __keep: { cat: d.cat, date: d.date } };
  }, function (d) {
    return api('/api/opex', { body: d.body }).then(function (r) { return uploadFiles('opex', r.id, d.files).then(function () { return { msg: 'حُفظ المصروف التشغيلي ' + d.body.amount_cents + ' ر.س', undo: function () { return api('/api/opex/' + r.id + '/archive', { body: { reason: 'تراجع فوري بعد الحفظ (خلال ١٠ ثوانٍ)' } }); } }; }); });
  }, draw);
};
QF.contact = function (m, t, pre, draw) {
  pre = pre || {};
  $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' + qField('person', 'اسم الشخص', qInp('person', { list: 'dl-person', v: pre.person || lastEmp() }), 1) + qField('date', 'التاريخ', qInp('date', { type: 'date', v: pre.date || today() }), 1) +
    qField('info', 'نوع المعلومة', chips('info', INFO.map(function (x) { return [x, x]; }), pre.info || 'عطل'), 0, 'full') + qField('desc', 'وصف مختصر', '<textarea class="inp" name="desc" maxlength="4000" placeholder="ماذا حدث؟"></textarea>', 1, 'full') +
    qField('veh', 'المركبة (اختياري)', qInp('veh', { list: 'dl-veh', v: pre.veh || '' })) + qField('phone', 'الجوال (اختياري)', '<input class="inp" name="phone" type="tel" inputmode="tel" dir="ltr">') + '<div class="full">' + photoUI() + '</div></form>' + qButtons(t);
  qWire(m, t, function (root) {
    var d = readForm($('form', root)); if (!d.person) return qErr(root, 'person', 'اسم الشخص مطلوب'); if (!d.desc) return qErr(root, 'desc', 'اكتب وصفًا مختصرًا');
    var em = findEmp(d.person); var v = findVeh(d.veh);
    return { body: { date: d.date || today(), person_name: d.person, info_type: d.info, description: d.desc, vehicle_id: v ? v.id : '', employee_id: em ? em.id : '', phone: normDigits(d.phone) }, files: qFiles(root), __emp: em ? em.id : '', __last: { person: d.person, info: d.info, veh: d.veh } };
  }, function (d) {
    return api('/api/contacts', { body: d.body }).then(function (r) { return uploadFiles('contacts', r.id, d.files).then(function () { return { msg: 'سُجّل البلاغ', undo: function () { return api('/api/contacts/' + r.id + '/archive', { body: { reason: 'تراجع فوري بعد الحفظ (خلال ١٠ ثوانٍ)' } }); } }; }); });
  }, draw);
};
QF.invoice = function (m, t, pre, draw) {
  pre = pre || {}; var rows = [{ count: '', price: '' }]; var prevLines = []; var monthLed = [];
  $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' + qField('emp', 'السائق', qInp('emp', { list: 'dl-emp', v: pre.emp || lastEmp() }), 1) + qField('month', 'الشهر', '<input class="inp" type="month" name="month" value="' + esc(pre.month || today().slice(0, 7)) + '">', 1) +
    '<div class="full"><div class="igrid igrid-h muted tiny"><span>عدد الفواتير</span><span></span><span>السعر (ر.س)</span><span>الإجمالي</span><span></span></div><div id="igr"></div><button type="button" class="btn sm" id="iga">' + IC.plus + 'سطر بسعر مختلف</button></div><div class="full" id="ipv"></div></form>' + qButtons(t);
  var root = $('#qbody', m);
  function line(r) { var c = parseInt(normDigits(r.count), 10), p = Number(normDigits(r.price)); return c > 0 && p > 0 ? Math.round(c * p * 100) : 0; }
  function drawG() { $('#igr', root).innerHTML = rows.map(function (r, i) { return '<div class="igrid"><input class="inp" inputmode="numeric" dir="ltr" data-i="' + i + '" data-f="count" value="' + esc(r.count) + '" placeholder="العدد" aria-label="عدد الفواتير"' + (i === 0 ? ' data-first' : '') + '><span class="x">×</span><input class="inp" inputmode="decimal" dir="ltr" data-i="' + i + '" data-f="price" value="' + esc(r.price) + '" placeholder="السعر" aria-label="السعر"><span class="num tot">' + (line(r) ? money(line(r)) : '—') + '</span><button type="button" class="ibtn" data-del="' + i + '" aria-label="حذف السطر">' + IC.x + '</button></div>'; }).join(''); preview(); }
  function preview() {
    var box = $('#ipv', root); if (!can(FIN)) { box.innerHTML = ''; return; }
    var lines = rows.map(function (r) { var c = parseInt(normDigits(r.count), 10), p = Number(normDigits(r.price)); return c > 0 && p > 0 ? { count: c, price_cents: Math.round(p * 100) } : null; }).filter(Boolean);
    var tt = ledgerTotals(monthLed); var c = netCalc(tt, lines, S.settings);
    box.innerHTML = '<div class="npv"><div><span>الإيراد</span><b class="num">' + money(c.rev) + '</b></div><div><span>حصة السائق ÷' + esc(c.sd) + '</span><b class="num">' + money(c.share) + '</b></div><div><span>ثلث الديزل</span><b class="num">' + money(c.dThird) + '</b></div><div><span>السلف</span><b class="num">' + money(tt.advance) + '</b></div><div><span>مصاريف أخرى</span><b class="num">' + money(tt.other) + '</b></div><div class="net"><span>الصافي</span><b><span class="num">' + money(Math.abs(c.net)) + '</span> ' + netWord(c.net) + '</b></div></div><div class="muted tiny">معاينة مباشرة للإدارة والمحاسب فقط — لا تظهر للسائق.</div>';
  }
  function loadMonth() {
    var em = findEmp($('[name=emp]', root).value); var mo = $('[name=month]', root).value; if (!em || !/^\d{4}-\d{2}$/.test(mo)) { monthLed = []; preview(); return; }
    Promise.all([api('/api/ledger-month' + qs({ employee_id: em.id, month: mo })), api('/api/ledger' + qs({ employee_id: em.id, from: mo + '-01', to: mo + '-31' }))]).then(function (r) {
      prevLines = r[0].lines || []; monthLed = r[1]; rows = prevLines.length ? prevLines.map(function (l) { return { count: String(l.count), price: centsToStr(l.price_cents) }; }) : [{ count: '', price: '' }]; drawG();
    }).catch(function (x) { toast(x.message, true); });
  }
  drawG(); loadMonth();
  root.addEventListener('change', function (e) { if (e.target.name === 'emp' || e.target.name === 'month') loadMonth(); });
  $('#igr', root).addEventListener('input', function (e) { var x = e.target; if (x.dataset.i === undefined) return; rows[+x.dataset.i][x.dataset.f] = x.value; var tot = x.parentNode.querySelector('.tot'); var l = line(rows[+x.dataset.i]); if (tot) tot.textContent = l ? money(l) : '—'; preview(); });
  $('#igr', root).addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (b) { rows.splice(+b.dataset.del, 1); if (!rows.length) rows.push({ count: '', price: '' }); drawG(); } });
  $('#iga', root).onclick = function () { rows.push({ count: '', price: '' }); drawG(); var i = $$('#igr input[data-f=count]', root); i[i.length - 1].focus(); };
  qWire(m, t, function (root) {
    var d = readForm($('form', root)); var em = findEmp(d.emp); if (!em) return qErr(root, 'emp', 'اختر السائق من القائمة'); if (!/^\d{4}-\d{2}$/.test(d.month)) return qErr(root, 'month', 'اختر الشهر');
    var bad = rows.some(function (r) { var c = normDigits(r.count).trim(), p = normDigits(r.price).trim(); return (c || p) && (!/^\d{1,6}$/.test(c) || !/^\d{1,9}(\.\d{1,2})?$/.test(p)); });
    if (bad) { $('#qer', m).textContent = 'كل سطر يحتاج عدد فواتير صحيحًا وسعرًا صحيحًا'; return false; }
    var lines = rows.map(function (r) { return { count: normDigits(r.count).trim(), price: normDigits(r.price).trim() }; }).filter(function (r) { return r.count || r.price; });
    return { employee_id: em.id, month: d.month, lines: lines, __emp: em.id, __last: { emp: d.emp }, __keep: { month: d.month } };
  }, function (d) {
    var old = (prevLines || []).map(function (l) { return { count: String(l.count), price: centsToStr(l.price_cents) || '0' }; });
    return api('/api/ledger-month', { method: 'PUT', body: { employee_id: d.employee_id, month: d.month, lines: d.lines } }).then(function () { return { msg: 'حُفظت فواتير ' + d.month + ' — ' + d.__last.emp, undo: function () { return api('/api/ledger-month', { method: 'PUT', body: { employee_id: d.employee_id, month: d.month, lines: old } }); } }; });
  }, draw);
};
// existing full maintenance form: autocomplete on the item names too
var _maintForm = maintForm;
maintForm = function (row, done) { loadSug().catch(function () {}).then(function () { _maintForm(row, done); setTimeout(function () { var mf = $('#mf'); if (!mf) return; mf.insertAdjacentHTML('beforeend', sugLists()); var il = $('#il'); if (il) { var fix = function () { $$('input[data-f=item]', il).forEach(function (i) { i.setAttribute('list', 'dl-items'); i.setAttribute('autocomplete', 'off'); }); }; fix(); new MutationObserver(fix).observe(il, { childList: true }); } }, 80); }); };

// ---------- restore from backup (admin): preview, then confirm; merge only ----------
function restoreUI() { return '<div class="rst"><h4 class="sub">استرجاع نسخة احتياطية</h4><p class="muted small" style="margin-top:0">يضيف فقط السجلات غير الموجودة. لا يستبدل أي سجل موجود، ولا يغيّر المستخدمين أو كلمات المرور أو الإعدادات. تظهر لك معاينة قبل التأكيد.</p><label class="btn">' + IC.clip + '<span>اختر ملف النسخة (JSON)</span><input type="file" id="rsf" accept="application/json,.json" hidden></label><div id="rsp"></div></div>'; }
var RST_AR = { employees: 'الموظفون', vehicles: 'المركبات', ledger: 'السلف والمصروفات', ledger_month: 'فواتير الأشهر', opex: 'المصروفات التشغيلية', maintenance: 'الصيانة', maintenance_items: 'بنود الصيانة', contacts: 'البلاغات', attachments: 'المرفقات (البيانات)', audit: 'سجل التعديلات' };
function rstTable(r) { return '<div class="tw"><table class="t rt"><thead><tr><th>الجدول</th><th>في النسخة</th><th>موجود ومطابق</th><th>سيُضاف</th><th>مختلف (لن يُستبدل)</th></tr></thead><tbody>' + Object.keys(r.tables).filter(function (k) { return r.tables[k].in_backup; }).map(function (k) { var x = r.tables[k]; return '<tr><td>' + (RST_AR[k] || k) + '</td><td class="num">' + x.in_backup + '</td><td class="num">' + x.identical + '</td><td class="num"><b>' + x.added + '</b></td><td class="num">' + (x.conflicts ? '<span class="badge y">' + x.conflicts + '</span>' : '0') + '</td></tr>'; }).join('') + '</tbody></table></div>'; }
function bindRestore() {
  var f = $('#rsf'); if (!f) return; var data = null;
  f.onchange = function () { var file = f.files[0]; if (!file) return; var rd = new FileReader(); rd.onload = function () { try { data = JSON.parse(rd.result); } catch (e) { $('#rsp').innerHTML = '<div class="err">الملف ليس JSON صالحًا</div>'; return; }
    $('#rsp').innerHTML = '<div class="empty sm">جاري المعاينة…</div>';
    api('/api/restore', { body: { data: data, apply: false } }).then(function (r) { $('#rsp').innerHTML = '<div class="note gray" style="margin:10px 0">نسخة بتاريخ <span class="num">' + esc((r.backup_exported_at || '').slice(0, 16).replace('T', ' ')) + '</span> — سيُضاف <b class="num">' + r.total_added + '</b> سجلًا' + (r.total_conflicts ? '، و<b class="num">' + r.total_conflicts + '</b> سجلًا مختلفًا سيبقى كما هو في النظام' : '') + '.</div>' + rstTable(r) + (r.total_added ? '<button class="btn pri" id="rsa" style="margin-top:10px">تأكيد الاسترجاع (إضافة ' + r.total_added + ' سجلًا)</button>' : '<div class="muted small" style="margin-top:8px">لا يوجد ما يُضاف — كل السجلات موجودة.</div>');
      var b = $('#rsa'); if (b) b.onclick = function () { if (!confirm('تأكيد إضافة ' + r.total_added + ' سجلًا من النسخة الاحتياطية؟ لن يُستبدل أي سجل موجود.')) return; b.disabled = true; api('/api/restore', { body: { data: data, apply: true } }).then(function (r2) { $('#rsp').innerHTML = '<div class="note" style="margin:10px 0">✓ تم الاسترجاع: أضيف <b class="num">' + r2.total_added + '</b> سجلًا. العملية مسجلة في سجل التعديلات.</div>' + rstTable(r2); S.lk = null; }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
    }).catch(function (x) { $('#rsp').innerHTML = '<div class="err">' + esc(x.message) + '</div>'; }); }; rd.readAsText(file); };
}

// ---------- users: active sessions per user ----------
var _userForm = userForm;
userForm = function (u) { _userForm(u); if (!u) return; var mb = $('#uf') && $('#uf').closest('.mbody'); if (!mb) return; mb.insertAdjacentHTML('beforeend', '<div class="sess"><h4 class="sub">الأجهزة المسجّل دخولها</h4><div id="sl" class="muted tiny">جاري التحميل…</div></div>');
  api('/api/users/' + u.id + '/sessions').then(function (rs) { $('#sl').innerHTML = rs.length ? '<div class="list">' + rs.map(function (s) { var ua = s.ua || ''; return '<div class="li"><div class="grow"><b>' + (/iPhone|iPad/.test(ua) ? 'آيفون' : /Android/.test(ua) ? 'أندرويد' : /Windows/.test(ua) ? 'ويندوز' : /Mac/.test(ua) ? 'ماك' : 'جهاز') + (s.current ? ' (هذا الجهاز)' : '') + '</b><div class="muted tiny">آخر نشاط ' + DT(s.last_seen || s.created_at) + ' · ' + (s.remember ? 'تذكرني' : 'جلسة مؤقتة') + '</div></div></div>'; }).join('') + '</div>' + (rs.some(function (s) { return !s.current; }) ? '<button class="btn sm dng" id="sx" style="margin-top:8px">تسجيل الخروج من كل الأجهزة الأخرى</button>' : '') : 'لا توجد جلسات نشطة';
    var b = $('#sx'); if (b) b.onclick = function () { api('/api/users/' + u.id + '/sessions', { method: 'DELETE' }).then(function (r) { toast('تم إنهاء ' + r.ended + ' جلسة'); $('#sl').textContent = 'تم'; }).catch(function (x) { toast(x.message, true); }); };
  }).catch(function (x) { $('#sl').textContent = x.message; });
};

// ---------- driver view: his own entries, documents and alerts — no rule, no breakdown; الصافي only if the admin allows ----------
ROUTES.me = function () {
  loading();
  api('/api/me').then(function (d) {
    var e = d.employee;
    if (!e) return setView('<div class="card"><div class="empty">حسابك غير مرتبط بسجل موظف. تواصل مع الإدارة.</div></div>');
    var vs = d.vehicles || []; var lim = +d.settings.expiry_days || 30; var alerts = [];
    vs.forEach(function (v) { docRows(v).forEach(function (r) { if (r.days <= lim) alerts.push(r); }); }); empDocRows(e).forEach(function (r) { if (r.days <= lim) alerts.push(r); }); alerts.sort(function (a, b) { return a.days - b.days; });
    var led = d.ledger; var month = today().slice(0, 7); var net = (d.net_by_month || []).find(function (x) { return x.month === month; });
    var cols = [{ l: 'التاريخ', v: function (x) { return D(x.date); } }, { l: 'النوع', v: function (x) { return '<span class="t-' + x.type + '">' + LT[x.type] + '</span>' + (x.voided ? ' <span class="badge r">ملغى</span>' : ''); } },
      { l: 'البيان', cls: 'desc', v: function (x) { return esc(x.description); } }, { l: 'المبلغ', v: function (x) { return '<b>' + M(x.amount_cents) + '</b>'; } },
      { l: 'التوقيع', v: function (x) { return x.sig_id ? sigCell(x, 30) : x.voided ? '' : (x.sig_cleared_at ? '<span class="badge y">يحتاج توقيع جديد</span> ' : '') + '<button class="btn sm pri" data-act="lsign" data-id="' + x.id + '">' + IC.sign + 'وقّع</button>'; } }, { l: 'ملاحظات', v: function (x) { return esc(x.notes || ''); } }];
    S.myLedger = (led || []).map(function (x) { return Object.assign({ employee_name: e.full_name }, x); });
    var docs = empDocRows(e);
    var html = '<div class="ph"><h1>أهلًا ' + esc(e.full_name) + '<small>' + esc(e.job_title || '') + '</small></h1>' + (led ? '<div class="bar"><button class="btn" id="dpr">' + IC.print + 'طباعة سجلي</button></div>' : '') + '</div>' +
      (alerts.length ? '<div class="card alert-card"><h3>' + IC.bell + 'تنبيهات</h3><div class="list">' + alerts.map(function (r) { return '<div class="li"><div class="grow"><b>' + esc(r.doc) + '</b><div class="muted tiny">' + esc(r.v.id_emp ? 'وثيقتي' : vehLabel(r.v)) + ' · ' + D(r.date) + '</div></div>' + expBadge(r.days) + '</div>'; }).join('') + '</div></div>' : '') +
      (net ? '<div class="card stat br"><div class="k">صافي هذا الشهر</div><div class="v">' + money(Math.abs(net.net_cents)) + ' <small>' + netWord(net.net_cents) + '</small></div></div>' : '') +
      '<div class="grid g2"><div class="card"><h3>' + IC.users + 'بياناتي</h3><dl class="kv"><dt>الرقم الوظيفي</dt><dd class="num">' + esc(e.emp_no || '—') + '</dd><dt>الجوال</dt><dd class="num">' + esc(e.phone || '—') + '</dd><dt>الحالة</dt><dd>' + esc(e.status || '—') + '</dd>' +
      docs.map(function (r) { return '<dt>' + esc(r.doc) + '</dt><dd>' + D(r.date) + ' ' + (r.days <= lim ? expBadge(r.days) : '') + '</dd>'; }).join('') + '</dl></div>' +
      '<div class="card"><h3>' + IC.truck + 'مركبتي</h3>' + (vs.length ? vs.map(function (v) { return '<dl class="kv" style="margin-bottom:10px"><dt>المركبة</dt><dd>' + esc(vehLabel(v)) + '</dd><dt>المصنع / الموديل</dt><dd>' + esc([v.make, v.model, v.year].filter(Boolean).join(' ') || '—') + '</dd>' + docRows(v).map(function (r) { return '<dt>' + esc(r.doc) + '</dt><dd>' + D(r.date) + ' ' + (r.days <= lim ? expBadge(r.days) : '') + '</dd>'; }).join('') + '</dl>'; }).join('') : '<div class="empty sm">لا توجد مركبة مرتبطة</div>') + '</div></div>' +
      (led ? '<div class="card"><h3>' + IC.ledger + 'سجلي من السلف والمصروفات</h3>' + totalsHTML(ledgerTotals(led)) + '<div style="margin-top:12px">' + table(cols, led.slice().reverse(), { rowcls: function (x) { return x.voided ? 'void' : ''; } }) + '</div></div>' : '') +
      '<div class="card"><h3>' + IC.wrench + 'سجل الصيانة الخاص بي</h3>' + ((d.maintenance || []).length ? d.maintenance.map(maintCard).join('').replace(/data-act="mopen"/g, '') : '<div class="empty sm">لا توجد سجلات</div>') + '</div>' +
      '<div class="card"><h3>' + IC.msg + 'إرسال ملاحظة للإدارة (اختياري)</h3><textarea class="inp" id="nt" maxlength="2000" placeholder="اكتب ملاحظتك…"></textarea><button class="btn pri" id="ns" style="margin-top:10px">إرسال</button>' + ((d.notes || []).length ? '<h4 class="sub">ملاحظاتي السابقة</h4><div class="list">' + d.notes.map(function (n) { return '<div class="li"><div class="grow">' + esc(n.description) + '</div>' + D(n.date) + '</div>'; }).join('') + '</div>' : '') + '</div>';
    setView(html);
    $('#ns').onclick = function () { var v = $('#nt').value.trim(); if (!v) return toast('اكتب الملاحظة', true); var b = this; b.disabled = true; api('/api/me/note', { body: { body: v } }).then(function () { toast('تم إرسال الملاحظة'); ROUTES.me(); }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
    var pb = $('#dpr'); if (pb) pb.onclick = function () {
      var rows = led.filter(function (x) { return !x.voided; }); var tt = ledgerTotals(rows);
      var pcols = [{ l: '#', w: '6%', v: function (x, i) { return '<span class="num">' + (i + 1) + '</span>'; } }, { l: 'التاريخ', w: '13%', v: function (x) { return D(x.date); } }, { l: 'النوع', w: '10%', v: function (x) { return LT[x.type]; } }, { l: 'البيان', v: function (x) { return esc(x.description); } }, { l: 'المبلغ', w: '14%', v: function (x) { return M(x.amount_cents); } }, { l: 'التوقيع', w: '14%', v: function (x) { return x.sig_id ? '<img class="sigp" src="/api/files/' + x.sig_id + '" alt="">' : ''; } }, { l: 'ملاحظات', w: '16%', v: function (x) { return esc(x.notes || ''); } }];
      printDoc('سجل السلف والمصروفات', esc(e.full_name) + (e.emp_no ? ' · الرقم الوظيفي <span class="num">' + esc(e.emp_no) + '</span>' : ''), ptable(pcols, rows) + '<div class="pr-sum"><div class="pr-sum-3"><div><span>إجمالي السلف</span><b class="num">' + money(tt.advance) + '</b></div><div><span>إجمالي المصروفات</span><b class="num">' + money(tt.expense) + '</b></div>' + (net ? '<div><span>صافي هذا الشهر</span><b><span class="num">' + money(Math.abs(net.net_cents)) + '</span> ' + netWord(net.net_cents) + '</b></div>' : '<div><span>عدد القيود</span><b class="num">' + rows.length + '</b></div>') + '</div></div>');
    };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};

// deep links from search / notifications
var _rOpex = ROUTES.opex; ROUTES.opex = function (p, q) { _rOpex(p, q); if (q && q.open) setTimeout(function () { opexDetail(+q.open, function () { if (GF_RELOAD) GF_RELOAD(); }); }, 450); };
var _rCon = ROUTES.contacts; ROUTES.contacts = function (p, q) { _rCon(p, q); if (q && q.open) api('/api/contacts/' + (+q.open)).then(function (row) { conForm(row, function () { if (GF_RELOAD) GF_RELOAD(); }); }).catch(function (x) { toast(x.message, true); }); };
function emptyAdd(label) { return '<div class="empty big">' + IC.box + '<b>لا توجد سجلات</b><span class="muted small">' + (S.gf.emp || S.gf.from || S.gf.to ? 'جرّب إلغاء فلتر السائق أو الفترة' : 'ابدأ بإضافة أول سجل') + '</span><button class="btn pri big" data-act="emptyadd">' + IC.plus + esc(label || 'إضافة') + '</button></div>'; }
ACT.emptyadd = function () { var b = $('#addb'); if (b) b.click(); };


// =====================================================================
// v1.2 — send the account by WhatsApp (single-use activation link, no password in the message),
// temporary password changed at first login, illustrated help page (/help)
// =====================================================================
IC.wa = svgI('<path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.2 8.6c.2-.5.6-.6.9-.4l.9 1.6c.1.3 0 .6-.3.9l-.4.4c.4 1 1.3 1.9 2.4 2.4l.4-.4c.3-.3.6-.4.9-.3l1.6.9c.2.3.1.7-.4.9-1 .6-2.3.4-3.6-.4a8.6 8.6 0 0 1-2.7-2.7c-.8-1.3-1-2.6-.4-3.6z"/>');
IC.help = svgI('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6"/><path d="M12 17.2v.1"/>', 1.8);
IC.copy = svgI('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>');
NAV_G.push(['المساعدة', [['#help', 'الشرح المصوّر', 'help', ['admin', 'accountant', 'driver', 'maintenance']]]]);
NAV.push(['#help', 'الشرح المصوّر', 'help', ['admin', 'accountant', 'driver', 'maintenance']]);
ROUTES.help = function () { location.href = '/help' + (S.user && S.user.role === 'driver' ? '#driver' : '#staff'); };

// 05xxxxxxxx → 9665xxxxxxxx (wa.me wants the international number, digits only)
function toDigits(s) { return String(s || '').replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); }).replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x6F0); }).replace(/\D/g, ''); }
function waNumber(p) {
  var d = toDigits(p); if (!d) return '';
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (/^05\d{8}$/.test(d)) return '966' + d.slice(1);
  if (/^5\d{8}$/.test(d)) return '966' + d;
  if (/^9660?5\d{8}$/.test(d)) return '966' + d.replace(/^9660?/, '');
  return d.length >= 8 && d.length <= 15 ? d : '';
}
var ROLE_MSG = { driver: 'سائق', accountant: 'محاسب', maintenance: 'مسؤول صيانة', admin: 'إدارة' };
function waMessage(u, link) {
  var L = [
    'السلام عليكم ' + u.name + ' 👋',
    'تم إنشاء حسابك في نظام «بوابة الآليات المتحدة».',
    'اسم المستخدم: ' + u.username,
    'الصلاحية: ' + (ROLE_MSG[u.role] || u.role),
    '',
    '١. افتح الرابط وحدد كلمة مرورك: ' + link,
    '٢. احفظ كلمة المرور لما يطلبها الجوال',
    '٣. اضغط «ثبّت التطبيق» عشان يصير على شاشتك'
  ];
  if (u.role === 'driver') L.push('', 'من التطبيق تشوف سلفك ومصاريفك ووثائقك وتنبيهاتك، وترسل ملاحظة للإدارة.');
  L.push('', 'الشرح المصوّر: ' + location.origin + '/help', 'الرابط صالح ٧ أيام ولمرة واحدة.');
  return L.join('\n');
}
function waURL(phone, text) { var n = waNumber(phone); return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text); }
function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
  return new Promise(function (res, rej) { var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); } ta.remove(); });
}
function userPhone(u) { if (u.phone) return u.phone; if (u.employee_phone) return u.employee_phone; var e = u.employee_id && S.lk && S.lk.employees.find(function (x) { return x.id == u.employee_id; }); return e && e.phone || ''; }
// the share sheet: shown right after a user is created, and from «إعادة إرسال» on the users list
function waShare(u, act, created) {
  var link = location.origin + '/activate?t=' + act.token;
  var text = waMessage(u, link); var phone = userPhone(u); var num = waNumber(phone);
  var m = modal(created ? 'تم إنشاء الحساب ✓' : 'رابط تفعيل جديد ✓',
    '<div class="wa-share">' +
    '<div class="wa-who"><span class="av">' + esc((u.name || '?').trim().charAt(0)) + '</span><div><b>' + esc(u.name) + '</b><div class="muted small"><span class="ltr">' + esc(u.username) + '</span> · ' + esc(ROLES[u.role]) + '</div></div></div>' +
    (created && u.temp ? '<div class="note gray small">كلمة المرور المؤقتة اللي كتبتها يغيّرها الموظف عند أول دخول. الرسالة ما فيها كلمة المرور.</div>' : '') +
    '<a class="btn wa big" id="wab" href="' + esc(waURL(phone, text)) + '" target="_blank" rel="noopener">📲 إرسال الحساب عبر واتساب</a>' +
    '<div class="muted tiny wa-to">' + (num ? 'إلى <span class="num">+' + esc(num) + '</span>' : 'لا يوجد رقم جوال لهذا المستخدم — اختر المحادثة في واتساب أو انسخ الرسالة') + '</div>' +
    '<div class="wa-btns"><button type="button" class="btn" id="wac">' + IC.copy + 'نسخ الرسالة</button><button type="button" class="btn ghost" id="wal">' + IC.copy + 'نسخ الرابط فقط</button></div>' +
    '<div class="wa-prev" aria-label="نص الرسالة"><div class="wa-bub">' + esc(text).replace(/(https?:\/\/[^\s<]+)/g, '<bdi dir="ltr" class="wa-url">$1</bdi>').replace(/\n/g, '<br>') + '</div></div>' +
    '<p class="muted tiny">🔒 الرسالة ما فيها كلمة مرور. الموظف يحددها بنفسه من الرابط. الرابط صالح ٧ أيام ولمرة واحدة، وإرسال رابط جديد يلغي القديم.</p>' +
    '</div><div class="mf"><button class="btn ghost" data-close>إغلاق</button></div>', { nofocus: true });
  $('#wac', m).onclick = function () { copyText(text).then(function () { toast('تم نسخ الرسالة ✓'); }, function () { toast('ما قدرت أنسخ — حدّد النص يدويًا', true); }); };
  $('#wal', m).onclick = function () { copyText(link).then(function () { toast('تم نسخ الرابط ✓'); }, function () { toast('ما قدرت أنسخ', true); }); };
  return m;
}
ACT.uwa = function (a) {
  var id = +a.getAttribute('data-id'); var u = (S.users || []).find(function (x) { return x.id === id; }); if (!u) return;
  var m = modal('إعادة إرسال الحساب', '<p>سيُنشأ رابط تفعيل جديد لـ <b>' + esc(u.name) + '</b> صالح ٧ أيام، و<b>يُلغى أي رابط سابق</b> لم يُستخدم.</p>' + (u.last_login ? '<p class="muted small">هذا المستخدم دخل قبل كذا؛ لو فتح الرابط الجديد يحدد كلمة مرور جديدة.</p>' : '') + '<div class="err" id="ver"></div><div class="mf"><button class="btn pri" id="vok">إنشاء الرابط</button><button class="btn ghost" data-close>إلغاء</button></div>');
  $('#vok', m).onclick = function () { var b = this; b.disabled = true; api('/api/users/' + id + '/activation', { method: 'POST', body: {} }).then(function (act) { m.close(); waShare(u, act, false); ROUTES.users(); }).catch(function (x) { $('#ver', m).textContent = x.message; b.disabled = false; }); };
};
function actBadge(u) {
  if (!u.active) return '';
  if (u.must_change) return ' <span class="badge y">كلمة مرور مؤقتة</span>';
  if (!u.last_login && u.act_open) return ' <span class="badge y">بانتظار التفعيل</span>';
  if (!u.last_login && u.act_sent_at && !u.act_used_at) return ' <span class="badge r">انتهى رابط التفعيل</span>';
  return '';
}
ROUTES.users = function () {
  loading();
  Promise.all([api('/api/users'), lookup(true)]).then(function (r) {
    var us = r[0]; S.users = us;
    var cols = [{ l: 'الاسم', cls: 'ttl', v: function (u) { return esc(u.name) + (u.active ? '' : ' <span class="badge r">موقوف</span>') + actBadge(u); } }, { l: 'اسم المستخدم', v: function (u) { return '<span class="ltr">' + esc(u.username) + '</span>'; } }, { l: 'الدور', v: function (u) { return '<span class="badge b">' + esc(ROLES[u.role]) + '</span>'; } }, { l: 'الموظف المرتبط', v: function (u) { return esc(u.employee_name || ''); } }, { l: 'آخر دخول', v: function (u) { return DT(u.last_login) || '<span class="muted">—</span>'; } },
      { l: 'واتساب', v: function (u) { return u.active && u.id !== S.user.id ? '<button type="button" class="btn sm wa" data-act="uwa" data-id="' + u.id + '" title="رابط تفعيل جديد وإرساله عبر واتساب">' + IC.wa + '<span>إعادة إرسال</span></button>' : ''; } }];
    setView('<div class="ph"><h1>المستخدمون والصلاحيات<small>الصلاحيات تُطبّق في الخادم، وليس في الواجهة فقط</small></h1><div class="bar"><a class="btn ghost" href="/help#staff">' + IC.help + 'الشرح المصوّر</a><button class="btn pri" id="nu">' + IC.plus + 'مستخدم جديد</button></div></div>' +
      '<div class="note gray small" style="margin-bottom:14px">📲 بعد إنشاء الحساب يطلع زر «إرسال الحساب عبر واتساب»: رسالة جاهزة فيها اسم المستخدم ورابط تفعيل يحدد منه الموظف كلمة مروره بنفسه (بدون إرسال كلمة المرور).</div>' +
      '<div class="card">' + table(cols, us, { click: 'usr' }) + '</div>' +
      '<div class="card"><h3>الأدوار</h3><dl class="kv"><dt>الإدارة</dt><dd>كل الأقسام، المستخدمون، سجل التعديلات، الإعدادات والنسخ الاحتياطي.</dd><dt>محاسب</dt><dd>الموظفون، المركبات، السلف والمصروفات، المصروفات التشغيلية، البلاغات، الصيانة، التقارير والتصدير.</dd><dt>مسؤول صيانة</dt><dd>إضافة سجلات الصيانة والبحث فيها وطباعتها، وتعديل ما أدخله فقط.</dd><dt>سائق</dt><dd>بياناته ومركبته وسجله الشخصي (حسب الإعدادات) وتنبيهاته وملاحظة اختيارية — لا يرى سجلات غيره.</dd></dl></div>');
    $('#nu').onclick = function () { userForm(null); };
    ACT.usr = function (a) { userForm(us.find(function (u) { return u.id == a.getAttribute('data-id'); })); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};
userForm = function (u) {
  var emps = S.lk.employees.filter(function (e) { return !e.archived; }).map(function (e) { return [e.id, e.full_name + (e.emp_no ? ' (' + e.emp_no + ')' : '')]; });
  var fields = [{ k: 'name', l: 'الاسم', req: 1 }, { k: 'username', l: 'اسم المستخدم', req: 1, ac: 'off', help: 'بالإنجليزي أو العربي بدون مسافات، مثل: ahmed' }, { k: 'role', l: 'الدور', t: 'select', req: 1, opts: Object.keys(ROLES).map(function (k) { return [k, ROLES[k]]; }) },
    { k: 'employee_id', l: 'سجل الموظف المرتبط', t: 'select', opts: emps, help: 'إلزامي لحساب السائق' },
    { k: 'phone', l: 'جوال الواتساب', t: 'phone', ph: '05xxxxxxxx', help: 'اختياري — يُؤخذ من سجل الموظف إذا تُرك فارغًا' },
    { k: 'password', l: u ? 'كلمة مرور مؤقتة جديدة (اختياري)' : 'كلمة مرور مؤقتة (اختياري)', t: 'password', ac: 'new-password', help: u ? 'اتركها فارغة دون تغيير. لو كتبتها يغيّرها المستخدم عند أول دخول' : 'اتركها فارغة (مستحسن): الموظف يحدد كلمة مروره من رابط التفعيل. لو كتبتها يغيّرها عند أول دخول' }];
  var m = modal(u ? 'تعديل مستخدم' : 'مستخدم جديد', '<form class="frm" id="uf">' + formHTML(fields, u || { role: 'driver' }) + (u ? '<label class="chk full"><input type="checkbox" name="active"' + (u.active ? ' checked' : '') + '> الحساب نشط</label>' : '') + '</form><div class="err" id="uer"></div><div class="mf"><button class="btn pri" id="usv">' + (u ? 'حفظ' : 'إنشاء الحساب') + '</button>' + (u && u.active && u.id !== S.user.id ? '<button class="btn wa" type="button" data-act="uwa" data-id="' + u.id + '" data-close>' + IC.wa + 'إعادة إرسال عبر واتساب</button>' : '') + '<button class="btn ghost" data-close>إلغاء</button></div>');
  if (u) $('[name=username]', m).readOnly = true;
  var es = $('[name=employee_id]', m), ph = $('[name=phone]', m), nm = $('[name=name]', m);
  es.addEventListener('change', function () { var e = S.lk.employees.find(function (x) { return x.id == es.value; }); if (e) { if (!ph.value && e.phone) ph.placeholder = e.phone + ' (من سجل الموظف)'; if (!nm.value) nm.value = e.full_name; } });
  $('#usv', m).onclick = function () {
    var d = readForm($('#uf', m)); var er = $('#uer', m);
    if (d.role === 'driver' && !d.employee_id) return er.textContent = 'اربط حساب السائق بسجل موظف';
    if (d.password && d.password.length < 8) return er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف';
    var body = u ? { name: d.name, role: d.role, employee_id: d.employee_id || null, active: d.active, phone: d.phone || null } : { name: d.name, username: d.username, role: d.role, employee_id: d.employee_id || null, phone: d.phone || null, password: d.password || undefined };
    if (u && d.password) body.password = d.password;
    var b = this; b.disabled = true;
    api('/api/users' + (u ? '/' + u.id : ''), { method: u ? 'PUT' : 'POST', body: body }).then(function (res) {
      m.close(); toast(u ? 'تم الحفظ' : 'تم إنشاء الحساب ✓'); ROUTES.users();
      if (!u && res.activation) { var e = d.employee_id && S.lk.employees.find(function (x) { return x.id == d.employee_id; }); waShare({ id: res.id, name: d.name, username: d.username, role: d.role, employee_id: d.employee_id, phone: d.phone || '', employee_phone: e ? e.phone : '', temp: !!d.password }, res.activation, true); }
    }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
  };
};

// a temporary password set by the admin must be changed at first login (the server refuses everything else until then)
function viewForcePw() {
  authCard('<p style="text-align:center;margin:0 0 14px">أهلًا <b>' + esc(S.user.name) + '</b> 👋<br><span class="muted small">كلمة المرور الحالية مؤقتة من الإدارة. اختر كلمة مرور خاصة فيك.</span></p>' +
    '<form id="cpf" method="post" action="/api/me/password" autocomplete="on"><input type="text" name="username" autocomplete="username" value="' + esc(S.user.username) + '" readonly class="inp ltr" style="text-align:center" aria-label="اسم المستخدم">' +
    '<label class="f"><span>كلمة المرور الجديدة</span><input class="inp" id="np1" name="new-password" type="password" autocomplete="new-password" minlength="8" required></label>' +
    '<label class="f"><span>أعد كتابتها</span><input class="inp" id="np2" type="password" autocomplete="new-password" minlength="8" required></label>' +
    '<span class="help muted tiny">٨ أحرف على الأقل. احفظها لما يطلبها الجوال.</span>' +
    '<div class="err" id="er"></div><button class="btn pri big" type="submit" id="cpb">حفظ والدخول</button></form><p style="text-align:center;margin:12px 0 0"><button class="btn sm ghost" data-act="logout">خروج</button></p>');
  $('#cpf').onsubmit = function (e) {
    e.preventDefault(); var a = $('#np1').value, b2 = $('#np2').value, er = $('#er');
    if (a.length < 8) return er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف';
    if (a !== b2) return er.textContent = 'الكلمتان غير متطابقتين';
    var b = $('#cpb'); b.disabled = true;
    api('/api/me/password', { body: { new_password: a } }).then(function () {
      if (window.PasswordCredential && navigator.credentials && navigator.credentials.store) { try { navigator.credentials.store(new PasswordCredential({ id: S.user.username, password: a, name: S.user.name })).catch(function () {}); } catch (x) {} }
      toast('تم حفظ كلمة المرور ✓'); return boot(true);
    }).catch(function (x) { er.textContent = x.message; b.disabled = false; });
  };
}
var _render12 = render;
render = function () { if (S.user && S.user.must_change) return viewForcePw(); return _render12(); };
window.removeEventListener('hashchange', _render12); window.addEventListener('hashchange', function () { render(); });

document.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-nosubmit')) e.preventDefault(); });
boot(); swSetup();
