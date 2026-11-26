/* MGU v1.3 — كشف الحساب PDF + واتساب، توقيع السائق بالإصبع، رفع المصروف من السائق، النسخ الاحتياطي اليومي */
'use strict';
var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function monthAr(m) { var p = String(m || '').split('-'); return p.length === 2 ? MONTHS_AR[+p[1] - 1] + ' ' + p[0] : m; }
var EXPK = { diesel: 'ديزل', expense: 'مصروف', other: 'غيره' };
var EXPST = { pending: ['بانتظار الاعتماد', 'y'], approving: ['بانتظار الاعتماد', 'y'], approved: ['معتمد ✓', 'g'], rejected: ['مرفوض', 'r'] };
IC.sign = svgI('<path d="M3 17c3-1 4-6 6-6s1 5 3 5 3-4 5-4 2 2 4 2"/><path d="M3 21h18"/>');
IC.lock = svgI('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>');
IC.upl = svgI('<path d="M12 16V5M7 10l5-5 5 5"/><path d="M5 20h14"/>');

// ---------- signature pad: touch, pen and mouse (pointer events), undo + clear ----------
function sigPad13(box) {
  box.innerHTML = '<div class="sp13"><canvas aria-label="مساحة التوقيع — وقّع بإصبعك"></canvas><div class="sp13-h">وقّع هنا بإصبعك</div></div><div class="bar" style="margin-top:8px"><button type="button" class="btn sm" data-sp="undo">↶ تراجع</button><button type="button" class="btn sm ghost" data-sp="clear">مسح</button></div>';
  var c = box.querySelector('canvas'), hint = box.querySelector('.sp13-h'); var ctx, dpr, strokes = [], cur = null;
  function size() { var r = c.getBoundingClientRect(); dpr = window.devicePixelRatio || 1; c.width = Math.max(1, Math.round(r.width * dpr)); c.height = Math.max(1, Math.round(r.height * dpr)); ctx = c.getContext('2d'); redraw(); }
  function line(s) { if (!s.length) return; ctx.beginPath(); ctx.moveTo(s[0][0] * dpr, s[0][1] * dpr); if (s.length === 1) ctx.lineTo(s[0][0] * dpr + 0.5, s[0][1] * dpr + 0.5); for (var i = 1; i < s.length; i++) ctx.lineTo(s[i][0] * dpr, s[i][1] * dpr); ctx.stroke(); }
  function redraw() { ctx.clearRect(0, 0, c.width, c.height); ctx.lineWidth = 2.6 * dpr; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#141517'; strokes.forEach(line); hint.hidden = strokes.length > 0; }
  function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  c.addEventListener('pointerdown', function (e) { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (x) {} cur = [pos(e)]; strokes.push(cur); hint.hidden = true; redraw(); });
  c.addEventListener('pointermove', function (e) { if (!cur) return; e.preventDefault(); var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach(function (x) { cur.push(pos(x)); }); redraw(); });
  function up() { cur = null; }
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('lostpointercapture', up);
  box.querySelector('[data-sp=undo]').onclick = function () { strokes.pop(); redraw(); };
  box.querySelector('[data-sp=clear]').onclick = function () { strokes = []; redraw(); };
  setTimeout(size, 30); window.addEventListener('resize', size);
  return {
    empty: function () { var n = 0; strokes.forEach(function (s) { n += s.length; }); return n < 6; },
    blob: function () {
      // tight crop + white-free transparent PNG (dark ink), max 900px wide
      var xs = [], ys = []; strokes.forEach(function (s) { s.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
      var pad = 8, x0 = Math.max(0, Math.min.apply(null, xs) - pad), y0 = Math.max(0, Math.min.apply(null, ys) - pad), x1 = Math.max.apply(null, xs) + pad, y1 = Math.max.apply(null, ys) + pad;
      var w = x1 - x0, h = y1 - y0, s = Math.min(3, 900 / w); var o = document.createElement('canvas'); o.width = Math.round(w * s); o.height = Math.round(h * s);
      var g = o.getContext('2d'); g.lineWidth = 2.6 * s; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#141517';
      strokes.forEach(function (st) { g.beginPath(); g.moveTo((st[0][0] - x0) * s, (st[0][1] - y0) * s); if (st.length === 1) g.lineTo((st[0][0] - x0) * s + 0.5, (st[0][1] - y0) * s + 0.5); for (var i = 1; i < st.length; i++) g.lineTo((st[i][0] - x0) * s, (st[i][1] - y0) * s); g.stroke(); });
      return new Promise(function (res) { o.toBlob(res, 'image/png'); });
    }
  };
}
// a sign sheet: title, what is being signed, the pad, and «اعتماد التوقيع»
function signSheet(title, html, url, ok) {
  var m = modal(title, html + '<div id="spb" style="margin-top:12px"></div><div class="muted tiny" style="margin-top:6px">يُحفظ مع التوقيع: الوقت، المستخدم، نوع الجهاز، وبصمة SHA-256 لمحتوى ' + (url.indexOf('statements') >= 0 ? 'الكشف' : 'القيد') + '. أي تعديل لاحق يلغي التوقيع.</div><div class="err" id="spe"></div><div class="mf"><button class="btn pri" id="spok">' + IC.sign + 'اعتماد التوقيع</button><button class="btn ghost" data-close>إلغاء</button></div>', { nofocus: 1 });
  var pad = sigPad13($('#spb', m));
  $('#spok', m).onclick = function () {
    if (pad.empty()) { $('#spe', m).textContent = 'ارسم توقيعك أولًا'; return; }
    var b = this; b.disabled = true;
    pad.blob().then(function (png) { return api(url, { method: 'POST', body: png, headers: { 'content-type': 'image/png' } }); })
      .then(function () { m.close(); toast('تم حفظ التوقيع ✓'); ok && ok(); })
      .catch(function (x) { $('#spe', m).textContent = x.message; b.disabled = false; });
  };
  return m;
}
function signLedger(r, done) {
  var handed = S.user.role !== 'driver';
  signSheet(handed ? 'توقيع السائق الآن' : 'توقيع القيد', (handed ? '<div class="note" style="margin-bottom:10px">سلّم الجوال للسائق <b>' + esc(r.employee_name || '') + '</b> ليوقّع بإصبعه.</div>' : '') +
    '<dl class="kv"><dt>التاريخ</dt><dd>' + D(r.date) + '</dd><dt>النوع</dt><dd>' + esc(LT[r.type] || '') + '</dd><dt>البيان</dt><dd>' + esc(r.description) + '</dd><dt>المبلغ</dt><dd><b>' + M(r.amount_cents) + '</b> ر.س</dd></dl>', '/api/ledger/' + r.id + '/sign', done);
}
function sigCell(x, h) {
  if (x.sig_id) return '<span class="sig13"><img src="/api/files/' + x.sig_id + '" alt="توقيع" style="height:' + (h || 34) + 'px;max-width:110px;background:#f6f3ec;border-radius:6px">' + (x.sig_at ? '<span class="lockb" title="موقّع بالإصبع ' + esc(String(x.sig_at).slice(0, 16).replace('T', ' ')) + '">' + IC.lock + '</span>' : '') + '</span>';
  if (x.sig_cleared_at && !x.voided) return '<span class="badge y">يحتاج توقيع جديد</span>';
  return '';
}

// ---------- statement PDF: drawn on canvas (browser shapes the Arabic), pages wrapped in a small PDF ----------
var PW = 1240, PH = 1754, PM = 64; // A4 at 150 dpi
function loadImg(src) { return new Promise(function (res) { if (!src) return res(null); var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; }); }
function fetchImg(url) { return fetch(url, { credentials: 'same-origin', headers: { 'x-mgu': '1' } }).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { return b ? loadImg(URL.createObjectURL(b)) : null; }).catch(function () { return null; }); }
function fontsReady() { if (!document.fonts || !document.fonts.load) return Promise.resolve(); return Promise.all(['400', '500', '700'].map(function (w) { return document.fonts.load(w + ' 24px Tajawal', 'كشف حساب 0123'); })).catch(function () {}); }
function F(w, px) { return w + ' ' + px + 'px Tajawal, "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'; }
function wrapText(g, text, maxW) {
  var out = []; String(text || '').split(/\n/).forEach(function (para) { var words = para.split(/\s+/).filter(Boolean); var line = '';
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (g.measureText(t).width <= maxW || !line) { line = t; while (g.measureText(line).width > maxW && line.length > 1) { var cut = line.length - 1; while (cut > 1 && g.measureText(line.slice(0, cut)).width > maxW) cut--; out.push(line.slice(0, cut)); line = line.slice(cut); } } else { out.push(line); line = w; } });
    if (line) out.push(line); });
  return out;
}
function renderStatement(d, opt) {
  opt = opt || {};
  var pages = [], g, y, pageNo = 0;
  var COLS = [['م', 60], ['المبلغ', 150], ['التاريخ', 150], ['البيان', 330], ['التوقيع', 190], ['الملاحظات', 240]];
  var R = PW - PM, CW = PW - 2 * PM;
  function txt(s, x, yy, font, color, align) { g.font = font; g.fillStyle = color || '#141517'; g.textAlign = align || 'right'; g.fillText(s, x, yy); }
  function newPage() {
    var c = document.createElement('canvas'); c.width = PW; c.height = PH; c.dir = 'rtl'; g = c.getContext('2d'); try { g.direction = 'rtl'; } catch (e) {}
    g.textBaseline = 'alphabetic'; g.fillStyle = '#ffffff'; g.fillRect(0, 0, PW, PH); pages.push(c); pageNo++;
    // header: title + employee on the right, company + logo on the left, gold rule
    txt('كشف حساب شهري', R, PM + 44, F(700, 40));
    txt(d.employee.full_name + ' · ' + monthAr(d.month), R, PM + 88, F(500, 25), '#333');
    if (opt.logo) g.drawImage(opt.logo, PM, PM, 92, 96);
    g.textAlign = 'left'; txt('شركة بوابة الآليات المتحدة المحدودة', PM + (opt.logo ? 108 : 0), PM + 44, F(700, 25), '#141517', 'left');
    txt('Machinery Gate United Co. Ltd', PM + (opt.logo ? 108 : 0), PM + 78, F(400, 19), '#555', 'left');
    g.fillStyle = '#FED500'; g.fillRect(PM, PM + 112, CW, 6);
    y = PM + 140;
    if (pageNo === 1) {
      // employee box
      g.strokeStyle = '#141517'; g.lineWidth = 2.5; g.fillStyle = '#FED500'; g.fillRect(PM, y, CW, 42); g.strokeRect(PM, y, CW, 104);
      txt('بيانات الموظف', R - 16, y + 30, F(700, 23));
      var info = [['الاسم: ', d.employee.full_name], ['الرقم الوظيفي: ', d.employee.emp_no || '—'], ['الشهر: ', monthAr(d.month)], ['عدد القيود: ', String(d.entries.length)]];
      var cw = CW / 4; info.forEach(function (p, i) { var x = R - 16 - i * cw; g.font = F(500, 21); g.fillStyle = '#555'; g.textAlign = 'right'; g.fillText(p[0], x, y + 84); var wl = g.measureText(p[0]).width; txt(p[1], x - wl, y + 84, F(700, 21)); });
      y += 128;
    }
    tableHead();
  }
  function tableHead() {
    var x = R; g.lineWidth = 2; g.strokeStyle = '#141517'; g.fillStyle = '#FED500'; g.fillRect(PM, y, CW, 46); g.strokeRect(PM, y, CW, 46);
    COLS.forEach(function (c) { txt(c[0], x - c[1] / 2, y + 31, F(700, 22), '#141517', 'center'); x -= c[1]; if (x > PM) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 46); g.stroke(); } });
    y += 46;
  }
  function footerAll() {
    pages.forEach(function (c, i) { g = c.getContext('2d'); g.fillStyle = '#FED500'; g.fillRect(PM, PH - PM - 34, CW, 3);
      txt('صدر بتاريخ \u2066' + today() + '\u2069' + (opt.by ? ' بواسطة ' + opt.by : '') + ' — شركة بوابة الآليات المتحدة المحدودة — مستند داخلي', R, PH - PM - 4, F(400, 18), '#555');
      txt('صفحة ' + (i + 1) + ' من ' + pages.length, PM, PH - PM - 4, F(500, 18), '#555', 'left'); });
  }
  var LIMIT = PH - PM - 60;
  newPage();
  if (!d.entries.length) { g.strokeStyle = '#555'; g.lineWidth = 1.2; g.strokeRect(PM, y, CW, 70); txt('لا توجد قيود في هذا الشهر', PW / 2, y + 45, F(500, 22), '#333', 'center'); y += 70; }
  d.entries.forEach(function (e, idx) {
    g.font = F(400, 21); var desc = wrapText(g, e.description, COLS[3][1] - 24); var notes = wrapText(g, e.notes || '', COLS[5][1] - 24);
    var typeLbl = (LT[e.type] || '') + (e.type === 'expense' && e.category === 'fuel' ? ' — ديزل' : '');
    var h = Math.max(70, 26 + 28 * (desc.length + 1), 22 + 28 * Math.max(1, notes.length));
    if (y + h > LIMIT) { newPage(); }
    var x = R, cells = [];
    g.lineWidth = 1.2; g.strokeStyle = '#555'; g.strokeRect(PM, y, CW, h);
    COLS.forEach(function (c) { cells.push([x, c[1]]); x -= c[1]; if (x > PM) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h); g.stroke(); } });
    var mid = y + h / 2 + 8;
    txt(String(idx + 1), cells[0][0] - cells[0][1] / 2, mid, F(500, 21), '#141517', 'center');
    txt(money(e.amount_cents), cells[1][0] - cells[1][1] / 2, mid, F(700, 22), '#141517', 'center');
    txt(String(e.date).slice(0, 10), cells[2][0] - cells[2][1] / 2, mid, F(500, 21), '#141517', 'center');
    var ty = y + 30; txt(typeLbl, cells[3][0] - 12, ty, F(500, 17), '#7a6420'); desc.forEach(function (l) { ty += 28; txt(l, cells[3][0] - 12, ty, F(400, 21)); });
    var si = opt.sigs && opt.sigs[e.id];
    if (si) { var sh = Math.min(h - 14, 58), sw = Math.min(cells[4][1] - 16, si.width * sh / si.height); if (sw < si.width * sh / si.height) sh = sw * si.height / si.width; g.drawImage(si, cells[4][0] - cells[4][1] / 2 - sw / 2, y + (h - sh) / 2, sw, sh); }
    else if (e.sig_cleared_at) txt('يحتاج توقيع جديد', cells[4][0] - cells[4][1] / 2, mid, F(500, 16), '#a05a00', 'center');
    var ny = y + 32; notes.forEach(function (l) { txt(l, cells[5][0] - 12, ny, F(400, 20), '#333'); ny += 28; });
    y += h;
  });
  // totals (and الصافي only when the admin allows the driver to see it — never the rule)
  var t = d.totals; var boxH = 150 + (d.show_net ? 76 : 0);
  if (y + 24 + boxH > LIMIT) newPage();
  y += 24; g.lineWidth = 2.5; g.strokeStyle = '#141517'; g.fillStyle = '#FED500'; g.fillRect(PM, y, CW, 42); g.strokeRect(PM, y, CW, boxH);
  txt('الإجماليات', PW / 2, y + 30, F(700, 23), '#141517', 'center');
  var items = [['إجمالي السلف', t.advance], ['إجمالي المصروفات', t.expense, t.diesel ? 'منها ديزل ' + money(t.diesel) : ''], ['الاسترداد', t.refund], ['التسوية', t.settlement]];
  var w4 = CW / 4; items.forEach(function (it, i) { var cx = R - w4 * i - w4 / 2; txt(it[0], cx, y + 78, F(500, 20), '#333', 'center'); txt(money(it[1]), cx, y + 114, F(700, 27), '#141517', 'center'); if (it[2]) txt(it[2], cx, y + 140, F(400, 16), '#555', 'center'); if (i) { g.lineWidth = 1; g.beginPath(); g.moveTo(R - w4 * i, y + 42); g.lineTo(R - w4 * i, y + 150); g.stroke(); } });
  if (d.show_net && d.net_cents !== null && d.net_cents !== undefined) { g.lineWidth = 1.5; g.beginPath(); g.moveTo(PM, y + 150); g.lineTo(R, y + 150); g.stroke(); var nv = d.net_cents; txt('الصافي: ' + money(Math.abs(nv)) + ' ر.س ' + (nv < 0 ? '(عليه)' : nv > 0 ? '(له)' : ''), PW / 2, y + 198, F(700, 28), '#141517', 'center'); }
  y += boxH + 26;
  // acknowledgement «أقر بصحة الكشف»
  var ackH = 190; if (y + ackH > LIMIT) newPage();
  g.lineWidth = 1.5; g.strokeStyle = '#141517'; g.strokeRect(PM, y, CW, ackH);
  txt('أقر أنا / ' + d.employee.full_name + ' بصحة هذا الكشف', R - 20, y + 42, F(700, 23));
  txt('توقيع الموظف:', R - 20, y + 94, F(500, 20), '#333');
  if (opt.stmtSig) { var s2 = opt.stmtSig, hh = 90, ww = Math.min(380, s2.width * hh / s2.height); g.drawImage(s2, R - 190 - ww, y + 64, ww, ww * s2.height / s2.width > hh ? hh : ww * s2.height / s2.width); if (opt.stmtSigAt) txt('وُقّع إلكترونيًا \u2066' + String(opt.stmtSigAt).slice(0, 16).replace('T', ' ') + ' UTC\u2069', R - 20, y + 172, F(400, 16), '#555'); }
  else { g.strokeStyle = '#999'; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(R - 190, y + 140); g.lineTo(R - 600, y + 140); g.stroke(); g.setLineDash([]); }
  txt('اعتماد المحاسب: ____________', PM + 20, y + 94, F(500, 20), '#333', 'left');
  footerAll();
  return pages;
}
function jpegPdf(jpegs) {
  var enc = new TextEncoder(); var chunks = [], off = 0, offs = [];
  function add(x) { var b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); off += b.length; }
  function obj(n, body) { offs[n] = off; add(n + ' 0 obj\n'); body.forEach(add); add('\nendobj\n'); }
  var n = jpegs.length, kids = []; for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
  add('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
  obj(2, ['<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>']);
  jpegs.forEach(function (j, i) {
    var p = 3 + i * 3; var cs = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
    obj(p, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ' + (p + 2) + ' 0 R >> >> /Contents ' + (p + 1) + ' 0 R >>']);
    obj(p + 1, ['<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream']);
    obj(p + 2, ['<< /Type /XObject /Subtype /Image /Width ' + j.w + ' /Height ' + j.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + j.b.length + ' >>\nstream\n', j.b, '\nendstream']);
  });
  var info = 3 + n * 3; obj(info, ['<< /Title (MGU Monthly Statement) /Producer (MGU v1.3) /Creator (MGU) >>']);
  var xref = off; var s = 'xref\n0 ' + (info + 1) + '\n0000000000 65535 f \n'; for (var k = 1; k <= info; k++) s += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
  add(s + 'trailer\n<< /Size ' + (info + 1) + ' /Root 1 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return new Blob(chunks, { type: 'application/pdf' });
}
function canvasJpeg(c) { return new Promise(function (res, rej) { try { c.toBlob(function (b) { if (!b) return rej(new Error('jpeg')); b.arrayBuffer().then(function (ab) { res({ w: c.width, h: c.height, b: new Uint8Array(ab) }); }); }, 'image/jpeg', 0.86); } catch (e) { rej(e); } }); }
function buildStatementPdf(d) {
  var sigs = {}; var jobs = d.entries.filter(function (e) { return e.sig_id; }).map(function (e) { return fetchImg('/api/files/' + e.sig_id).then(function (im) { if (im) sigs[e.id] = im; }); });
  var st = d.statement; var stmtSig = null;
  if (st && st.signed && !st.sig_stale) jobs.push(fetchImg('/api/statements/' + st.id + '/sig').then(function (im) { stmtSig = im; }));
  var logo = null; jobs.push(loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO_LIGHT.replace('<svg ', '<svg width="300" height="310" '))).then(function (im) { logo = im; }));
  return Promise.all(jobs.concat([fontsReady()])).then(function () {
    function go(withLogo) { var pages = renderStatement(d, { sigs: sigs, stmtSig: stmtSig, stmtSigAt: st && st.sig_at, logo: withLogo ? logo : null, by: S.user && S.user.role !== 'driver' ? S.user.name : '' }); return Promise.all(pages.map(canvasJpeg)); }
    return go(true).catch(function () { return go(false); }); // a tainted logo (some Safari builds) → render without it
  }).then(jpegPdf);
}
function stmtWaText(d, url) { return ['السلام عليكم ' + d.employee.full_name + ' 👋', 'كشف حسابك لشهر ' + monthAr(d.month) + ' من «بوابة الآليات المتحدة» جاهز:', url, '', 'الرابط صالح ٣٠ يومًا. وتقدر تفتح كشوفاتك وتوقّع عليها من التطبيق.'].join('\n'); }
function stmtUrl(st) { return location.origin + '/s/' + st.token; }
function downloadBlob(b, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); }
function makeStatement(eid, month) {
  return api('/api/statement-data' + qs({ employee_id: eid, month: month })).then(function (d) {
    return buildStatementPdf(d).then(function (pdf) { return api('/api/statements' + qs({ employee_id: eid, month: month }), { method: 'POST', body: pdf, headers: { 'content-type': 'application/pdf' } }); }).then(function (st) { return { d: d, st: st }; });
  });
}
// ---- staff: statement sheet on the employee ledger page ----
ACT.stmt = function (a) { stmtSheet(+a.getAttribute('data-e'), a.getAttribute('data-m')); };
function stmtSheet(eid, month) {
  api('/api/statement-data' + qs({ employee_id: eid, month: month })).then(function (d) {
    var st = d.statement, live = st && !st.revoked && !st.expired; var t = d.totals;
    var phone = d.employee.phone; var wa = live ? waURL(phone || '', stmtWaText(d, stmtUrl(st))) : '';
    var html = '<div class="grid g3 stm-stats" style="margin-bottom:10px"><div class="card stat br" style="padding:10px 12px"><div class="k">إجمالي السلف</div><div class="v" style="font-size:19px">' + money(t.advance) + '</div></div><div class="card stat" style="padding:10px 12px"><div class="k">إجمالي المصروفات</div><div class="v" style="font-size:19px">' + money(t.expense) + '</div></div><div class="card stat" style="padding:10px 12px"><div class="k">عدد القيود</div><div class="v" style="font-size:19px">' + t.count + '</div></div></div>' +
      '<div class="note gray" style="margin-bottom:10px">' + (d.show_net ? 'الكشف يعرض <b>الصافي النهائي</b> فقط لأن «إظهار الصافي للسائق» مفعّل — بدون القاعدة أو تفاصيل الحسبة.' : 'الكشف يعرض القيود وإجمالياتها فقط — لا يظهر الصافي ولا القاعدة (إعداد «إظهار الصافي للسائق» مطفأ).') + (d.pending ? '<br>لدى السائق <b class="num">' + d.pending + '</b> طلب مصروف بانتظار الاعتماد — لا يدخل في الكشف قبل اعتماده.' : '') + '</div>' +
      (st ? '<dl class="kv"><dt>الرابط</dt><dd>' + (st.revoked ? '<span class="badge r">ملغى</span>' : st.expired ? '<span class="badge r">منتهي</span>' : '<span class="badge g">صالح حتى ' + D(st.expires_at) + '</span>') + '</dd><dt>آخر إنشاء</dt><dd>' + DT(st.pdf_at) + '</dd><dt>توقيع السائق</dt><dd>' + (st.signed ? (st.sig_stale ? '<span class="badge y">تغيّر الكشف بعد التوقيع — يحتاج توقيع جديد</span>' : '<span class="badge g">' + IC.lock + ' موقّع ' + DT(st.sig_at) + (st.sig_mode === 'handed' ? ' (على جهاز ' + esc(st.sig_user_name) + ')' : '') + '</span>') : '<span class="muted">لم يوقّع بعد</span>') + '</dd></dl>' +
        (st.pdf_stale && live ? '<div class="note" style="margin-top:8px">تغيّرت القيود بعد آخر PDF — اضغط «تحديث PDF» (الرابط نفسه يبقى).</div>' : '') + (st.pdf_missing_sig && live && !st.sig_stale ? '<div class="note" style="margin-top:8px">وقّع السائق بعد آخر PDF — اضغط «تحديث PDF» ليظهر التوقيع في الملف.</div>' : '') : '<div class="muted small">لم يُنشأ كشف لهذا الشهر بعد.</div>') +
      '<div class="err" id="ste"></div><div class="stm-acts">' +
      '<button class="btn pri" id="stg">' + IC.pdf + (live ? 'تحديث PDF' : 'إنشاء كشف PDF') + '</button>' +
      (live ? '<a class="btn wa" id="stw" href="' + esc(wa) + '" target="_blank" rel="noopener">📲 إرسال للسائق واتساب</a><a class="btn" href="/api/statements/' + st.id + '/pdf" target="_blank" rel="noopener" download>' + IC.dl + 'تحميل PDF</a><button class="btn" id="stc">نسخ الرابط</button><button class="btn" id="sts">' + IC.sign + 'توقيع السائق الآن</button><button class="btn ghost dng" id="str">إلغاء الرابط</button>' : '') +
      '</div>' + (live && !waNumber(phone) ? '<div class="muted tiny" style="margin-top:6px">لا يوجد جوال للموظف — يفتح واتساب بالنص فقط واختر المحادثة.</div>' : '');
    var m = modal('كشف حساب — ' + d.employee.full_name + ' — ' + monthAr(month), html, { wide: 1, nofocus: 1 });
    function again() { m.close(); stmtSheet(eid, month); }
    $('#stg', m).onclick = function () { var b = this; b.disabled = true; b.textContent = 'جاري إنشاء PDF…'; makeStatement(eid, month).then(function () { toast('تم إنشاء الكشف ✓'); again(); }).catch(function (x) { $('#ste', m).textContent = x.message; b.disabled = false; b.textContent = 'إعادة المحاولة'; }); };
    if (!live) return;
    $('#stc', m).onclick = function () { copyText(stmtUrl(st)).then(function () { toast('تم نسخ الرابط'); }, function () { prompt('انسخ الرابط:', stmtUrl(st)); }); };
    $('#str', m).onclick = function () { if (!confirm('إلغاء رابط الكشف؟ لن يفتح الرابط المرسل للسائق.')) return; api('/api/statements/' + st.id + '/revoke', { body: {} }).then(function () { toast('تم إلغاء الرابط'); again(); }).catch(function (x) { toast(x.message, true); }); };
    $('#sts', m).onclick = function () { m.close(); signSheet('توقيع السائق الآن — أقر بصحة الكشف', '<div class="note" style="margin-bottom:10px">سلّم الجوال للسائق <b>' + esc(d.employee.full_name) + '</b> ليوقّع.</div><p>أقر أنا / <b>' + esc(d.employee.full_name) + '</b> بصحة كشف حساب شهر ' + monthAr(month) + ' (<span class="num">' + t.count + '</span> قيد).</p>', '/api/statements/' + st.id + '/sign', function () { makeStatement(eid, month).then(function () { stmtSheet(eid, month); }).catch(function () { stmtSheet(eid, month); }); }); };
  }).catch(function (x) { toast(x.message, true); });
}
// ---- staff: bulk «إرسال كشوفات الشهر لكل السائقين» ----
ROUTES.statements = function (parts, q) {
  if (!can(FIN)) return location.replace(homeFor());
  var month = q.month || today().slice(0, 7); loading();
  Promise.all([lookup(true), api('/api/statements' + qs({ month: month })), api('/api/ledger' + qs({ from: month + '-01', to: month + '-31' }))]).then(function (r) {
    var sts = {}; r[1].forEach(function (s) { if (!sts[s.employee_id]) sts[s.employee_id] = s; });
    var cnt = {}; r[2].forEach(function (x) { if (!x.voided) cnt[x.employee_id] = (cnt[x.employee_id] || 0) + 1; });
    var emps = S.lk.employees.filter(function (e) { return !e.archived && (/سائق/.test(e.job_title || '') || cnt[e.id] || sts[e.id]); });
    function row(e) { var s = sts[e.id], live = s && !s.revoked && !s.expired;
      return '<div class="li stm-row" data-e="' + e.id + '"><div class="grow"><b>' + esc(e.full_name) + '</b><div class="muted tiny">قيود الشهر: <span class="num">' + (cnt[e.id] || 0) + '</span> · ' + (live ? 'الكشف جاهز' + (s.signed ? ' · ' + (s.sig_stale ? 'يحتاج توقيع جديد' : 'موقّع ✓') : '') + (s.pdf_stale ? ' · <span style="color:#e0b050">تغيّرت القيود</span>' : '') : 'لم يُنشأ') + (waNumber(e.phone) ? '' : ' · لا يوجد جوال') + '</div></div>' +
        (live ? '<a class="btn sm wa" target="_blank" rel="noopener" href="' + esc(waURL(e.phone || '', stmtWaText({ employee: e, month: month }, stmtUrl(s)))) + '">📲 واتساب</a><a class="btn sm ghost" target="_blank" rel="noopener" href="/api/statements/' + s.id + '/pdf">PDF</a>' : '') + '<button class="btn sm ghost" data-act="stmt" data-e="' + e.id + '" data-m="' + month + '">تفاصيل</button></div>'; }
    setView('<div class="ph"><h1>كشوفات الشهر<small>كشف حساب PDF لكل سائق، وزر واتساب لكل واحد</small></h1></div>' +
      '<div class="card"><form class="tools" id="smf" data-nosubmit><label class="f">الشهر<input class="inp" type="month" name="month" value="' + month + '" dir="ltr"></label><button type="button" class="btn pri" id="sma">' + IC.pdf + 'إنشاء كشوفات الشهر لكل السائقين</button></form><div class="muted tiny" id="smp">واتساب ما يسمح بالإرسال التلقائي — بعد الإنشاء اضغط زر واتساب لكل سائق.</div></div>' +
      '<div class="card">' + (emps.length ? '<div class="list">' + emps.map(row).join('') + '</div>' : '<div class="empty">لا يوجد سائقون أو قيود في هذا الشهر</div>') + '</div>');
    $('#smf').addEventListener('change', function () { go('#statements' + qs({ month: readForm($('#smf')).month })); });
    $('#sma').onclick = function () { var b = this; if (!emps.length) return; b.disabled = true; var i = 0, fails = 0;
      (function next() { if (i >= emps.length) { toast('تم إنشاء ' + (emps.length - fails) + ' كشف' + (fails ? ' — تعذر ' + fails : '')); return ROUTES.statements(parts, { month: month }); }
        var e = emps[i++]; $('#smp').textContent = 'جاري إنشاء كشف ' + e.full_name + ' (' + i + ' من ' + emps.length + ')…';
        makeStatement(e.id, month).catch(function () { fails++; }).then(next); })(); };
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};

// ---------- driver: upload an expense with the invoice photo (pending approval) ----------
function compressPhoto(file) {
  return new Promise(function (res) {
    if (!file || !/^image\//.test(file.type || 'image/')) return res(file);
    var img = new Image(); var u = URL.createObjectURL(file);
    img.onload = function () { var s = Math.min(1, 1600 / Math.max(img.width, img.height)); var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { res(b && b.size < (file.size || Infinity) ? b : file); }, 'image/jpeg', 0.78); };
    img.onerror = function () { URL.revokeObjectURL(u); res(file); }; img.src = u;
  });
}
function expenseForm(done) {
  var kind = 'diesel', photo = null;
  var m = modal('رفع مصروف', '<form class="frm1" id="exf" autocomplete="off">' +
    '<div class="exph" id="exph"><label class="btn pri big">' + IC.cam + '<span>تصوير الفاتورة</span><input type="file" accept="image/*" capture="environment" id="excam" hidden></label><label class="btn ghost">' + IC.clip + '<span>من الصور</span><input type="file" accept="image/*" id="exgal" hidden></label><div id="expv" class="expv"></div></div>' +
    '<label class="f">المبلغ (ر.س) <span class="req">*</span><input class="inp big" name="amount" inputmode="decimal" dir="ltr" placeholder="0.00" required></label>' +
    '<div class="f"><span>النوع</span><div class="seg" id="exk"><button type="button" data-k="diesel" class="on">⛽ ديزل</button><button type="button" data-k="expense">مصروف</button><button type="button" data-k="other">غيره</button></div></div>' +
    '<label class="f">البيان <span class="req">*</span><input class="inp" name="description" maxlength="300" placeholder="مثال: ديزل محطة الطريق"></label>' +
    '<label class="f">التاريخ<input class="inp" type="date" name="date" value="' + today() + '" max="' + today() + '" dir="ltr"></label>' +
    '</form><div class="note gray tiny" style="margin-top:8px">يُرسل للإدارة «بانتظار الاعتماد»، ولا يدخل في حسابك قبل اعتماده.</div><div class="err" id="exe"></div><div class="mf"><button class="btn pri" id="exs">' + IC.upl + 'إرسال للاعتماد</button><button class="btn ghost" data-close>إلغاء</button></div>', { nofocus: 1 });
  $$('#exk button', m).forEach(function (b) { b.onclick = function () { kind = b.getAttribute('data-k'); $$('#exk button', m).forEach(function (x) { x.classList.toggle('on', x === b); }); if (kind === 'diesel' && !$('[name=description]', m).value) $('[name=description]', m).placeholder = 'مثال: ديزل محطة الطريق'; }; });
  function pick(e) { var f = e.target.files && e.target.files[0]; if (!f) return; $('#expv', m).innerHTML = '<span class="muted tiny">جاري ضغط الصورة…</span>'; compressPhoto(f).then(function (b) { photo = b; $('#expv', m).innerHTML = '<img src="' + URL.createObjectURL(b) + '" alt="صورة الفاتورة"><span class="muted tiny num">' + Math.round(b.size / 1024) + ' KB</span>'; }); }
  $('#excam', m).onchange = pick; $('#exgal', m).onchange = pick;
  $('[name=amount]', m).addEventListener('input', function (e) { var v = normDigits ? normDigits(e.target.value) : e.target.value; if (v !== e.target.value) e.target.value = v; });
  $('#exs', m).onclick = function () {
    var f = readForm($('#exf', m)); var err = $('#exe', m); err.textContent = '';
    var amt = String(f.amount || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[,،\s]/g, '').replace('٫', '.');
    if (!/^\d+(\.\d{1,2})?$/.test(amt) || +amt <= 0) return err.textContent = 'اكتب المبلغ بالأرقام';
    if (!f.description) { f.description = kind === 'diesel' ? 'ديزل' : ''; if (!f.description) return err.textContent = 'اكتب البيان'; }
    if (!photo && !confirm('ما صوّرت الفاتورة. ترسل بدون صورة؟')) return;
    var b = this; b.disabled = true; b.textContent = 'جاري الإرسال…';
    api('/api/expense-requests', { body: { amount: amt, kind: kind, description: f.description, date: f.date || today() } }).then(function (r) {
      return photo ? api('/api/expense-requests/' + r.id + '/photo', { method: 'POST', body: photo, headers: { 'content-type': photo.type || 'image/jpeg' } }).then(function () { return r; }) : r;
    }).then(function () { m.close(); toast('تم الإرسال ✓ بانتظار اعتماد الإدارة'); done && done(); }).catch(function (x) { err.textContent = x.message; b.disabled = false; b.textContent = 'إرسال للاعتماد'; });
  };
}
function reqCard(x, staff) {
  var s = EXPST[x.status] || [x.status, ''];
  return '<div class="li xr' + (x.status === 'pending' ? ' pend' : '') + '" data-x="' + x.id + '">' + (x.has_photo ? '<a href="/api/expense-requests/' + x.id + '/photo" target="_blank" rel="noopener" class="xth"><img src="/api/expense-requests/' + x.id + '/photo" alt="الفاتورة" loading="lazy"></a>' : '<div class="xth none">' + IC.cam + '</div>') +
    '<div class="grow"><b>' + (staff ? esc(x.employee_name || '') + ' — ' : '') + esc(x.description) + '</b><div class="muted tiny">' + esc(EXPK[x.kind] || '') + ' · ' + D(x.date) + (x.decided_by_name ? ' · ' + esc(x.decided_by_name) : '') + '</div>' +
    (x.status === 'rejected' ? '<div class="tiny" style="color:#f0b3a7">سبب الرفض: ' + esc(x.reason || '') + '</div>' : '') + (x.status === 'approved' && x.approved_amount_cents !== x.amount_cents ? '<div class="tiny muted">المبلغ المعتمد: ' + M(x.approved_amount_cents) + ' (المطلوب ' + M(x.amount_cents) + ')</div>' : '') + '</div>' +
    '<div class="xa"><b class="num">' + money(x.status === 'approved' ? x.approved_amount_cents : x.amount_cents) + '</b><span class="badge ' + s[1] + '">' + s[0] + '</span></div></div>';
}
// ---- staff: «طلبات المصروفات» ----
ROUTES.expreq = function () {
  if (!can(FIN)) return location.replace(homeFor());
  loading();
  api('/api/expense-requests').then(function (rows) {
    var pend = rows.filter(function (x) { return x.status === 'pending' || x.status === 'approving'; }), done = rows.filter(function (x) { return x.status === 'approved' || x.status === 'rejected'; });
    setView('<div class="ph"><h1>طلبات المصروفات<small>مصروفات رفعها السائقون بصورة الفاتورة — لا تدخل في السجل قبل الاعتماد</small></h1></div>' +
      '<div class="card"><h3>بانتظار الاعتماد <span class="badge y num">' + pend.length + '</span></h3>' + (pend.length ? pend.map(function (x) {
        return '<div class="xreq">' + reqCard(x, true) + '<div class="xact"><label class="f">المبلغ المعتمد<input class="inp" data-amt="' + x.id + '" inputmode="decimal" dir="ltr" value="' + (x.amount_cents / 100).toFixed(2) + '"></label><button class="btn pri" data-act="xok" data-id="' + x.id + '">✓ اعتماد</button><button class="btn dng" data-act="xno" data-id="' + x.id + '">رفض + السبب</button></div></div>'; }).join('') : '<div class="empty sm">لا توجد طلبات بانتظار الاعتماد</div>') + '</div>' +
      '<div class="card"><h3>تمت مراجعتها</h3>' + (done.length ? '<div class="list">' + done.map(function (x) { return reqCard(x, true); }).join('') + '</div>' : '<div class="empty sm">لا توجد سجلات</div>') + '</div>');
  }).catch(function (x) { setView('<div class="card">' + esc(x.message) + '</div>'); });
};
ACT.xok = function (a) { var id = a.getAttribute('data-id'); var v = $('[data-amt="' + id + '"]').value; a.disabled = true; api('/api/expense-requests/' + id + '/approve', { body: { amount: normDigits ? normDigits(v) : v } }).then(function (r) { toast('تم الاعتماد ✓ وأضيف للسجل'); S.notif.at = 0; loadNotif(true); ROUTES.expreq(); }).catch(function (x) { toast(x.message, true); a.disabled = false; }); };
ACT.xno = function (a) { var id = a.getAttribute('data-id'); askReason('رفض طلب المصروف', 'سبب الرفض (يظهر للسائق)').then(function (rs) { if (!rs) return; api('/api/expense-requests/' + id + '/reject', { body: { reason: rs } }).then(function () { toast('تم الرفض'); S.notif.at = 0; loadNotif(true); ROUTES.expreq(); }).catch(function (x) { toast(x.message, true); }); }); };

// ---------- driver home additions ----------
function driverExtras(d) {
  var box = $('#v13d'); if (!box) return;
  Promise.all([api('/api/statements').catch(function () { return []; }), api('/api/expense-requests').catch(function () { return []; })]).then(function (r) {
    var sts = r[0], reqs = r[1];
    box.innerHTML = '<div class="card drv-up"><button class="btn pri big" data-act="exup">' + IC.cam + 'رفع مصروف بصورة الفاتورة</button><div class="muted tiny" style="margin-top:6px">ديزل أو مصروف — يوصل للإدارة للاعتماد</div></div>' +
      '<div class="card"><h3>' + IC.pdf + 'كشوفاتي الشهرية</h3>' + (sts.length ? '<div class="list">' + sts.map(function (s) { return '<div class="li"><div class="grow"><b>' + monthAr(s.month) + '</b><div class="muted tiny">' + (s.signed ? IC.lock + ' وقّعت ' + DT(s.sig_at) : 'لم توقّع بعد') + '</div></div><a class="btn sm" target="_blank" rel="noopener" href="/api/statements/' + s.id + '/pdf">فتح PDF</a>' + (!s.signed ? '<button class="btn sm pri" data-act="stsig" data-id="' + s.id + '" data-m="' + s.month + '">' + IC.sign + 'أقر بصحة الكشف</button>' : '') + '</div>'; }).join('') + '</div>' : '<div class="empty sm">لا توجد كشوفات بعد — ترسلها الإدارة لك شهريًا</div>') + '</div>' +
      '<div class="card"><h3>' + IC.upl + 'طلبات المصروفات</h3>' + (reqs.length ? '<div class="list">' + reqs.map(function (x) { return reqCard(x, false); }).join('') + '</div>' : '<div class="empty sm">لا توجد طلبات</div>') + '</div>';
  });
}
ACT.exup = function () { expenseForm(function () { ROUTES.me(); }); };
ACT.stsig = function (a) { var id = a.getAttribute('data-id'), mo = a.getAttribute('data-m'); api('/api/statement-data' + qs({ month: mo })).then(function (d) { var t = d.totals;
  signSheet('أقر بصحة الكشف', '<p>أقر أنا / <b>' + esc(d.employee.full_name) + '</b> بصحة كشف حساب شهر ' + monthAr(mo) + '.</p><dl class="kv"><dt>عدد القيود</dt><dd class="num">' + t.count + '</dd><dt>إجمالي السلف</dt><dd>' + M(t.advance) + '</dd><dt>إجمالي المصروفات</dt><dd>' + M(t.expense) + '</dd>' + (d.show_net && d.net_cents !== null ? '<dt>الصافي</dt><dd>' + M(Math.abs(d.net_cents)) + ' ' + netWord(d.net_cents) + '</dd>' : '') + '</dl><a class="btn sm ghost" target="_blank" rel="noopener" href="/api/statements/' + id + '/pdf">فتح الكشف PDF</a>', '/api/statements/' + id + '/sign', function () { ROUTES.me(); }); }).catch(function (x) { toast(x.message, true); }); };
ACT.lsign = function (a) { var id = +a.getAttribute('data-id'); var r = (S.myLedger || []).find(function (x) { return x.id === id; }); if (r) signLedger(r, function () { ROUTES.me(); }); };

// ---------- settings → daily backups (admin) ----------
function backupsCard() { return '<div class="card" id="bk13"><h3>' + IC.shield + 'النسخ الاحتياطي اليومي التلقائي</h3><div class="muted small">جاري التحميل…</div></div>'; }
function loadBackups() {
  var box = $('#bk13'); if (!box) return;
  api('/api/backups').then(function (r) {
    box.innerHTML = '<h3>' + IC.shield + 'النسخ الاحتياطي اليومي التلقائي</h3>' +
      '<p class="muted small" style="margin-top:-4px">نسخة كاملة من قاعدة البيانات تُحفظ تلقائيًا كل يوم (مع أول استخدام للنظام في اليوم بتوقيت الرياض)، ويُحتفظ بآخر <span class="num">' + r.keep_days + '</span> يومًا وتُحذف الأقدم تلقائيًا.</p>' +
      (r.warn ? '<div class="note" style="margin-bottom:10px;border-color:#c77">⚠️ ' + (r.last ? 'آخر نسخة عمرها <b class="num">' + r.age_days + '</b> أيام' : 'لا توجد نسخة احتياطية بعد') + ' — اضغط «نسخة الآن».</div>' : '') +
      '<div class="bar" style="margin-bottom:10px"><span>آخر نسخة: <b>' + (r.last ? '<span class="num">' + r.last.day + '</span> (' + Math.round(r.last.size / 1024) + ' KB)' : '—') + '</b></span><span class="sp"></span><button class="btn sm" id="bkn">نسخة الآن</button></div>' +
      (r.items.length ? '<div class="list">' + r.items.map(function (b) { return '<div class="li"><div class="grow"><b class="num">' + b.day + '</b><div class="muted tiny num">' + (b.size / 1024).toFixed(1) + ' KB · ' + DT(b.uploaded) + '</div></div><a class="btn sm ghost" href="/api/backups/' + b.day + '" download="mgu-backup-' + b.day + '.json">' + IC.dl + 'تحميل</a><button class="btn sm" data-act="bkr" data-d="' + b.day + '">استرجاع</button></div>'; }).join('') + '</div>' : '<div class="empty sm">لا توجد نسخ يومية بعد</div>') +
      '<div id="bkp"></div>';
    $('#bkn', box).onclick = function () { var b = this; b.disabled = true; api('/api/backups/run', { body: {} }).then(function () { toast('تم حفظ نسخة اليوم ✓'); loadBackups(); }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
  }).catch(function (x) { box.innerHTML = '<div class="err">' + esc(x.message) + '</div>'; });
}
ACT.bkr = function (a) { var day = a.getAttribute('data-d'); var out = $('#bkp'); out.innerHTML = '<div class="empty sm">جاري تحميل نسخة ' + day + '…</div>'; api('/api/backups/' + day).then(function (data) { previewRestore(data, out); }).catch(function (x) { out.innerHTML = '<div class="err">' + esc(x.message) + '</div>'; }); };
// the same merge-safe restore with preview as v1.1, for any backup object
function previewRestore(data, out) {
  out.innerHTML = '<div class="empty sm">جاري المعاينة…</div>';
  api('/api/restore', { body: { data: data, apply: false } }).then(function (r) {
    out.innerHTML = '<div class="note gray" style="margin:10px 0">نسخة بتاريخ <span class="num">' + esc((r.backup_exported_at || '').slice(0, 16).replace('T', ' ')) + '</span> — سيُضاف <b class="num rst-added">' + r.total_added + '</b> سجلًا' + (r.total_conflicts ? '، و<b class="num">' + r.total_conflicts + '</b> سجلًا مختلفًا سيبقى كما هو في النظام' : '') + '.</div>' + rstTable(r) + (r.total_added ? '<button class="btn pri" id="rsa2" style="margin-top:10px">تأكيد الاسترجاع (إضافة ' + r.total_added + ' سجلًا)</button>' : '<div class="muted small" style="margin-top:8px">لا يوجد ما يُضاف — كل السجلات موجودة.</div>');
    var b = $('#rsa2', out); if (b) b.onclick = function () { if (!confirm('تأكيد إضافة ' + r.total_added + ' سجلًا من النسخة الاحتياطية؟ لن يُستبدل أي سجل موجود.')) return; b.disabled = true; api('/api/restore', { body: { data: data, apply: true } }).then(function (r2) { out.innerHTML = '<div class="note" style="margin:10px 0">✓ تم الاسترجاع: أضيف <b class="num">' + r2.total_added + '</b> سجلًا.</div>' + rstTable(r2); S.lk = null; }).catch(function (x) { toast(x.message, true); b.disabled = false; }); };
  }).catch(function (x) { out.innerHTML = '<div class="err">' + esc(x.message) + '</div>'; });
}
RST_AR.statements = 'كشوفات الحساب'; RST_AR.expense_requests = 'طلبات المصروفات';

// ---------- wiring into the existing screens ----------
NAV_G[2][1].push(['#expreq', 'طلبات المصروفات', 'cam', FIN], ['#statements', 'كشوفات الشهر', 'pdf', FIN]);
var _rSettings = ROUTES.settings;
ROUTES.settings = function () { _rSettings(); if (can(['admin'])) { var anchor = $('#bj'); var card = anchor && anchor.closest('.card'); if (card) { card.insertAdjacentHTML('afterend', backupsCard()); loadBackups(); } } };
var _rDash = ROUTES.dash;
ROUTES.dash = function (p, q) { _rDash(p, q); api('/api/notifications').then(function (r) { var n = r.pending_requests || 0; var v = $('#view'); if (!v || location.hash.indexOf('#dash') !== 0 && location.hash) return;
  var tries = 0; (function put() { var g = $('#view .grid.g4'); if (!g) { if (tries++ < 30) return setTimeout(put, 150); return; } if ($('#xcard')) return; g.insertAdjacentHTML('afterbegin', '<a class="card stat xstat' + (n ? ' hot' : '') + '" id="xcard" href="#expreq"><div class="k">طلبات المصروفات بانتظار الاعتماد</div><div class="v">' + n + '</div><div class="s">' + (n ? 'اضغط للمراجعة والاعتماد' : 'لا توجد طلبات جديدة') + '</div></a>'); })(); }).catch(function () {}); };
var _rMe = ROUTES.me;
ROUTES.me = function () { _rMe(); var tries = 0; (function put() { var v = $('#view .ph'); if (!v || !$('#view .card')) { if (tries++ < 40) return setTimeout(put, 150); return; } if ($('#v13d')) return; v.insertAdjacentHTML('afterend', '<div id="v13d"></div>'); driverExtras(); })(); };
