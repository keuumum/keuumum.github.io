/*
 * KEU & UMUM - KLIEN APPS SCRIPT + UTILITAS BERSAMA
 *
 * Semua modul memanggil backend dengan:
 *   SuperApp.call('sembalun', 'namaAksi', [arg1, arg2])
 *
 * Permintaan dikirim sebagai POST text/plain agar browser
 * tidak mengirim preflight CORS (Apps Script tidak menjawab
 * preflight). Balasan Apps Script selalu JSON {ok, data|error}.
 */
(function () {
  'use strict';

  function cfg() { return window.SUPERAPP_CONFIG || { modules: {} }; }
  var params = new URLSearchParams(location.search);
  var DEMO = params.has('demo');

  function ApiError(message, kind) {
    var err = new Error(message);
    err.kind = kind || 'server';
    return err;
  }

  async function call(moduleKey, action, args, options) {
    options = options || {};

    if (DEMO) {
      var demo = window.SUPERAPP_DEMO && window.SUPERAPP_DEMO[moduleKey];
      if (!demo) throw ApiError('Mode demo belum tersedia untuk modul ini.', 'config');
      return demo(action, args || []);
    }

    var mod = (cfg().modules || {})[moduleKey];
    var url = mod && mod.apiUrl;

    if (!url) {
      throw ApiError('Alamat Apps Script untuk modul ini belum diisi di config.js.', 'config');
    }

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, options.timeout || 120000);
    var response;

    try {
      response = await fetch(url, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ api: moduleKey, action: action, args: args || [] }),
        signal: controller.signal
      });
    } catch (err) {
      if (err && err.name === 'AbortError') {
        throw ApiError(
          'Server terlalu lama merespons. Cek Riwayat sebelum mengirim ulang, data mungkin sudah tersimpan.',
          'timeout'
        );
      }
      throw ApiError(
        'Tidak bisa terhubung ke server. Periksa internet, lalu muat ulang halaman.',
        'network'
      );
    } finally {
      clearTimeout(timer);
    }

    var text = await response.text();
    var json;

    try {
      json = JSON.parse(text);
    } catch (parseErr) {
      throw ApiError(
        'Server membalas dengan format yang tidak dikenal. Pastikan Api.gs sudah dipasang dan deployment Apps Script sudah diperbarui ke versi baru.',
        'format'
      );
    }

    if (!json || json.ok !== true) {
      throw ApiError((json && json.error) || 'Terjadi kesalahan di server.', 'server');
    }

    return json.data;
  }

  /* ---------------- Format ---------------- */

  function rupiah(value) {
    var n = Math.round(Number(value) || 0);
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  function digitsOnly(value) {
    return Number(String(value == null ? '' : value).replace(/\D/g, '') || 0);
  }

  function pad2(n) { return String(n).padStart(2, '0'); }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  // "2026-12-03" -> "03/12/2026"
  function isoToDMY(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
  }

  function isoToDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.getMonth() === Number(m[2]) - 1 ? d : null;
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------- Penyimpanan ringan ---------------- */

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem('superapp:' + key);
      if (value === null) localStorage.removeItem('superapp:' + key);
      else localStorage.setItem('superapp:' + key, value);
    } catch (e) {
      return null;
    }
    return null;
  }

  /* ---------------- Toast ---------------- */

  function toast(message, tone) {
    var host = document.getElementById('toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toast-host';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (tone ? ' toast--' + tone : '');
    el.textContent = message;
    host.appendChild(el);
    setTimeout(function () {
      el.classList.add('toast--out');
      setTimeout(function () { el.remove(); }, 300);
    }, tone === 'error' ? 6000 : 3500);
  }

  /* ---------------- Dialog ---------------- */

  function dialog(opts) {
    return new Promise(function (resolve) {
      var dlg = document.createElement('dialog');
      dlg.className = 'dlg' + (opts.tone ? ' dlg--' + opts.tone : '');
      dlg.innerHTML =
        '<form method="dialog" class="dlg__box">' +
          '<h2 class="dlg__title"></h2>' +
          '<div class="dlg__body"></div>' +
          '<div class="dlg__actions"></div>' +
        '</form>';

      dlg.querySelector('.dlg__title').textContent = opts.title || '';
      var body = dlg.querySelector('.dlg__body');
      if (opts.html) body.innerHTML = opts.html;
      else body.textContent = opts.text || '';

      var actions = dlg.querySelector('.dlg__actions');
      (opts.buttons || [{ label: 'Tutup', value: 'close', primary: true }]).forEach(function (b) {
        var btn = document.createElement('button');
        btn.type = 'submit';
        btn.value = b.value;
        btn.className = 'btn ' + (b.primary ? 'btn--primary' : 'btn--ghost');
        if (b.accent) btn.style.setProperty('--btn-accent', b.accent);
        btn.textContent = b.label;
        actions.appendChild(btn);
      });

      dlg.addEventListener('close', function () {
        resolve(dlg.returnValue || 'cancel');
        dlg.remove();
      });

      document.body.appendChild(dlg);
      dlg.showModal();
      var primary = actions.querySelector('.btn--primary');
      if (primary) primary.focus();
    });
  }

  window.SuperApp = {
    get config() { return cfg(); },
    demo: DEMO,
    call: call,
    rupiah: rupiah,
    digitsOnly: digitsOnly,
    todayISO: todayISO,
    isoToDMY: isoToDMY,
    isoToDate: isoToDate,
    esc: esc,
    store: store,
    toast: toast,
    dialog: dialog
  };
})();
