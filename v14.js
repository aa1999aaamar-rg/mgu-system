/* MGU v1.4 — النقليات والعملاء، القيود اليومية ودليل الحسابات وميزان المراجعة، لوحة الشهر الذكية، إضافة سريعة للنقلات، تنزيل إكسل (١٣ ورقة) */
'use strict';
APP_VERSION = '1.4';
CL.unshift(['1.4', '٣ نوفمبر ٢٠٢٦', [
  'زر «تنزيل إكسل»: ملف نظام النقليات نفسه (١٣ ورقة بنفس التصميم والمعادلات) معبّأ تلقائيًا ببيانات التطبيق لأي شهر أو لكل البيانات.',
  'شاشة «النقليات والرحلات»: كل نقلة بتاريخها ورقم فاتورتها والسائق والمعدة والعميل ومن/إلى والسعر وحالة الدفع، وتدخل تلقائيًا في كشف السائق (÷٣).',
  'شاشة «العملاء» مع عدد النقلات والمبالغ غير المدفوعة لكل عميل.',
  'شاشة «الديزل» باللترات والمحطة ورقم الإيصال.',
  '«القيود اليومية» مدين/دائن مع فحص التوازن، و«دليل الحسابات» (٥٠ حسابًا جاهزًا) و«ميزان المراجعة».',
  'قيد تلقائي مع كل نقلة وديزل وسلفة ومصروف (يظهر بعلامة «تلقائي»، ويمكن إيقافه من الإعدادات).',
  'لوحة الشهر: الإيراد، النقلات، الديزل، المصاريف، السلف، صافي مستحقات السائقين، الربح التقديري، مع تنبيهات الوثائق والنقلات غير المدفوعة.',
  '«+ إضافة سريعة» للنقلة: تتذكر آخر سائق ومعدة وعميل، وتقترح السعر حسب العميل والمسار.',
  'حقول جديدة: جنسية السائق، رقم الهيكل وحالة المعدة، اللترات والمحطة ورقم الإيصال، والمعتمِد للسلفة.'
]]);
var PAYST = { unpaid: ['غير مدفوعة', 'r'], paid: ['مدفوعة', 'g'], partial: ['مدفوعة جزئيًا', 'y'] };
var EXPCAT14 = { maintenance: 'صيانة وإصلاح', tires: 'إطارات', insurance: 'تأمين', salaries: 'رواتب وأجور', vehicles: 'استمارة وفحص دوري', admin: 'نثريات', other: 'أخرى', fuel: 'أخرى' };
IC.route = svgI('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>');
IC.book = svgI('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>');
IC.scale = svgI('<path d="M12 4v16M5 20h14M6 8h12"/><path d="M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z"/>');
IC.client = svgI('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-2.5-5"/>');
if (!IC.xls) IC.xls = IC.dl;

// ---------- navigation ----------
(function () {
  function addTo(group, items, front) { var g = NAV_G.find(function (x) { return x[0] === group; }); if (!g) { g = [group, []]; NAV_G.splice(1, 0, g); } items.forEach(function (it) { if (front) g[1].unshift(it); else g[1].push(it); }); }
  NAV_G.splice(1, 0, ['النقليات', [['#trips', 'النقليات والرحلات', 'route', FIN], ['#customers', 'العملاء', 'client', FIN], ['#diesel', 'الديزل', 'fuel', FIN]]]);
  addTo('المالية', [['#journal', 'القيود اليومية', 'book', FIN], ['#accounts', 'دليل الحسابات والميزان', 'scale', FIN]]);
  addTo('التقارير', [['#export', 'تنزيل إكسل', 'xls', FIN]], true);
  NAV.splice(1, 0, ['#trips', 'النقليات والرحلات', 'route', FIN], ['#customers', 'العملاء', 'client', FIN], ['#diesel', 'الديزل', 'fuel', FIN], ['#journal', 'القيود اليومية', 'book', FIN], ['#accounts', 'دليل الحسابات والميزان', 'scale', FIN], ['#export', 'تنزيل إكسل', 'xls', FIN]);
  GF_MAP.trips = { emp: 'employee_id', dates: 1 };
  QA_T.unshift(['trip', 'نقلة', 'route', FIN]);
  ENT_AR.trips = 'النقليات'; ENT_AR.customers = 'العملاء'; ENT_AR.journal = 'القيود اليومية'; ENT_AR.accounts = 'دليل الحسابات';
  Object.assign(FL, { nationality: 'الجنسية', chassis_no: 'رقم الهيكل', veh_status: 'حالة المعدة', liters: 'اللترات', station: 'المحطة', receipt_no: 'رقم الإيصال', approved_by: 'المعتمِد', invoice_no: 'رقم الفاتورة', customer_id: 'العميل', from_place: 'من', to_place: 'إلى', equipment: 'المعدة المنقولة', price_cents: 'السعر', pay_status: 'حالة الدفع', name: 'الاسم', city: 'المدينة', vat_no: 'الرقم الضريبي', contact_person: 'الشخص المسؤول', default_price_cents: 'السعر المعتاد' });
})();

// ---------- extra fields on existing forms ----------
(function () {
  var _vf = VEH_F; VEH_F = function () { var f = _vf.apply(this, arguments); var i = f.findIndex(function (x) { return x.k === 'notes'; }); var add = [{ k: 'chassis_no', l: 'رقم الهيكل', t: 'text' }, { k: 'veh_status', l: 'حالة المعدة', t: 'select', opts: ['تعمل', 'في الصيانة', 'متوقفة', 'مباعة'] }]; if (i < 0) f.push.apply(f, add); else f.splice.apply(f, [i, 0].concat(add)); return f; };
  var _ef = EMP_F; EMP_F = function () { var f = _ef.apply(this, arguments); var i = f.findIndex(function (x) { return x.k === 'phone'; }); f.splice(i < 0 ? f.length : i + 1, 0, { k: 'nationality', l: 'الجنسية', t: 'text', dl: ['سعودي', 'هندي', 'باكستاني', 'بنغلاديشي', 'مصري', 'يمني', 'سوداني', 'نيبالي', 'فلبيني'] }); return f; };
})();

// ---------- trips feed the monthly statement (lines from «النقليات» are added automatically and are never saved twice) ----------
var LM_TRIPS = {};
(function () {
  var _api = api;
  api = function (path, opts) {
    opts = opts || {};
    var isLM = typeof path === 'string' && path.indexOf('/api/ledger-month') === 0;
    if (isLM && (opts.method || 'GET') === 'PUT' && opts.body && Array.isArray(opts.body.lines)) {
      var tl = (LM_TRIPS[opts.body.employee_id + '|' + opts.body.month] || []).map(function (x) { return x.count + '|' + x.price_cents; });
      opts.body.lines = opts.body.lines.filter(function (l) { var c = parseInt(l.count, 10), p = Math.round(parseFloat(l.price !== undefined ? l.price : (l.price_cents || 0) / 100) * 100); var k = c + '|' + p; var i = tl.indexOf(k); if (i >= 0) { tl.splice(i, 1); return false; } return true; });
    }
    if (path === '/api/ledger' && opts.body && opts.body.category === 'fuel' && !opts.method) {
      var qb = document.querySelector('#qbody'); if (qb) { var li = qb.querySelector('[name=liters14]'), stn = qb.querySelector('[name=station14]'), veh = qb.querySelector('[name=veh14]'); if (li && li.value) opts.body.liters = normDigits(li.value); if (stn && stn.value) opts.body.station = stn.value; if (veh && veh.value) { var v = findVeh(veh.value); if (v) opts.body.vehicle_id = v.id; } }
    }
    return _api(path, opts).then(function (r) {
      if (isLM && (opts.method || 'GET') === 'GET' && r && Array.isArray(r.trip_lines)) {
        LM_TRIPS[r.employee_id + '|' + r.month] = r.trip_lines;
        r.lines = (r.lines || []).concat(r.trip_lines.map(function (x) { return { count: x.count, price_cents: x.price_cents, _trip: 1 }; }));
      }
      return r;
    });
  };
})();
// diesel quick form: litres, station, vehicle
(function () {
  var _ql = QF.ledger; QF.ledger = function (m, t, pre, draw) { _ql(m, t, pre, draw); if (t !== 'diesel') return; var d = $('#qbody details .frm', m); if (!d) return; var e = findEmp((pre && pre.emp) || lastEmp()); var v0 = e && e.vehicle_id ? (S.lk.vehicles.find(function (v) { return v.id === e.vehicle_id; }) || null) : null;
    d.insertAdjacentHTML('afterbegin', qField('liters14', 'اللترات', qInp('liters14', { num: 1, ph: '0' })) + qField('station14', 'المحطة', qInp('station14', { ph: 'اسم المحطة' })) + qField('veh14', 'المعدة / المركبة', qInp('veh14', { list: 'dl-veh', v: v0 ? vehText(v0) : '' }), 0, 'full')); };
})();

