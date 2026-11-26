/* MGU v1.2 — standalone pages: /activate (single-use link from WhatsApp) and /help. No framework, no SW interception. */
(function () {
  try { var t = localStorage.getItem('mgu-theme'); if (t && /^[a-z0-9-]{1,24}$/.test(t)) document.documentElement.setAttribute('data-theme', t); } catch (e) {}
  function $(s) { return document.querySelector(s); }
  function show(id, on) { var el = document.getElementById(id); if (el) el.hidden = !on; }
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inApp = /WhatsApp|FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|; wv\)/.test(ua) || (isIOS && !/Safari\//.test(ua));
  var standalone = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var evt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); evt = e; var b = document.getElementById('instb'); if (b) b.hidden = false; });

  function help() {
    function sel() { var h = (location.hash || '').slice(1); if (h !== 'staff') h = 'driver'; show('p-driver', h === 'driver'); show('p-staff', h === 'staff'); $('#t-driver').classList.toggle('on', h === 'driver'); $('#t-staff').classList.toggle('on', h === 'staff'); }
    window.addEventListener('hashchange', sel); sel();
  }

  function activate() {
    var tok = new URLSearchParams(location.search).get('t') || '';
    function err(msg) { show('st-load', false); show('af', false); show('st-err', true); $('#errmsg').textContent = msg; }
    function step(n) { ['s1', 's2', 's3'].forEach(function (id, i) { var el = document.getElementById(id); el.className = i + 1 < n ? 'ok' : i + 1 === n ? 'on' : ''; }); }
    if (!tok) return err('الرابط ناقص. افتح الرابط كاملًا من رسالة واتساب.');
    fetch('/api/activate?t=' + encodeURIComponent(tok), { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'تعذّر التحقق من الرابط'); return j; }); }).then(function (a) {
      show('st-load', false); show('af', true);
      $('#nm').textContent = a.name; $('#username').value = a.username;
      setTimeout(function () { if (window.innerWidth > 700) $('#pw1').focus(); }, 60);
    }).catch(function (e) { err(e.message || 'تعذّر الاتصال. تحقق من الإنترنت وأعد فتح الرابط.'); });
    $('#af').addEventListener('submit', function (e) {
      e.preventDefault(); var p1 = $('#pw1').value, p2 = $('#pw2').value, er = $('#er');
      if (p1.length < 8) return er.textContent = 'كلمة المرور يجب ألا تقل عن ٨ أحرف';
      if (p1 !== p2) return er.textContent = 'الكلمتان غير متطابقتين';
      var b = $('#sb'); b.disabled = true; er.textContent = '';
      fetch('/api/activate', { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'x-mgu': '1', 'content-type': 'application/json' }, body: JSON.stringify({ t: tok, password: p1 }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var x = new Error(j.error || 'تعذّر التفعيل'); x.status = r.status; throw x; } return j; }); })
        .then(function (j) {
          try { localStorage.setItem('mgu-user', j.user.username); } catch (x) {}
          if (window.PasswordCredential && navigator.credentials && navigator.credentials.store) { try { navigator.credentials.store(new PasswordCredential({ id: j.user.username, password: p1, name: j.user.name })).catch(function () {}); } catch (x) {} }
          try { history.replaceState(null, '', '/activate'); } catch (x) {}
          // the form leaves the page after a successful submit → the phone offers to save the password
          show('af', false); show('st-done', true); step(3);
          if (standalone) { location.replace('/'); return; }
          if (inApp) show('h-inapp', true);
          else if (isIOS) show('h-ios', true);
          else { show('h-and', true); if (evt) $('#instb').hidden = false; }
          if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(function () {});
        })
        .catch(function (x) { if (x.status === 410 || x.status === 404 || x.status === 403) err(x.message); else { er.textContent = x.message; b.disabled = false; } });
    });
    $('#pw1').addEventListener('input', function () { step(this.value.length >= 8 ? 2 : 1); });
    var ib = $('#instb'); ib.addEventListener('click', function () { if (!evt) return; evt.prompt(); evt.userChoice.then(function () { evt = null; ib.hidden = true; }); });
  }
  document.addEventListener('DOMContentLoaded', function () { var p = document.body.getAttribute('data-page'); if (p === 'help') help(); else if (p === 'activate') activate(); });
})();
