/* MGU v1.4 — «تنزيل إكسل» engine. Fills the 13-sheet template client-side. No deps. */
(function () {
  'use strict';
  var TEMPLATE_PARTS = ["./xl/mgu-template.p0.json?v=1.4", "./xl/mgu-template.p1.json?v=1.4", "./xl/mgu-template.p2.json?v=1.4", "./xl/mgu-template.p3.json?v=1.4", "./xl/mgu-template.p4.json?v=1.4", "./xl/mgu-template.p5.json?v=1.4", "./xl/mgu-template.p6.json?v=1.4", "./xl/mgu-template.p7.json?v=1.4"];
  var MAX_ROWS = 1000, F0 = 5;
  var tplPromise = null;

  function loadTemplate() {
    if (!tplPromise) {
      tplPromise = Promise.all(TEMPLATE_PARTS.map(function (u) {
        return fetch(u, { credentials: 'same-origin' }).then(function (r) {
          if (!r.ok) throw new Error('template HTTP ' + r.status);
          return r.json();
        });
      })).then(function (parts) {
        return Object.assign.apply(Object, [{}].concat(parts));
      }).catch(function (e) { tplPromise = null; throw e; });
    }
    return tplPromise;
  }

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function colNum(L) { var n = 0; for (var i = 0; i < L.length; i++) n = n * 26 + (L.charCodeAt(i) - 64); return n; }
  function colLet(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; }
  function isEmpty(v) { return v === null || v === undefined || (typeof v === 'string' && v.trim() === '') || (typeof v === 'number' && !isFinite(v)); }
  function dateSerial(v) {
    if (v instanceof Date && !isNaN(v)) return Math.round((Date.UTC(v.getFullYear(), v.getMonth(), v.getDate()) - Date.UTC(1899, 11, 30)) / 86400000);
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(v).trim());
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    if (isNaN(t)) return null;
    return Math.round((t - Date.UTC(1899, 11, 30)) / 86400000);
  }
  function toNum(v) {
    if (typeof v === 'number') return isFinite(v) ? v : null;
    var s = String(v).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x660; })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x6F0; })
      .replace(/[,\u066C\s]/g, '').replace(/\u066B/g, '.');
    if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
    return +s;
  }
  // spec: {k:'s'|'S'|'n'|'d'|'a', v:value} -> cell xml (keeps style)
  function cellXml(ref, s, k, v) {
    var sa = s ? ' s="' + s + '"' : '';
    if (k === 'blank') return '<c r="' + ref + '"' + sa + '/>';
    if (k === 'd' && typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + sa + '><v>' + Math.floor(v) + '</v></c>';
    if (k === 'd') { var ds = dateSerial(v); if (ds !== null) return '<c r="' + ref + '"' + sa + '><v>' + ds + '</v></c>'; k = 's'; }
    if (k === 'n' || (k === 'a' && typeof v === 'number')) { var n = toNum(v); if (n !== null) return '<c r="' + ref + '"' + sa + '><v>' + n + '</v></c>'; }
    if (typeof v === 'boolean') v = v ? 'نعم' : 'لا';
    return '<c r="' + ref + '"' + sa + ' t="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
  }

  // ---------- sheet xml rewriting ----------
  var CELL_RE = /<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
  function styleOf(attrs) { var m = / s="(\d+)"/.exec(attrs); return m ? m[1] : null; }

  // writes: {rowNum: {colNum: {k, v, s?}}}
  function applyWrites(xml, writes) {
    var rowsLeft = {}; Object.keys(writes).forEach(function (r) { rowsLeft[r] = true; });
    if (!Object.keys(rowsLeft).length) return xml;
    function rebuildRow(rnum, inner) {
      var w = writes[rnum], cells = [], seen = {};
      inner = inner || '';
      inner.replace(CELL_RE, function (all, L, R, attrs) {
        var c = colNum(L);
        if (w[c]) {
          var sp = w[c]; seen[c] = true;
          cells.push([c, cellXml(L + R, sp.s != null ? sp.s : styleOf(attrs), sp.k, sp.v)]);
        } else cells.push([c, all]);
        return all;
      });
      Object.keys(w).forEach(function (ck) {
        var c = +ck; if (seen[c]) return;
        cells.push([c, cellXml(colLet(c) + rnum, w[c].s || null, w[c].k, w[c].v)]);
      });
      cells.sort(function (a, b) { return a[0] - b[0]; });
      return cells.map(function (x) { return x[1]; }).join('');
    }
    var sdStart = xml.indexOf('<sheetData>'), sdEnd = xml.indexOf('</sheetData>');
    if (sdStart < 0) { // <sheetData/>
      var e = xml.indexOf('<sheetData/>'); if (e < 0) return xml;
      xml = xml.slice(0, e) + '<sheetData></sheetData>' + xml.slice(e + 12);
      sdStart = xml.indexOf('<sheetData>'); sdEnd = xml.indexOf('</sheetData>');
    }
    var head = xml.slice(0, sdStart + 11), body = xml.slice(sdStart + 11, sdEnd), tail = xml.slice(sdEnd);
    body = body.replace(/<row r="(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g, function (all, r, attrs, inner) {
      if (!writes[r]) return all;
      delete rowsLeft[r];
      return '<row r="' + r + '"' + attrs + '>' + rebuildRow(r, inner) + '</row>';
    });
    var missing = Object.keys(rowsLeft).map(Number).sort(function (a, b) { return a - b; });
    missing.forEach(function (r) {
      var rowXml = '<row r="' + r + '">' + rebuildRow(String(r), '') + '</row>';
      var re = /<row r="(\d+)"/g, m, pos = body.length;
      while ((m = re.exec(body))) { if (+m[1] > r) { pos = m.index; break; } }
      body = body.slice(0, pos) + rowXml + body.slice(pos);
    });
    return head + body + tail;
  }
  function readCellStyles(xml, rnum, cols) {
    var out = {}, re = new RegExp('<row r="' + rnum + '"[^>]*>([\\s\\S]*?)</row>'), m = re.exec(xml);
    if (!m) return out;
    m[1].replace(CELL_RE, function (all, L, R, attrs) { var c = colNum(L); if (cols.indexOf(c) >= 0) out[c] = styleOf(attrs); return all; });
    return out;
  }
  function stripCachedValues(xml) {
    return xml.replace(/(<c r="[A-Z]+\d+")([^>]*)>(<f>[\s\S]*?<\/f>|<f[^>]*\/>|<f [^>]*>[\s\S]*?<\/f>)<v>[^<]*<\/v>/g, function (all, a, attrs, f) {
      return a + attrs.replace(/ t="(?:str|e|b|n)"/, '') + '>' + f;
    }).replace(/<\/f><v\/>/g, '</f>');
  }

  // ---------- layout ----------
  var SHEETS = {
    drivers:  { name: 'السائقين', cols: 'ABCDEFGHIJKL', kinds: 'asSsSSddsdss',
                keys: ['code','name','iqama','nationality','phone','license_no','license_exp','iqama_exp','vehicle','hire_date','status','notes'] },
    vehicles: { name: 'المعدات والمركبات', cols: 'ABCDEFGHIJK', kinds: 'SssnSsdddss',
                keys: ['plate','type','make_model','year','chassis','driver','istimara_exp','insurance_exp','fahs_exp','status','notes'] },
    trips:    { name: 'النقليات والرحلات', cols: 'ABCDEFGHIJK', kinds: 'dSssssssnss',
                keys: ['date','invoice','driver','vehicle','customer','from','to','equipment','price','pay_status','notes'] },
    diesel:   { name: 'الديزل', cols: 'ABCDEGHI', kinds: 'dssnnsSs',
                keys: ['date','driver','vehicle','liters','amount','station','receipt','notes'] },
    advances: { name: 'السلف', cols: 'ABCDEFGI', kinds: 'dsnsssns',
                keys: ['date','driver','amount','reason','approved_by','pay_method','repaid','notes'] },
    expenses: { name: 'المصاريف', cols: 'ABCDEFGHI', kinds: 'dsssnsSss',
                keys: ['date','category','driver','vehicle','amount','pay_method','receipt','deduct','notes'] },
    journal:  { name: 'القيود اليومية', cols: 'ABCDEFGH', kinds: 'adssnnsS',
                keys: ['entry_no','date','account_label','description','debit','credit','ref','doc_no'] }
  };
  var SET_NAME = 'الإعدادات', STM_NAME = 'كشف حساب السائق', COA_NAME = 'دليل الحسابات';
  var SETTINGS = { company: ['B3','s'], company_en: ['B4','s'], cr: ['B5','S'], vat: ['B6','S'], phone: ['B7','S'], address: ['B8','s'],
                   month: ['B9','n'], year: ['B10','n'], share_div: ['B14','n'], diesel_div: ['B15','n'] };
  var LIST_ROW0 = 19, LIST_ROWS = 100, COA_ROW0 = 5, COA_ROW1 = 204;

  function rowVals(row, keys) {
    if (Array.isArray(row)) return row;
    if (row && typeof row === 'object') return keys.map(function (k) { return row[k]; });
    return [];
  }
  function kindFix(k, v) { // 'S' = forced text
    if (k === 'S') return { k: 's', v: (typeof v === 'number') ? String(v) : v };
    return { k: k, v: v };
  }
  function addWrite(writes, r, c, k, v, s) {
    if (!writes[r]) writes[r] = {};
    writes[r][c] = { k: k, v: v, s: s };
  }

  // ---------- workbook map ----------
  function sheetPaths(files) {
    var wb = files['xl/workbook.xml'], rels = files['xl/_rels/workbook.xml.rels'], map = {}, rid = {};
    rels.replace(/<Relationship\b[^>]*>/g, function (tag) {
      var id = /\bId="([^"]+)"/.exec(tag), t = /\bTarget="([^"]+)"/.exec(tag);
      if (id && t) {
        var p = t[1];
        p = p.charAt(0) === '/' ? p.slice(1) : 'xl/' + p.replace(/^\.\//, '');
        rid[id[1]] = p;
      }
      return tag;
    });
    wb.replace(/<sheet\b[^>]*>/g, function (tag) {
      var n = /\bname="([^"]*)"/.exec(tag), id = /\br:id="([^"]+)"/.exec(tag);
      if (n && id) map[unesc(n[1])] = rid[id[1]];
      return tag;
    });
    return map;
  }
  function unesc(s) {
    return s.replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(+d); })
      .replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }

  // ---------- fill ----------
  function fill(tpl, data) {
    data = data || {};
    var files = {}; Object.keys(tpl).forEach(function (k) { files[k] = tpl[k]; });
    var paths = sheetPaths(files), dropped = {};
    function sheetFile(name) { var p = paths[name]; if (!p || files[p] == null) throw new Error('sheet not found: ' + name); return p; }
    var writesBy = {};
    function W(name) { var p = sheetFile(name); return writesBy[p] || (writesBy[p] = {}); }

    // settings
    if (data.settings) {
      var w = W(SET_NAME);
      Object.keys(SETTINGS).forEach(function (key) {
        var v = data.settings[key]; if (isEmpty(v)) return;
        var ref = SETTINGS[key], m = /^([A-Z]+)(\d+)$/.exec(ref[0]), kf = kindFix(ref[1], v);
        addWrite(w, m[2], colNum(m[1]), kf.k, kf.v);
      });
    }
    // lists
    if (data.lists && Array.isArray(data.lists.customers)) {
      var cl = data.lists.customers.filter(function (x) { return !isEmpty(x); });
      if (cl.length > LIST_ROWS) { dropped.customers = cl.length - LIST_ROWS; cl = cl.slice(0, LIST_ROWS); }
      var ws = W(SET_NAME);
      cl.forEach(function (name, i) { addWrite(ws, String(LIST_ROW0 + i), 1, 's', String(name)); });
    }
    // data sheets
    Object.keys(SHEETS).forEach(function (key) {
      var rows = data[key]; if (!Array.isArray(rows) || !rows.length) return;
      var cfg = SHEETS[key];
      if (rows.length > MAX_ROWS) { dropped[key] = rows.length - MAX_ROWS; rows = rows.slice(0, MAX_ROWS); }
      var w = W(cfg.name);
      rows.forEach(function (row, i) {
        var vals = rowVals(row, cfg.keys), r = String(F0 + i);
        for (var j = 0; j < cfg.cols.length; j++) {
          var v = vals[j]; if (isEmpty(v)) continue;
          var kf = kindFix(cfg.kinds.charAt(j), v);
          addWrite(w, r, colNum(cfg.cols.charAt(j)), kf.k, kf.v);
        }
      });
    });
    // chart of accounts (replaces seeded rows)
    if (Array.isArray(data.accounts) && data.accounts.length) {
      var coaP = sheetFile(COA_NAME), coaXml = files[coaP];
      var stMain = readCellStyles(coaXml, COA_ROW0, [1, 2, 3, 4]);   // row 5 = main account «الأصول»
      var stSub = readCellStyles(coaXml, COA_ROW0 + 1, [1, 2, 3, 4]); // row 6 = sub account
      var acc = data.accounts, cap = COA_ROW1 - COA_ROW0 + 1;
      if (acc.length > cap) { dropped.accounts = acc.length - cap; acc = acc.slice(0, cap); }
      var wc = W(COA_NAME);
      for (var r = COA_ROW0; r <= COA_ROW1; r++) {
        var a = acc[r - COA_ROW0], vals = a ? rowVals(a, ['code', 'name', 'type', 'nature']) : [];
        var code = isEmpty(vals[0]) ? '' : String(vals[0]).trim();
        var st = code.length === 1 ? stMain : stSub;
        for (var c = 1; c <= 4; c++) {
          var v = vals[c - 1];
          if (isEmpty(v)) addWrite(wc, String(r), c, 'blank', null, st[c]);
          else addWrite(wc, String(r), c, 's', c === 1 ? code : String(v), st[c]);
        }
      }
    }
    // statement driver
    if (!isEmpty(data.statement_driver)) addWrite(W(STM_NAME), '5', 3, 's', String(data.statement_driver));

    Object.keys(writesBy).forEach(function (p) { files[p] = applyWrites(files[p], writesBy[p]); });
    // formulas: drop stale caches everywhere
    Object.keys(paths).forEach(function (n) { var p = paths[n]; if (files[p] && files[p].indexOf('<v>') >= 0) files[p] = stripCachedValues(files[p]); });
    // force full recalculation on open
    var wbx = files['xl/workbook.xml'];
    if (/<calcPr\b/.test(wbx)) {
      wbx = wbx.replace(/<calcPr\b([^>]*?)(\/?)>/, function (all, attrs, sl) {
        attrs = attrs.replace(/\s+fullCalcOnLoad="[^"]*"/, '');
        return '<calcPr' + attrs + ' fullCalcOnLoad="1"' + sl + '>';
      });
    } else if (wbx.indexOf('</definedNames>') >= 0) {
      wbx = wbx.replace('</definedNames>', '</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/>');
    } else {
      wbx = wbx.replace('</sheets>', '</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/>');
    }
    files['xl/workbook.xml'] = wbx;
    // modified time
    if (files['docProps/core.xml']) {
      var iso = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
      files['docProps/core.xml'] = files['docProps/core.xml'].replace(/(<dcterms:modified[^>]*>)[^<]*(<\/dcterms:modified>)/, '$1' + iso + '$2');
    }
    return { files: files, dropped: dropped };
  }

  // ---------- zip ----------
  var CRC_T = null;
  function crc32(u8) {
    if (!CRC_T) { CRC_T = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC_T[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) crc = CRC_T[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function canDeflate() {
    try { if (typeof CompressionStream === 'undefined') return false; new CompressionStream('deflate-raw'); return true; } catch (e) { return false; }
  }
  function deflate(u8) {
    var cs = new CompressionStream('deflate-raw');
    return new Response(new Blob([u8]).stream().pipeThrough(cs)).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  function b64ToU8(s) {
    var bin = atob(s), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  function zip(files) {
    var enc = new TextEncoder(), useDeflate = canDeflate();
    var names = Object.keys(files);
    // [Content_Types].xml first (conventional)
    names.sort(function (a, b) { return (a === '[Content_Types].xml' ? -1 : 0) - (b === '[Content_Types].xml' ? -1 : 0); });
    var d = new Date(), dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
        dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    var entries = names.map(function (n) {
      var v = files[n], raw = (typeof v === 'string' && v.slice(0, 4) === 'b64:') ? b64ToU8(v.slice(4)) : enc.encode(v);
      return { name: enc.encode(n), raw: raw, crc: crc32(raw) };
    });
    var jobs = entries.map(function (e) {
      if (!useDeflate || e.raw.length < 64) { e.method = 0; e.data = e.raw; return Promise.resolve(); }
      return deflate(e.raw).then(function (c) {
        if (c.length < e.raw.length) { e.method = 8; e.data = c; } else { e.method = 0; e.data = e.raw; }
      }, function () { e.method = 0; e.data = e.raw; });
    });
    return Promise.all(jobs).then(function () {
      var parts = [], central = [], offset = 0;
      entries.forEach(function (e) {
        var h = new DataView(new ArrayBuffer(30));
        h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
        h.setUint16(8, e.method, true); h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true);
        h.setUint32(14, e.crc, true); h.setUint32(18, e.data.length, true); h.setUint32(22, e.raw.length, true);
        h.setUint16(26, e.name.length, true); h.setUint16(28, 0, true);
        parts.push(new Uint8Array(h.buffer), e.name, e.data);
        var c = new DataView(new ArrayBuffer(46));
        c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
        c.setUint16(10, e.method, true); c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true);
        c.setUint32(16, e.crc, true); c.setUint32(20, e.data.length, true); c.setUint32(24, e.raw.length, true);
        c.setUint16(28, e.name.length, true); c.setUint16(30, 0, true); c.setUint16(32, 0, true);
        c.setUint16(34, 0, true); c.setUint16(36, 0, true); c.setUint32(38, 0, true); c.setUint32(42, offset, true);
        central.push(new Uint8Array(c.buffer), e.name);
        offset += 30 + e.name.length + e.data.length;
      });
      var cdSize = central.reduce(function (s, u) { return s + u.length; }, 0);
      var end = new DataView(new ArrayBuffer(22));
      end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
      end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
      return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]),
        { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    });
  }

  function build(data) {
    return loadTemplate().then(function (tpl) {
      var res = fill(tpl, data);
      return zip(res.files).then(function (blob) {
        try { blob.dropped = res.dropped; } catch (e) {}
        return blob;
      });
    });
  }

  window.MGUXL = { version: '1.4', templateUrl: TEMPLATE_URL, build: build, preload: loadTemplate, _fill: fill };
})();