// ---------- small helpers ----------
var LK14 = null;
function lookup14(force) { if (LK14 && !force) return Promise.resolve(LK14); return Promise.all([api('/api/lookup14'), lookup(force)]).then(function (r) { LK14 = r[0]; return LK14; }); }
function custByName(n) { n = (n || '').trim(); return LK14 && LK14.customers.find(function (c) { return c.name === n; }); }
function custName(id) { var c = LK14 && LK14.customers.find(function (x) { return x.id == id; }); return c ? c.name : ''; }
function vlab14(v) { return v ? (v.plate || v.internal_no || '') : ''; }
function payBadge(s) { var p = PAYST[s || 'unpaid'] || PAYST.unpaid; return '<span class="badge ' + p[1] + '">' + p[0] + '</span>'; }
function sar(c) { return M(c) + ' <small class="muted">ر.س</small>'; }
function moCur() { return today().slice(0, 7); }
function moList(n) { var out = []; var y = +today().slice(0, 4), m = +today().slice(5, 7); for (var i = 0; i < n; i++) { out.push(y + '-' + String(m).padStart(2, '0')); m--; if (m < 1) { m = 12; y--; } } return out; }
function moOpts(sel, withAll) { return (withAll ? '<option value="all"' + (sel === 'all' ? ' selected' : '') + '>كل البيانات</option>' : '') + moList(24).map(function (m) { return '<option value="' + m + '"' + (m === sel ? ' selected' : '') + '>' + monthAr(m) + '</option>'; }).join(''); }
function lastGet(k) { try { return localStorage.getItem('mgu14-' + k) || ''; } catch (e) { return ''; } }
function lastSet(k, v) { try { if (v) localStorage.setItem('mgu14-' + k, v); } catch (e) {} }
function priceKey(c, f, t) { return 'price-' + (c || '') + '|' + (f || '') + '|' + (t || ''); }

// ---------- quick add: trip ----------
QF.trip = function (m, t, pre, draw) {
  pre = pre || {};
  lookup14().then(function () {
    var e0 = pre.emp || lastEmp(); var c0 = pre.cust !== undefined ? pre.cust : lastGet('cust');
    var em = findEmp(e0); var v0 = pre.veh || lastGet('veh-' + (em ? em.id : '')) || (em && em.vehicle_id ? vehText(S.lk.vehicles.find(function (v) { return v.id === em.vehicle_id; }) || { internal_no: '' }) : '');
    var f0 = pre.from !== undefined ? pre.from : lastGet('from'), t0 = pre.to !== undefined ? pre.to : lastGet('to');
    $('#qbody', m).innerHTML = '<form class="qf frm" data-nosubmit>' +
      qField('emp', 'السائق', qInp('emp', { list: 'dl-emp', v: e0, ph: 'اكتب أول حروف الاسم' }), 1, 'full') +
      qField('cust', 'العميل', qInp('cust', { list: 'dl-cust14', v: c0, ph: 'اسم العميل (جديد يُضاف تلقائيًا)' }), 0, 'full') +
      qField('from', 'من', qInp('from', { list: 'dl-place14', v: f0, ph: 'مثال: الدمام' })) + qField('to', 'إلى', qInp('to', { list: 'dl-place14', v: t0, ph: 'مثال: الرياض' })) +
      qField('price', 'السعر (ر.س)', qInp('price', { num: 1, big: 1, first: 1, v: pre.price || '', ph: '0' }) + '<span class="help" id="phint"></span>', 1) + qField('date', 'التاريخ', qInp('date', { type: 'date', v: pre.date || today() }), 1) +
      qField('pay', 'حالة الدفع', chips('pay', [['unpaid', 'غير مدفوعة'], ['paid', 'مدفوعة'], ['partial', 'جزئي']], pre.pay || 'unpaid'), 0, 'full') +
      '<details class="more full"><summary>تفاصيل إضافية (اختياري)</summary><div class="frm">' + qField('inv', 'رقم الفاتورة / البوليصة', qInp('inv', { v: '' })) + qField('veh', 'المعدة / المركبة', qInp('veh', { list: 'dl-veh', v: v0 })) +
      qField('eq', 'المعدة المنقولة', qInp('eq', { list: 'dl-eq14', v: pre.eq || '' }), 0, 'full') + qField('notes', 'ملاحظات', qInp('notes', { v: '' }), 0, 'full') + '</div></details>' +
      dl('dl-cust14', LK14.customers.map(function (c) { return c.name; })) + dl('dl-place14', LK14.places) + dl('dl-eq14', LK14.equipment) + '</form>' + qButtons(t);
    var root = $('#qbody', m);
    function suggest() {
      var d = readForm($('form', root)); var c = custByName(d.cust); var pi = $('[name=price]', root); if (pi.dataset.touched) return;
      var local = lastGet(priceKey(d.cust, d.from, d.to)) || lastGet(priceKey(d.cust, '', ''));
      var show = function (cents, why) { if (!cents) return; pi.value = centsToStr(cents); $('#phint', root).textContent = why; };
      if (c) api('/api/last-price' + qs({ customer_id: c.id, from: d.from, to: d.to })).then(function (r) { if (r.price_cents) show(r.price_cents, r.src === 'route' ? 'آخر سعر لهذا العميل على نفس المسار' : r.src === 'default' ? 'السعر المعتاد للعميل' : 'آخر سعر لهذا العميل'); else if (local) show(+local, 'آخر سعر استخدمته'); }).catch(function () {});
      else if (local) show(+local, 'آخر سعر استخدمته');
      else if (d.from && d.to) api('/api/last-price' + qs({ from: d.from, to: d.to })).then(function (r) { if (r.price_cents) show(r.price_cents, 'آخر سعر على نفس المسار'); }).catch(function () {});
    }
    $('[name=price]', root).addEventListener('input', function () { this.dataset.touched = this.value ? '1' : ''; $('#phint', root).textContent = ''; });
    ['cust', 'from', 'to'].forEach(function (k) { $('[name=' + k + ']', root).addEventListener('change', suggest); });
    $('[name=emp]', root).addEventListener('change', function () { var e = findEmp(this.value); var vi = $('[name=veh]', root); if (e && !vi.value) { var lv = lastGet('veh-' + e.id); var v = lv || (e.vehicle_id ? vehText(S.lk.vehicles.find(function (x) { return x.id === e.vehicle_id; }) || { internal_no: '' }) : ''); vi.value = v; } });
    if (!pre.price) suggest();
    qWire(m, t, function (root) {
      var d = readForm($('form', root)); var em = findEmp(d.emp); if (!em) return qErr(root, 'emp', d.emp ? 'اختر الاسم من القائمة' : 'اختر السائق');
      var p = moneyOk(d.price); if (!p) return qErr(root, 'price', 'اكتب سعرًا صحيحًا أكبر من صفر'); if (!d.date) return qErr(root, 'date', 'التاريخ مطلوب');
      var v = findVeh(d.veh); if (d.veh && !v) return qErr(root, 'veh', 'اختر المعدة من القائمة أو اتركها فارغة');
      return { cust: d.cust, body: { date: d.date, invoice_no: d.inv, employee_id: em.id, vehicle_id: v ? v.id : null, from_place: d.from, to_place: d.to, equipment: d.eq, price_cents: p, pay_status: d.pay || 'unpaid', notes: d.notes }, __emp: em.id, __last: { emp: d.emp, cust: d.cust, from: d.from, to: d.to, price: p, eq: d.eq, veh: d.veh, pay: d.pay }, __keep: { emp: d.emp, cust: d.cust, from: d.from, to: d.to, date: d.date, veh: d.veh, eq: d.eq, pay: d.pay } };
    }, function (d) {
      var c = custByName(d.cust);
      var pc = c ? Promise.resolve(c.id) : d.cust ? api('/api/customers', { body: { name: d.cust } }).then(function (r) { LK14 = null; return r.id; }) : Promise.resolve(null);
      return pc.then(function (cid) { d.body.customer_id = cid; return api('/api/trips', { body: d.body }); }).then(function (r) {
        lastSet('cust', d.cust); lastSet('from', d.body.from_place); lastSet('to', d.body.to_place); lastSet('veh-' + d.body.employee_id, d.__last.veh);
        var cents = Math.round(parseFloat(d.body.price_cents) * 100); lastSet(priceKey(d.cust, d.body.from_place, d.body.to_place), String(cents)); lastSet(priceKey(d.cust, '', ''), String(cents));
        LK14 = null; lookup14(true).catch(function () {});
        return { msg: 'حُفظت النقلة ' + d.body.price_cents + ' ر.س — ' + d.__last.emp, undo: function () { return api('/api/trips/' + r.id + '/archive', { body: { reason: 'تراجع فوري بعد الحفظ (خلال ١٠ ثوانٍ)' } }); } };
      });
    }, draw);
  }).catch(function (x) { toast(x.message, true); });
};

// ---------- trips ----------
function tripFields(row) {
  var emps = S.lk.employees.filter(function (e) { return !e.archived || (row && row.employee_id === e.id); }).map(function (e) { return [e.id, e.full_name]; });
  var vs = S.lk.vehicles.filter(function (v) { return !v.archived || (row && row.vehicle_id === v.id); }).map(function (v) { return [v.id, vehText(v)]; });
  var cs = LK14.customers.map(function (c) { return [c.id, c.name]; });
  return [{ k: 'date', l: 'التاريخ', t: 'date', req: 1 }, { k: 'invoice_no', l: 'رقم الفاتورة / البوليصة', t: 'text' }, { k: 'employee_id', l: 'السائق', t: 'select', opts: emps, req: 1, blank: '— اختر السائق —' }, { k: 'vehicle_id', l: 'المعدة / المركبة', t: 'select', opts: vs },
    { k: 'customer_id', l: 'العميل', t: 'select', opts: cs }, { k: 'price_cents', l: 'السعر (ر.س)', t: 'money', req: 1 }, { k: 'from_place', l: 'من', t: 'text', dl: LK14.places }, { k: 'to_place', l: 'إلى', t: 'text', dl: LK14.places },
    { k: 'equipment', l: 'المعدة المنقولة', t: 'text', dl: LK14.equipment, full: 1 }, { k: 'pay_status', l: 'حالة الدفع', t: 'seg', opts: [['unpaid', 'غير مدفوعة'], ['paid', 'مدفوعة'], ['partial', 'جزئي']], full: 1 }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }];
}
function tripForm(row, done) {
  lookup14().then(function () {
    var vals = row ? Object.assign({}, row, { price_cents: centsToStr(row.price_cents) }) : { date: today(), pay_status: 'unpaid' };
    var m = modal(row ? 'نقلة' + (row.invoice_no ? ' — فاتورة ' + row.invoice_no : '') : 'إضافة نقلة', (row && row.voided ? '<div class="note r">هذه النقلة ملغاة: ' + esc(row.void_reason || '') + '</div>' : '') + '<form class="frm" id="tf14">' + formHTML(tripFields(row), vals) + '</form><div class="err" id="ter"></div><div class="mf">' + (row && row.voided ? '' : '<button class="btn pri" id="tsv">حفظ</button>') + (row && !row.voided ? '<button class="btn danger" id="tvd">إلغاء النقلة</button>' : '') + '<button class="btn ghost" data-close>إغلاق</button></div>', { wide: 1 });
    var sv = $('#tsv', m); if (sv) sv.onclick = function () { var d = readForm($('#tf14', m)); if (!d.employee_id) { $('#ter', m).textContent = 'اختر السائق'; return; } if (!moneyOk(d.price_cents)) { $('#ter', m).textContent = 'السعر غير صحيح'; return; } d.price_cents = moneyOk(d.price_cents); var b = this; b.disabled = true;
      api('/api/trips' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function () { m.close(); toast('تم الحفظ'); LK14 = null; done && done(); }).catch(function (x) { $('#ter', m).textContent = x.message; b.disabled = false; }); };
    var vd = $('#tvd', m); if (vd) vd.onclick = function () { askReason('إلغاء النقلة', 'سبب الإلغاء').then(function (r) { if (!r) return; api('/api/trips/' + row.id + '/archive', { body: { reason: r } }).then(function () { m.close(); toast('أُلغيت النقلة'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
  });
}
ACT.trip14 = function (el) { var id = el.getAttribute('data-id'); api('/api/trips/' + id).then(function (r) { tripForm(r, function () { if (GF_RELOAD) GF_RELOAD(); }); }).catch(function (x) { toast(x.message, true); }); };
ROUTES.trips = function (parts, q) {
  lookup14().then(function () {
    var cols = [{ l: 'التاريخ', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } }, { l: 'الفاتورة', v: function (r) { return esc(r.invoice_no || ''); }, x: function (r) { return r.invoice_no || ''; } },
      { l: 'السائق', v: function (r) { return esc(r.employee_name || ''); }, x: function (r) { return r.employee_name || ''; } }, { l: 'المعدة', v: function (r) { return esc(r.vehicle_no ? r.vehicle_no + (r.vehicle_plate ? ' — ' + r.vehicle_plate : '') : ''); }, x: function (r) { return r.vehicle_no || ''; } },
      { l: 'العميل', v: function (r) { return esc(r.customer_name || ''); }, x: function (r) { return r.customer_name || ''; } }, { l: 'المسار', v: function (r) { return esc([r.from_place, r.to_place].filter(Boolean).join(' ← ')); }, x: function (r) { return [r.from_place, r.to_place].filter(Boolean).join(' ← '); } },
      { l: 'المعدة المنقولة', v: function (r) { return esc(r.equipment || ''); }, x: function (r) { return r.equipment || ''; } }, { l: 'السعر', v: function (r) { return M(r.price_cents); }, cls: 'n', x: function (r) { return r.price_cents / 100; } },
      { l: 'الدفع', v: function (r) { return payBadge(r.pay_status); }, x: function (r) { return (PAYST[r.pay_status || 'unpaid'] || PAYST.unpaid)[0]; } }];
    listPage({ q: q && Object.keys(q).length ? q : null, title: 'النقليات والرحلات', sub: 'كل نقلة تدخل في كشف السائق تلقائيًا (إجمالي الفواتير ÷ ٣)', ent: 'trips', fin: true, cols: cols, addLabel: 'إضافة نقلة', xname: 'النقليات',
      onAdd: function (load) { openQuick('trip'); }, click: 'trip14',
      filters: [{ k: 'pay_status', l: 'الدفع', opts: [['unpaid', 'غير مدفوعة'], ['paid', 'مدفوعة'], ['partial', 'جزئي']] }, { k: 'customer_id', l: 'العميل', opts: LK14.customers.map(function (c) { return [c.id, c.name]; }) }],
      foot: function (rows) { var s = rows.reduce(function (a, r) { return a + (r.voided ? 0 : r.price_cents); }, 0); return '<tfoot><tr><td colspan="7">الإجمالي (<span class="num">' + rows.length + '</span> نقلة) — حصة السائقين ÷٣: ' + M(Math.round(s / 3)) + '</td><td class="n">' + M(s) + '</td><td></td></tr></tfoot>'; },
      print: function (rows, f, pdf) { printDoc('سجل النقليات والرحلات', filterSub(f), ptable(cols, rows), { pdf: pdf, land: 1 }); } });
  }).catch(function (x) { setView('<div class="empty">' + esc(x.message) + '</div>'); });
};

// ---------- customers ----------
function custForm(row, done) {
  var F = [{ k: 'name', l: 'اسم العميل', t: 'text', req: 1, full: 1 }, { k: 'phone', l: 'الجوال', t: 'phone' }, { k: 'contact_person', l: 'الشخص المسؤول', t: 'text' }, { k: 'city', l: 'المدينة', t: 'text' }, { k: 'vat_no', l: 'الرقم الضريبي', t: 'text' }, { k: 'default_price_cents', l: 'السعر المعتاد للنقلة (اختياري)', t: 'money' }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }];
  var m = modal(row ? 'تعديل عميل' : 'إضافة عميل', '<form class="frm" id="cf14">' + formHTML(F, row ? Object.assign({}, row, { default_price_cents: centsToStr(row.default_price_cents) }) : {}) + '</form><div class="err" id="cer"></div><div class="mf"><button class="btn pri" id="csv">حفظ</button>' + (row ? '<a class="btn" href="#trips?customer_id=' + row.id + '">نقلات العميل</a>' : '') + '<button class="btn ghost" data-close>إغلاق</button></div>');
  $('#csv', m).onclick = function () { var d = readForm($('#cf14', m)); if (!d.name) { $('#cer', m).textContent = 'اسم العميل مطلوب'; return; } if (d.default_price_cents) { if (!moneyOk(d.default_price_cents)) { $('#cer', m).textContent = 'السعر غير صحيح'; return; } d.default_price_cents = moneyOk(d.default_price_cents); } var b = this; b.disabled = true;
    api('/api/customers' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function () { m.close(); toast('تم الحفظ'); LK14 = null; done && done(); }).catch(function (x) { $('#cer', m).textContent = x.message; b.disabled = false; }); };
}
ACT.cust14 = function (el) { api('/api/customers/' + el.getAttribute('data-id')).then(function (r) { custForm(r, function () { if (GF_RELOAD) GF_RELOAD(); }); }).catch(function (x) { toast(x.message, true); }); };
ROUTES.customers = function () {
  var cols = [{ l: 'العميل', v: function (r) { return '<b>' + esc(r.name) + '</b>'; }, x: function (r) { return r.name; } }, { l: 'الجوال', v: function (r) { return r.phone ? '<span class="num">' + esc(r.phone) + '</span>' : ''; }, x: function (r) { return r.phone || ''; } },
    { l: 'المدينة', v: function (r) { return esc(r.city || ''); }, x: function (r) { return r.city || ''; } }, { l: 'عدد النقلات', v: function (r) { return '<span class="num">' + (r.trips_count || 0) + '</span>'; }, x: function (r) { return r.trips_count || 0; } },
    { l: 'غير مدفوع', v: function (r) { return r.unpaid_cents ? '<span class="badge r">' + money(r.unpaid_cents) + '</span>' : '—'; }, x: function (r) { return (r.unpaid_cents || 0) / 100; } }, { l: 'السعر المعتاد', v: function (r) { return r.default_price_cents ? M(r.default_price_cents) : ''; }, x: function (r) { return (r.default_price_cents || 0) / 100; } }];
  listPage({ title: 'العملاء', ent: 'customers', cols: cols, addLabel: 'إضافة عميل', xname: 'العملاء', onAdd: function (load) { custForm(null, load); }, click: 'cust14',
    print: function (rows, f, pdf) { printDoc('العملاء', '', ptable(cols, rows), { pdf: pdf }); } });
};

// ---------- diesel ----------
function dieselForm(row, done) {
  lookup().then(function () {
    var emps = S.lk.employees.filter(function (e) { return !e.archived || (row && row.employee_id === e.id); }).map(function (e) { return [e.id, e.full_name]; });
    var vs = S.lk.vehicles.filter(function (v) { return !v.archived || (row && row.vehicle_id === v.id); }).map(function (v) { return [v.id, vehText(v)]; });
    var F = [{ k: 'employee_id', l: 'السائق', t: 'select', opts: emps, req: 1, blank: '— اختر السائق —' }, { k: 'date', l: 'التاريخ', t: 'date', req: 1 }, { k: 'vehicle_id', l: 'المعدة / المركبة', t: 'select', opts: vs }, { k: 'liters', l: 'اللترات', t: 'money' }, { k: 'amount_cents', l: 'المبلغ (ر.س)', t: 'money', req: 1 }, { k: 'station', l: 'المحطة', t: 'text' }, { k: 'receipt_no', l: 'رقم الإيصال', t: 'text' }, { k: 'payment_method', l: 'طريقة الدفع', t: 'select', opts: PAY }, { k: 'notes', l: 'ملاحظات', t: 'textarea' }];
    var vals = row ? Object.assign({}, row, { amount_cents: centsToStr(row.amount_cents) }) : { date: today(), employee_id: (findEmp(lastEmp()) || {}).id };
    if (!row && vals.employee_id) { var e = S.lk.employees.find(function (x) { return x.id == vals.employee_id; }); if (e && e.vehicle_id) vals.vehicle_id = e.vehicle_id; }
    var m = modal(row ? 'تعبئة ديزل' : 'إضافة ديزل', '<p class="muted small" style="margin-top:0">ثلث ديزل السائق يُخصم من صافيه في كشف الشهر.</p><form class="frm" id="df14">' + formHTML(F, vals) + '</form><div class="err" id="der"></div><div class="mf">' + (row && row.voided ? '' : '<button class="btn pri" id="dsv">حفظ</button>') + (row && !row.voided ? '<button class="btn danger" id="dvd">إلغاء</button>' : '') + '<button class="btn ghost" data-close>إغلاق</button></div>', { wide: 1 });
    var sv = $('#dsv', m); if (sv) sv.onclick = function () { var d = readForm($('#df14', m)); if (!d.employee_id) { $('#der', m).textContent = 'اختر السائق'; return; } if (!moneyOk(d.amount_cents)) { $('#der', m).textContent = 'المبلغ غير صحيح'; return; } d.amount_cents = moneyOk(d.amount_cents); d.liters = d.liters ? normDigits(d.liters) : ''; if (!row) { d.type = 'expense'; d.category = 'fuel'; d.description = 'ديزل' + (d.station ? ' — ' + d.station : ''); } var b = this; b.disabled = true;
      api('/api/ledger' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function () { m.close(); toast('تم الحفظ'); done && done(); }).catch(function (x) { $('#der', m).textContent = x.message; b.disabled = false; }); };
    var vd = $('#dvd', m); if (vd) vd.onclick = function () { askReason('إلغاء تعبئة الديزل', 'سبب الإلغاء').then(function (r) { if (!r) return; api('/api/ledger/' + row.id + '/archive', { body: { reason: r } }).then(function () { m.close(); toast('أُلغيت'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
  });
}
ACT.dsl14 = function (el) { api('/api/ledger/' + el.getAttribute('data-id')).then(function (r) { dieselForm(r, function () { if (GF_RELOAD) GF_RELOAD(); }); }).catch(function (x) { toast(x.message, true); }); };
ROUTES.diesel = function () {
  var cols = [{ l: 'التاريخ', v: function (r) { return D(r.date); }, x: function (r) { return r.date; } }, { l: 'السائق', v: function (r) { return esc(r.employee_name || ''); }, x: function (r) { return r.employee_name || ''; } }, { l: 'المعدة', v: function (r) { return esc(r.vehicle_no || ''); }, x: function (r) { return r.vehicle_no || ''; } },
    { l: 'اللترات', v: function (r) { return r.liters ? '<span class="num">' + esc(r.liters) + '</span>' : ''; }, x: function (r) { return r.liters ? +r.liters : ''; } }, { l: 'المبلغ', v: function (r) { return M(r.amount_cents); }, cls: 'n', x: function (r) { return r.amount_cents / 100; } },
    { l: 'ثلث الديزل', v: function (r) { return M(Math.round(r.amount_cents / 3)); }, cls: 'n', x: function (r) { return Math.round(r.amount_cents / 3) / 100; } }, { l: 'المحطة', v: function (r) { return esc(r.station || ''); }, x: function (r) { return r.station || ''; } }, { l: 'الإيصال', v: function (r) { return esc(r.receipt_no || ''); }, x: function (r) { return r.receipt_no || ''; } }];
  listPage({ title: 'الديزل', sub: 'كل تعبئة باسم السائق والمعدة', ent: 'ledger', fixed: { type: 'expense', category: 'fuel' }, fin: true, cols: cols, addLabel: 'إضافة ديزل', xname: 'الديزل', onAdd: function (load) { dieselForm(null, load); }, click: 'dsl14',
    foot: function (rows) { var s = rows.reduce(function (a, r) { return a + (r.voided ? 0 : r.amount_cents); }, 0); return '<tfoot><tr><td colspan="4">الإجمالي</td><td class="n">' + M(s) + '</td><td class="n">' + M(Math.round(s / 3)) + '</td><td colspan="2"></td></tr></tfoot>'; },
    print: function (rows, f, pdf) { printDoc('سجل الديزل', filterSub(f), ptable(cols, rows), { pdf: pdf }); } });
};

// ---------- journal ----------
function accOpts(sel) { return '<option value="">— اختر الحساب —</option>' + LK14.accounts.map(function (a) { var main = a.code.length === 1; return '<option value="' + esc(a.code) + '"' + (main ? ' disabled' : '') + (a.code === sel ? ' selected' : '') + '>' + esc(a.code + ' - ' + a.name) + '</option>'; }).join(''); }
function jForm(row, done) {
  lookup14(true).then(function () {
    var lines = row ? row.lines.map(function (l) { return { a: l.account_code, d: l.debit_cents ? centsToStr(l.debit_cents) : '', c: l.credit_cents ? centsToStr(l.credit_cents) : '', n: l.line_desc || '' }; }) : [{ a: '', d: '', c: '', n: '' }, { a: '', d: '', c: '', n: '' }];
    var m = modal(row ? 'قيد رقم ' + row.entry_no : 'قيد يومية جديد', (row && row.auto ? '<div class="note">قيد تلقائي من ' + esc(row.src_entity === 'trips' ? 'النقليات' : 'السلف والمصروفات') + ' — تعديله يحوّله إلى قيد يدوي.</div>' : '') + '<form class="frm" id="jf14">' + formHTML([{ k: 'date', l: 'التاريخ', t: 'date', req: 1 }, { k: 'doc_no', l: 'رقم المستند', t: 'text' }, { k: 'description', l: 'البيان', t: 'text', req: 1, full: 1 }], row || { date: today() }) + '</form>' +
      '<div class="jl14" id="jl"></div><button type="button" class="btn sm" id="jadd">' + IC.plus + 'سطر</button><div class="jbal" id="jbal"></div><div class="err" id="jer"></div><div class="mf">' + (row && row.voided ? '' : '<button class="btn pri" id="jsv">حفظ القيد</button>') + (row && !row.voided ? '<button class="btn danger" id="jvd">إلغاء القيد</button>' : '') + '<button class="btn ghost" data-close>إغلاق</button></div>', { wide: 1 });
    function draw() { $('#jl', m).innerHTML = lines.map(function (l, i) { return '<div class="jrow"><select class="inp" data-i="' + i + '" data-f="a" aria-label="الحساب">' + accOpts(l.a) + '</select><input class="inp" inputmode="decimal" dir="ltr" data-i="' + i + '" data-f="d" value="' + esc(l.d) + '" placeholder="مدين"><input class="inp" inputmode="decimal" dir="ltr" data-i="' + i + '" data-f="c" value="' + esc(l.c) + '" placeholder="دائن"><button type="button" class="ibtn" data-del="' + i + '" aria-label="حذف السطر">' + IC.x + '</button></div>'; }).join(''); bal(); }
    function num(v) { v = moneyOk(v || ''); return v ? Math.round(parseFloat(v) * 100) : 0; }
    function bal() { var d = 0, c = 0; lines.forEach(function (l) { d += num(l.d); c += num(l.c); }); var ok = d === c && d > 0; $('#jbal', m).innerHTML = '<span>مدين: ' + M(d) + '</span><span>دائن: ' + M(c) + '</span>' + (ok ? '<span class="badge g">متوازن ✓</span>' : '<span class="badge r">الفرق ' + money(Math.abs(d - c)) + '</span>'); var s = $('#jsv', m); if (s) s.disabled = !ok; }
    $('#jl', m).addEventListener('input', function (e) { var x = e.target; if (x.dataset.i === undefined) return; lines[+x.dataset.i][x.dataset.f] = x.value; if (x.dataset.f === 'd' && x.value) { lines[+x.dataset.i].c = ''; var c = x.parentNode.querySelector('[data-f=c]'); c.value = ''; } if (x.dataset.f === 'c' && x.value) { lines[+x.dataset.i].d = ''; x.parentNode.querySelector('[data-f=d]').value = ''; } bal(); });
    $('#jl', m).addEventListener('change', function (e) { var x = e.target; if (x.dataset.i !== undefined) { lines[+x.dataset.i][x.dataset.f] = x.value; bal(); } });
    $('#jl', m).addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (b && lines.length > 2) { lines.splice(+b.dataset.del, 1); draw(); } });
    $('#jadd', m).onclick = function () { var d = 0, c = 0; lines.forEach(function (l) { d += num(l.d); c += num(l.c); }); var nl = { a: '', d: '', c: '', n: '' }; if (d > c) nl.c = centsToStr(d - c); else if (c > d) nl.d = centsToStr(c - d); lines.push(nl); draw(); };
    draw();
    var sv = $('#jsv', m); if (sv) sv.onclick = function () { var f = readForm($('#jf14', m)); if (!f.description) { $('#jer', m).textContent = 'البيان مطلوب'; return; } var b = this; b.disabled = true;
      var body = Object.assign(f, { lines: lines.map(function (l) { return { account_code: l.a, debit: moneyOk(l.d || '') || '', credit: moneyOk(l.c || '') || '', line_desc: l.n }; }) });
      api('/api/journal' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: body }).then(function (r) { m.close(); toast(row ? 'تم حفظ القيد' : 'حُفظ القيد رقم ' + r.entry_no); done && done(); }).catch(function (x) { $('#jer', m).textContent = x.message; b.disabled = false; }); };
    var vd = $('#jvd', m); if (vd) vd.onclick = function () { askReason('إلغاء القيد', 'سبب الإلغاء').then(function (r) { if (!r) return; api('/api/journal/' + row.id + '/void', { body: { reason: r } }).then(function () { m.close(); toast('أُلغي القيد'); done && done(); }).catch(function (x) { toast(x.message, true); }); }); };
  });
}
var J14 = [];
ACT.j14 = function (el) { var r = J14.find(function (x) { return x.id == el.getAttribute('data-id'); }); if (r) jForm(r, function () { if (GF_RELOAD) GF_RELOAD(); }); };
function jCard(r) {
  return '<div class="jc14' + (r.balanced ? '' : ' bad') + '" data-act="j14" data-id="' + r.id + '" tabindex="0"><div class="jh"><b>قيد <span class="num">' + r.entry_no + '</span></b>' + D(r.date) + (r.auto ? '<span class="badge b">تلقائي</span>' : '') + (r.voided ? '<span class="badge r">ملغى</span>' : '') + (r.balanced ? '' : '<span class="badge r">غير متوازن</span>') + '<span class="num jt">' + money(r.total_cents) + '</span></div><div class="jd">' + esc(r.description) + (r.doc_no ? ' · مستند ' + esc(r.doc_no) : '') + '</div>' +
    '<table class="jt14">' + r.lines.map(function (l) { return '<tr><td>' + esc(l.account_code + ' - ' + (l.account_name || '')) + '</td><td class="n">' + (l.debit_cents ? M(l.debit_cents) : '') + '</td><td class="n">' + (l.credit_cents ? M(l.credit_cents) : '') + '</td></tr>'; }).join('') + '</table></div>';
}
ROUTES.journal = function (parts, q) {
  q = q || {}; var mo = q.month || moCur();
  setView('<div class="ph"><h1>القيود اليومية<small>كل قيد: مدين = دائن. القيود التلقائية تُنشأ مع كل نقلة وديزل وسلفة ومصروف.</small></h1><div class="bar"><button class="btn pri" id="jnew">' + IC.plus + 'قيد جديد</button><button class="btn" id="jpr">' + IC.print + 'طباعة</button></div></div>' +
    '<div class="card"><form class="tools" id="jtf" data-nosubmit><select class="inp" name="month" aria-label="الشهر">' + moOpts(mo, true) + '</select><input class="inp q" name="q" type="search" placeholder="بحث بالبيان أو رقم القيد…"><select class="inp" name="state"><option value="">السارية</option><option value="voided">الملغاة</option></select></form><div id="jsum"></div><div id="jlst"><div class="empty">جاري التحميل…</div></div></div>');
  function load() {
    var f = readForm($('#jtf')); var p = { q: f.q, state: f.state }; if (f.month !== 'all') { p.from = f.month + '-01'; p.to = f.month + '-31'; }
    api('/api/journal' + qs(p)).then(function (rows) { J14 = rows; var d = 0, bad = 0; rows.forEach(function (r) { d += r.total_cents; if (!r.balanced) bad++; });
      $('#jsum').innerHTML = '<div class="muted small" style="margin:6px 0 10px">عدد القيود: <span class="num">' + rows.length + '</span> · الإجمالي: ' + M(d) + (bad ? ' · <span class="badge r">غير متوازنة: ' + bad + '</span>' : ' · <span class="badge g">كلها متوازنة ✓</span>') + '</div>';
      $('#jlst').innerHTML = rows.length ? rows.map(jCard).join('') : emptyAdd('قيد جديد'); }).catch(function (x) { $('#jlst').innerHTML = '<div class="empty">' + esc(x.message) + '</div>'; });
  }
  var t; $('#jtf').addEventListener('input', function () { clearTimeout(t); t = setTimeout(load, 280); }); $('#jtf').addEventListener('change', load);
  $('#jnew').onclick = function () { jForm(null, load); }; var ab = document.createElement('button'); ab.id = 'addb'; ab.hidden = true; ab.onclick = function () { jForm(null, load); }; $('#view') && $('#view').appendChild(ab);
  $('#jpr').onclick = function () { printDoc('القيود اليومية', '', J14.map(jCard).join(''), {}); };
  GF_RELOAD = load; load();
};

// ---------- chart of accounts + trial balance ----------
ROUTES.accounts = function (parts, q) {
  q = q || {}; var tab = q.tab || 'tb'; var mo = q.month || moCur();
  setView('<div class="ph"><h1>دليل الحسابات وميزان المراجعة</h1><div class="bar"><button class="btn" id="apr">' + IC.print + 'طباعة</button></div></div><div class="tabs14"><a href="#accounts?tab=tb" class="' + (tab === 'tb' ? 'on' : '') + '">ميزان المراجعة</a><a href="#accounts?tab=coa" class="' + (tab === 'coa' ? 'on' : '') + '">دليل الحسابات</a></div><div class="card" id="acard"><div class="empty">جاري التحميل…</div></div>');
  if (tab === 'coa') {
    api('/api/accounts').then(function (rows) {
      $('#acard').innerHTML = '<div class="bar" style="margin-bottom:10px"><button class="btn pri sm" id="anew">' + IC.plus + 'إضافة حساب</button></div>' + table([{ l: 'الرمز', v: function (r) { return '<span class="num">' + esc(r.code) + '</span>'; } }, { l: 'اسم الحساب', v: function (r) { return r.code.length === 1 ? '<b>' + esc(r.name) + '</b>' : esc(r.name); } }, { l: 'النوع', v: function (r) { return esc(r.acc_type || ''); } }, { l: 'الطبيعة', v: function (r) { return esc(r.nature || ''); } }, { l: '', v: function (r) { return r.archived ? '<span class="badge">موقوف</span>' : ''; } }], rows, { click: 'acc14' });
      window.ACC14 = rows; $('#anew').onclick = function () { accForm(null); };
      $('#apr').onclick = function () { printDoc('دليل الحسابات', '', ptable([{ l: 'الرمز', v: function (r) { return r.code; } }, { l: 'اسم الحساب', v: function (r) { return esc(r.name); } }, { l: 'النوع', v: function (r) { return esc(r.acc_type || ''); } }, { l: 'الطبيعة', v: function (r) { return esc(r.nature || ''); } }], rows), {}); };
    }).catch(function (x) { $('#acard').innerHTML = '<div class="empty">' + esc(x.message) + '</div>'; });
    return;
  }
  $('#acard').innerHTML = '<form class="tools" id="tbf" data-nosubmit><select class="inp" name="month">' + moOpts(mo, true) + '</select></form><div id="tbl"><div class="empty">جاري التحميل…</div></div>';
  function load() {
    var mm = $('#tbf [name=month]').value; var p = mm === 'all' ? {} : { from: mm + '-01', to: mm + '-31' };
    api('/api/trial-balance' + qs(p)).then(function (r) {
      var td = 0, tc = 0, to = 0; r.rows.forEach(function (x) { td += x.dr; tc += x.cr; to += x.open_bal; });
      var cols = [{ l: 'الحساب', v: function (x) { return '<span class="num">' + esc(x.code) + '</span> ' + esc(x.name); } }, { l: 'رصيد أول المدة', v: function (x) { return x.open_bal ? M(x.open_bal) : '—'; }, cls: 'n' }, { l: 'مدين', v: function (x) { return x.dr ? M(x.dr) : '—'; }, cls: 'n' }, { l: 'دائن', v: function (x) { return x.cr ? M(x.cr) : '—'; }, cls: 'n' }, { l: 'الرصيد', v: function (x) { var b = x.open_bal + x.dr - x.cr; return b ? M(Math.abs(b)) + ' <small class="muted">' + (b > 0 ? 'مدين' : 'دائن') + '</small>' : '—'; }, cls: 'n' }];
      var ok = td === tc;
      $('#tbl').innerHTML = '<div class="muted small" style="margin:6px 0 10px">' + (ok ? '<span class="badge g">الميزان متوازن ✓</span>' : '<span class="badge r">الميزان غير متوازن — الفرق ' + money(Math.abs(td - tc)) + '</span>') + '</div>' + table(cols, r.rows, { empty: 'لا توجد قيود في هذه الفترة', foot: '<tfoot><tr><td>الإجمالي</td><td class="n">' + M(to) + '</td><td class="n">' + M(td) + '</td><td class="n">' + M(tc) + '</td><td></td></tr></tfoot>' });
      $('#apr').onclick = function () { printDoc('ميزان المراجعة', mm === 'all' ? 'كل الفترات' : monthAr(mm), ptable(cols, r.rows, '<tfoot><tr><td>الإجمالي</td><td>' + money(to) + '</td><td>' + money(td) + '</td><td>' + money(tc) + '</td><td></td></tr></tfoot>'), {}); };
    }).catch(function (x) { $('#tbl').innerHTML = '<div class="empty">' + esc(x.message) + '</div>'; });
  }
  $('#tbf').addEventListener('change', load); load();
};
function accForm(row) {
  var F = [{ k: 'code', l: 'رمز الحساب (أرقام)', t: 'text', req: 1 }, { k: 'name', l: 'اسم الحساب', t: 'text', req: 1 }, { k: 'acc_type', l: 'النوع', t: 'select', opts: ['أصول', 'خصوم', 'حقوق ملكية', 'إيرادات', 'مصروفات'] }, { k: 'nature', l: 'الطبيعة', t: 'select', opts: ['مدين', 'دائن'] }];
  var m = modal(row ? 'حساب ' + row.code : 'إضافة حساب', '<form class="frm" id="af14">' + formHTML(F, row || {}) + '</form>' + (row ? '<label class="f"><span><input type="checkbox" id="aarch"' + (row.archived ? ' checked' : '') + '> إيقاف الحساب</span></label>' : '') + '<div class="err" id="aer"></div><div class="mf"><button class="btn pri" id="asv">حفظ</button><button class="btn ghost" data-close>إغلاق</button></div>');
  if (row) $('[name=code]', m).readOnly = true;
  $('#asv', m).onclick = function () { var d = readForm($('#af14', m)); if (row) d.archived = $('#aarch', m).checked; var b = this; b.disabled = true;
    api('/api/accounts' + (row ? '/' + row.id : ''), { method: row ? 'PUT' : 'POST', body: d }).then(function () { m.close(); toast('تم الحفظ'); LK14 = null; ROUTES.accounts([], { tab: 'coa' }); }).catch(function (x) { $('#aer', m).textContent = x.message; b.disabled = false; }); };
}
ACT.acc14 = function (el) { var r = (window.ACC14 || []).find(function (x) { return x.id == el.getAttribute('data-id'); }); if (r) accForm(r); };

// ---------- Excel export (same 13-sheet workbook, filled with the app's data) ----------
function xlData(d) {
  var V = {}; d.vehicles.forEach(function (v) { V[v.id] = v; });
  var lab = function (id) { return V[id] ? vlab14(V[id]) : ''; };
  var mo = d.month === 'all' ? moCur() : d.month;
  var out = { settings: { company: 'بوابة الآليات المتحدة المحدودة', company_en: 'Machinery Gate United Co. Ltd.', month: +mo.slice(5, 7), year: +mo.slice(0, 4), share_div: parseFloat(d.settings.share_divisor) || 3, diesel_div: parseFloat(d.settings.diesel_divisor) || 3 }, lists: { customers: d.customers } };
  out.drivers = d.employees.map(function (e) { return [e.emp_no, e.full_name, e.iqama_no, e.nationality, e.phone, e.license_no, e.license_exp, e.iqama_exp, lab(e.vehicle_id), e.hire_date, e.status, [e.job_title, e.notes].filter(Boolean).join(' — ')]; });
  out.vehicles = d.vehicles.map(function (v) { return [vlab14(v), v.kind, [v.make, v.model].filter(Boolean).join(' ') + (v.plate && v.internal_no ? ' (رقم داخلي ' + v.internal_no + ')' : ''), v.year, v.chassis_no, v.driver_name, v.registration_exp, v.insurance_exp, v.inspection_exp, v.veh_status, v.notes]; });
  var trips = d.trips.map(function (t) { return [t.date, t.invoice_no, t.employee_name, lab(t.vehicle_id), t.customer_name, t.from_place, t.to_place, t.equipment, t.price_cents / 100, (PAYST[t.pay_status || 'unpaid'] || PAYST.unpaid)[0], t.notes]; });
  d.ledger_month.forEach(function (lm) { lm.lines.forEach(function (l) { var n = l.count || 0; var rows = n <= 200 ? n : 1; for (var i = 0; i < rows; i++) trips.push([lm.month + '-01', 'فواتير شهرية', lm.employee_name, '', '', '', '', '', n <= 200 ? l.price_cents / 100 : n * l.price_cents / 100, '', 'من «الفواتير الشهرية» في التطبيق']); }); });
  trips.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  out.trips = trips;
  out.diesel = []; out.advances = []; out.expenses = [];
  d.ledger.forEach(function (l) {
    if (l.type === 'expense' && l.category === 'fuel') out.diesel.push([l.date, l.employee_name, lab(l.vehicle_id), l.liters ? parseFloat(l.liters) : null, l.amount_cents / 100, l.station, l.receipt_no, [l.description, l.notes].filter(Boolean).join(' — ')]);
    else if (l.type === 'advance') out.advances.push([l.date, l.employee_name, l.amount_cents / 100, l.description, l.approved_by || l.recorded_by_name, l.payment_method, null, l.notes]);
    else if (l.type === 'expense') out.expenses.push([l.date, EXPCAT14[l.category] || 'أخرى', l.employee_name, lab(l.vehicle_id), l.amount_cents / 100, l.payment_method, l.receipt_no, 'نعم', [l.description, l.notes].filter(Boolean).join(' — ')]);
  });
  d.opex.forEach(function (o) {
    if (o.category === 'fuel') out.diesel.push([o.date, o.employee_name || '', lab(o.vehicle_id), null, o.amount_cents / 100, '', o.receipt_no || o.reference, 'مصروف تشغيلي — ' + o.description + (o.employee_name ? ' (لا يُخصم من السائق)' : '')]);
    else out.expenses.push([o.date, EXPCAT14[o.category] || 'أخرى', o.employee_name || '', lab(o.vehicle_id), o.amount_cents / 100, o.payment_method, o.receipt_no || o.reference, 'لا', 'مصروف تشغيلي — ' + [o.description, o.notes].filter(Boolean).join(' — ')]);
  });
  // a company fuel bill carrying a driver's name must not reduce that driver's net in Excel either → keep it, but without the name
  out.diesel = out.diesel.map(function (r) { if (/لا يُخصم من السائق/.test(r[7] || '')) r[1] = ''; return r; });
  out.journal = [];
  d.journal.forEach(function (j) { j.lines.forEach(function (l) { out.journal.push([j.entry_no, j.date, l.account_code + ' - ' + (l.account_name || ''), j.description + (l.line_desc ? ' — ' + l.line_desc : ''), l.debit_cents ? l.debit_cents / 100 : null, l.credit_cents ? l.credit_cents / 100 : null, j.auto ? 'تلقائي' : 'يدوي', j.doc_no]); }); });
  out.accounts = d.accounts.map(function (a) { return [a.code, a.name, a.acc_type, a.nature]; });
  var withTrips = {}; d.trips.forEach(function (t) { withTrips[t.employee_name] = (withTrips[t.employee_name] || 0) + 1; });
  var best = Object.keys(withTrips).sort(function (a, b) { return withTrips[b] - withTrips[a]; })[0];
  out.statement_driver = best || (d.employees[0] && d.employees[0].full_name) || '';
  return out;
}
function loadXL() { if (window.MGUXL) return Promise.resolve(window.MGUXL); return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = './xl14.js?v=1.4'; s.onload = function () { res(window.MGUXL); }; s.onerror = function () { rej(new Error('تعذّر تحميل محرك الإكسل، تحقق من الاتصال')); }; document.head.appendChild(s); }); }
function saveBlob(blob, name) {
  var file = null; try { file = new File([blob], name, { type: blob.type }); } catch (e) {}
  var url = URL.createObjectURL(blob); var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
  return file;
}
function exportExcel(month, btn) {
  if (btn) { btn.disabled = true; btn.dataset.t = btn.innerHTML; btn.innerHTML = 'جاري تجهيز الملف…'; }
  return Promise.all([loadXL(), api('/api/export-data' + qs({ month: month }))]).then(function (r) {
    var data = xlData(r[1]); return r[0].build(data).then(function (blob) {
      var name = 'MGU-نظام-النقليات-' + (month === 'all' ? 'كل-البيانات' : month) + '.xlsx'; var file = saveBlob(blob, name);
      var dr = blob.dropped && Object.keys(blob.dropped).length ? ' (تجاوز ١٠٠٠ سطر في: ' + Object.keys(blob.dropped).join('، ') + ')' : '';
      toast('تم تنزيل ملف الإكسل ✓' + dr);
      var sh = $('#xshare'); if (sh && file && navigator.canShare && navigator.canShare({ files: [file] })) { sh.hidden = false; sh.onclick = function () { navigator.share({ files: [file], title: name }).catch(function () {}); }; }
      return { trips: data.trips.length, diesel: data.diesel.length, advances: data.advances.length, expenses: data.expenses.length, journal: data.journal.length };
    });
  }).catch(function (x) { toast(x.message, true); }).then(function (v) { if (btn) { btn.disabled = false; btn.innerHTML = btn.dataset.t; } return v; });
}
ROUTES.export = function () {
  setView('<div class="ph"><h1>تنزيل إكسل<small>نفس ملف «نظام النقليات» (١٣ ورقة بالتصميم والمعادلات نفسها) معبّأ تلقائيًا ببيانات التطبيق</small></h1></div><div class="card xl14"><label class="f"><span>الفترة</span><select class="inp big" id="xmo">' + moOpts(moCur(), true) + '</select></label>' +
    '<button class="btn pri big" id="xgo" style="width:100%;margin-top:12px">' + IC.xls + 'تنزيل ملف الإكسل</button><button class="btn" id="xshare" hidden style="width:100%;margin-top:8px">مشاركة الملف (واتساب / البريد)</button><div id="xres" class="muted small" style="margin-top:12px"></div>' +
    '<ul class="muted small" style="line-height:1.9;margin-top:14px"><li>يشمل: السائقين، المعدات، العملاء، النقليات، الديزل، السلف، المصاريف، القيود، دليل الحسابات.</li><li>كشف حساب السائق والملخص وميزان المراجعة تُحسب تلقائيًا عند فتح الملف.</li><li>الأفضل فتحه في Excel أو Google Sheets.</li></ul></div>');
  $('#xgo').onclick = function () { var b = this; exportExcel($('#xmo').value, b).then(function (r) { if (r) $('#xres').innerHTML = 'تم: <span class="num">' + r.trips + '</span> نقلة، <span class="num">' + r.diesel + '</span> ديزل، <span class="num">' + r.advances + '</span> سلفة، <span class="num">' + r.expenses + '</span> مصروف، <span class="num">' + r.journal + '</span> سطر قيود.'; }); };
};
ACT.xl14 = function () { go('#export'); };
ACT.qa14 = function () { openQuick('trip'); };

// ---------- smart month dashboard ----------
function dash14HTML(d) {
  var a = d.alerts; var al = [];
  if (a.veh_expiring) al.push('<a class="al14 r" href="#vehicles">' + IC.truck + '<b class="num">' + a.veh_expiring + '</b> وثيقة معدة منتهية أو قريبة</a>');
  if (a.emp_expiring) al.push('<a class="al14 r" href="#employees">' + IC.users + '<b class="num">' + a.emp_expiring + '</b> إقامة/رخصة منتهية أو قريبة</a>');
  if (a.unpaid_trips) al.push('<a class="al14 y" href="#trips">' + IC.route + '<b class="num">' + a.unpaid_trips + '</b> نقلة غير مدفوعة · ' + money(a.unpaid_cents) + '</a>');
  if (a.unbalanced) al.push('<a class="al14 r" href="#journal">' + IC.book + '<b class="num">' + a.unbalanced + '</b> قيد غير متوازن</a>');
  var card = function (l, v, cls, sub, href) { return '<a class="k14 ' + (cls || '') + '"' + (href ? ' href="' + href + '"' : '') + '><span>' + l + '</span><b>' + v + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</a>'; };
  return '<div class="d14"><div class="d14h"><select class="inp" id="d14m" aria-label="الشهر">' + moOpts(d.month) + '</select><button class="btn pri big qa14" data-act="qa14">' + IC.plus + 'إضافة سريعة</button><button class="btn" data-act="xl14">' + IC.xls + 'تنزيل إكسل</button></div>' +
    (al.length ? '<div class="als14">' + al.join('') + '</div>' : '<div class="als14"><span class="al14 g">✓ لا توجد تنبيهات</span></div>') +
    '<div class="ks14">' + card('الإيراد', money(d.revenue_cents), 'big', '<span class="num">' + d.trips + '</span> نقلة', '#trips') + card('الربح التقديري', money(d.profit_cents), d.profit_cents >= 0 ? 'g' : 'r', 'بعد حصص السائقين والديزل والمصاريف') +
    card('الديزل', money(d.diesel_cents), '', '', '#diesel') + card('المصاريف', money(d.expenses_cents), '', '', '#opex') + card('السلف', money(d.advances_cents), '', '', '#ledger') + card('صافي مستحقات السائقين', money(d.net_owed_cents), 'b', 'حسب قاعدة ÷٣') + '</div>' +
    (d.drivers.length ? '<div class="tw rsp"><table class="t d14t"><thead><tr><th>السائق</th><th>النقلات</th><th>الإيراد</th><th>الحصة ÷٣</th><th>ثلث الديزل</th><th>السلف</th><th>المصاريف</th><th>الصافي</th></tr></thead><tbody>' + d.drivers.map(function (x) { return '<tr class="click" data-act="d14drv" data-id="' + x.employee_id + '"><td data-l="السائق"><b>' + esc(x.name) + '</b></td><td data-l="النقلات" class="n">' + x.trips + '</td><td data-l="الإيراد" class="n">' + M(x.revenue_cents) + '</td><td data-l="الحصة ÷٣" class="n">' + M(x.share_cents) + '</td><td data-l="ثلث الديزل" class="n">' + M(Math.round(x.diesel_cents / 3)) + '</td><td data-l="السلف" class="n">' + M(x.advances_cents) + '</td><td data-l="المصاريف" class="n">' + M(x.expenses_cents) + '</td><td data-l="الصافي" class="n"><b>' + M(x.net_cents) + '</b></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="muted small">لا توجد نقلات أو حركات للسائقين في هذا الشهر بعد.</div>') +
    (d.top_customers.length ? '<div class="muted small" style="margin-top:10px">أكبر العملاء: ' + d.top_customers.map(function (c) { return esc(c.name) + ' (' + money(c.s) + ')'; }).join('، ') + '</div>' : '') + '</div>';
}
ACT.d14drv = function (el) { var mo = ($('#d14m') || {}).value || moCur(); go('#ledger/' + el.getAttribute('data-id') + '?month=' + mo); };
function _old_loadDash14(mo) { var box = $('#d14'); if (!box) return; api('/api/dash14' + qs({ month: mo })).then(function (d) { box.innerHTML = dash14HTML(d); var s = $('#d14m'); if (s) s.onchange = function () { lastSet('dmo', this.value); loadDash14(this.value); }; }).catch(function (x) { box.innerHTML = '<div class="muted small">' + esc(x.message) + '</div>'; }); }
var _r14Dash = ROUTES.dash; var D14 = null;
function putDash14() {
  if (!can(FIN) || (location.hash && location.hash.indexOf('#dash') !== 0)) return false;
  var ph = $('#view .ph'); if (!ph) return false; if ($('#d14')) return true;
  ph.insertAdjacentHTML('afterend', '<div class="card" id="d14">' + (D14 ? dash14HTML(D14) : '<div class="empty">جاري تحميل ملخص الشهر…</div>') + '</div>');
  if (D14) { var s = $('#d14m'); if (s) s.onchange = function () { loadDash14(this.value); }; }
  return true;
}
function loadDash14(mo) { api('/api/dash14' + qs({ month: mo })).then(function (d) { D14 = d; var box = $('#d14'); if (!box) return; box.innerHTML = dash14HTML(d); var s = $('#d14m'); if (s) s.onchange = function () { loadDash14(this.value); }; }).catch(function (x) { var box = $('#d14'); if (box) box.innerHTML = '<div class="muted small">' + esc(x.message) + '</div>'; }); }
ROUTES.dash = function (p, q) {
  _r14Dash(p, q); if (!can(FIN)) return; var n = 0, loaded = false;
  // the original dashboard renders in steps; keep the month card in place while it settles
  (function tick() { if (putDash14() && !loaded) { loaded = true; loadDash14((D14 && D14.month) || moCur()); } if (n++ < 40 && (!location.hash || location.hash.indexOf('#dash') === 0)) setTimeout(tick, 200); })();
};

// ---------- settings: auto journal toggle ----------
var _r14Set = ROUTES.settings;
ROUTES.settings = function () {
  _r14Set(); if (!can(['admin'])) return; var tries = 0;
  (function put() { var c = $('#view .card'); if (!c) { if (tries++ < 40) return setTimeout(put, 150); return; } if ($('#aj14')) return;
    var on = (S.settings && S.settings.auto_journal) !== 'off';
    c.insertAdjacentHTML('beforebegin', '<div class="card" id="aj14"><h3 style="margin-top:0">القيود التلقائية</h3><label class="sw14"><input type="checkbox" id="ajt"' + (on ? ' checked' : '') + '> إنشاء قيد يومية تلقائي مع كل نقلة وديزل وسلفة ومصروف (يظهر بعلامة «تلقائي»)</label></div>');
    $('#ajt').onchange = function () { var v = this.checked ? 'on' : 'off'; api('/api/settings14', { method: 'PUT', body: { auto_journal: v } }).then(function (r) { S.settings.auto_journal = r.auto_journal; toast(v === 'on' ? 'تم تشغيل القيود التلقائية' : 'تم إيقاف القيود التلقائية'); }).catch(function (x) { toast(x.message, true); }); };
  })();
};
