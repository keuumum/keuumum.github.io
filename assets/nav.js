/*
 * KEU & UMUM - DAFTAR APLIKASI + NAVIGASI BERSAMA
 *
 * Satu file ini dipakai SEMUA halaman di keuumum.github.io:
 *
 *   Halaman yang punya appbar biru (SEMBALUN, Aset UPKL, Umum UPKL):
 *     <script src="/assets/nav.js" data-mode="tombol" defer></script>
 *     -> satu tombol kecil di appbar untuk pindah aplikasi
 *
 *   Beranda & halaman bagian (body data-hub="..."): appbar dan tombol
 *   dibuat oleh hub.js. Tanpa data-mode dan tanpa data-hub: bar gelap.
 *
 * MENAMBAH APLIKASI: cukup tambahkan di DAFTAR di bawah.
 * gambar (opsional): 'brankas' | 'aset' | 'kantor' | 'dokumen'. Tanpa gambar = kios bertuliskan nama aplikasi.
 * Beranda, halaman bagian, dan menu pindah aplikasi ikut berubah.
 * Semua tautan dibuka di tab yang sama.
 */
(function () {
  'use strict';

  /* ========================================================
     DAFTAR BAGIAN & APLIKASI
     href diawali "/" = alamat di keuumum.github.io
     ======================================================== */
  var KEUUMUM = window.KEUUMUM = {
    nama: 'Keu & Umum',
    unit: 'UPK Lombok, PT PLN (Persero) UIK Dwipantara',
    bagian: [
      {
        id: 'keuangan',
        nama: 'Keuangan',
        ket: 'Anggaran, pencadangan, dan kontrak',
        warna: '#22604a',
        href: '/keuangan/',
        adegan: { judul: 'Brankas Keuangan', ajak: 'Ketuk brankasnya!' },
        gambar: 'brankas',
        apps: [
          {
            id: 'sembalun',
            nama: 'SEMBALUN',
            ket: 'Pengajuan RAB, PA, dan Kontrak',
            href: '/keuangan/sembalun/',
            gambar: 'dokumen'
          }
        ]
      },
      {
        id: 'akuntansi',
        nama: 'Akuntansi',
        ket: 'Aset dan inventarisasi',
        warna: '#2b5c86',
        href: '/akuntansi/',
        adegan: { judul: 'Gudang Aset', ajak: 'Ketuk kotak asetnya!' },
        gambar: 'aset',
        apps: [
          {
            id: 'aset',
            nama: 'Aset UPKL',
            ket: 'Scan, inventarisasi, dan cari aset',
            href: '/akuntansi/asset/',
            gambar: 'aset'
          }
        ]
      },
      {
        id: 'umum',
        nama: 'Umum',
        ket: 'Layanan bagian umum',
        warna: '#9c6814',
        href: '/umum/',
        adegan: { judul: 'Kantor Umum', ajak: 'Ketuk kantornya!' },
        gambar: 'kantor',
        apps: [
          {
            id: 'umum-upkl',
            nama: 'Umum UPKL',
            ket: 'Ruang rapat, kupon BBM, SPPD, dan data pegawai',
            href: '/umum/',
            gambar: 'kantor'
          }
        ]
      }
    ]
  };

  /* ========================================================
     POSISI HALAMAN SAAT INI
     ======================================================== */

  function norm(p) {
    p = String(p || '/').replace(/index\.html$/, '');
    return p.charAt(p.length - 1) === '/' ? p : p + '/';
  }

  function locate(pathname) {
    var path = norm(pathname);
    var found = { bagian: null, app: null };
    var best = 0;

    KEUUMUM.bagian.forEach(function (b) {
      if (path.indexOf(norm(b.href)) === 0 && norm(b.href).length > best) {
        best = norm(b.href).length;
        found = { bagian: b, app: null };
      }
      b.apps.forEach(function (a) {
        if (a.href.charAt(0) !== '/') return;
        var h = norm(a.href);
        if (path.indexOf(h) === 0 && h.length >= best) {
          best = h.length;
          found = { bagian: b, app: a };
        }
      });
    });
    return found;
  }

  KEUUMUM.locate = locate;
  KEUUMUM.here = locate(location.pathname);

  /* ========================================================
     TAMPILAN
     ======================================================== */

  var MARK =
    '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">' +
    '<rect width="64" height="64" rx="14" fill="#23342f"/>' +
    '<path d="M8 48 L22 30 L29 38 L38 18 L56 48 Z" fill="#3f8a6c"/>' +
    '<path d="M33 28.5 L38 18 L43 28 L40 26 L37 29 Z" fill="#edf1ee"/></svg>';

  var GRID =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">' +
    '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/>' +
    '<rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>';

  var CSS = [
    ':host { all: initial; display: block; font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }',
    ':host([data-mode="tombol"]) { display: contents; }',
    '*, *::before, *::after { box-sizing: border-box; }',
    'a { color: inherit; text-decoration: none; }',
    'a:focus-visible, button:focus-visible { outline: 2px solid #8fd3b6; outline-offset: 2px; }',

    /* bar */
    '.bar { background: #142120; color: #dfe9e5; border-bottom: 1px solid rgba(255,255,255,.07); }',
    '.bar__in { max-width: 1280px; margin: 0 auto; padding: 0 12px; display: flex; align-items: center; gap: 6px; min-height: 48px; }',
    '.brand { display: flex; align-items: center; gap: 9px; padding: 6px 10px 6px 6px; margin-right: 6px; border-radius: 10px; font-weight: 800; font-size: 15px; color: #fff; white-space: nowrap; }',
    '.brand:hover { background: rgba(255,255,255,.07); }',
    '.brand svg { flex: none; }',
    '.tabs { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; flex: 1; min-width: 0; }',
    '.tabs::-webkit-scrollbar { display: none; }',
    '.tab { position: relative; padding: 13px 12px; font-size: 14px; font-weight: 650; color: #b7c7c1; white-space: nowrap; }',
    '.tab:hover { color: #fff; }',
    '.tab[aria-current] { color: #fff; }',
    '.tab[aria-current]::after { content: ""; position: absolute; left: 10px; right: 10px; bottom: 0; height: 3px; border-radius: 3px 3px 0 0; background: var(--c, #8fd3b6); }',
    '.apps { flex: none; display: inline-flex; align-items: center; gap: 7px; border: 0; background: rgba(255,255,255,.08); color: #fff; font: inherit; font-size: 13px; font-weight: 650; padding: 7px 11px; border-radius: 9px; cursor: pointer; }',
    '.apps:hover { background: rgba(255,255,255,.14); }',
    '@media (max-width: 640px) { .brand span { display: none; } .brand { margin-right: 0; padding-right: 6px; } .apps span { display: none; } .tab { padding: 13px 9px; } }',

    /* panel pindah aplikasi */
    '.scrim { position: fixed; inset: 0; z-index: 2147483000; background: rgba(20, 33, 32, .45); }',
    '.panel { position: fixed; z-index: 2147483001; top: calc(env(safe-area-inset-top) + 56px); right: 12px; width: min(380px, calc(100vw - 24px)); max-height: calc(100vh - 80px); overflow: auto;',
    '  background: #fff; color: #1b2a28; border-radius: 16px; box-shadow: 0 24px 60px rgba(0,0,0,.28); padding: 10px; }',
    '.panel.kiri { left: 12px; right: auto; }',
    '.panel.bawah { top: auto; bottom: calc(env(safe-area-inset-bottom) + 76px); left: 50%; right: auto; transform: translateX(-50%); max-height: calc(100vh - 120px); }',
    '.scrim[hidden], .panel[hidden] { display: none; }',
    '.home { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 10px; font-weight: 750; font-size: 15px; }',
    '.home:hover, .app:hover, .sec-h:hover { background: #eef3f0; }',
    '.home small { display: block; font-weight: 500; font-size: 12px; color: #6a7b77; }',
    '.sec { border-top: 1px solid #e3e9e6; margin-top: 6px; padding-top: 6px; }',
    '.sec-h { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; font-size: 12px; font-weight: 700; color: #4f605c; }',
    '.sec-h i { width: 8px; height: 8px; border-radius: 50%; background: var(--c); flex: none; }',
    '.sec-h em { margin-left: auto; font-style: normal; font-weight: 600; font-size: 11.5px; color: var(--c); }',
    '.app { display: block; padding: 9px 10px 9px 26px; border-radius: 10px; }',
    '.app b { display: block; font-size: 15px; font-weight: 700; }',
    '.app small { display: block; font-size: 12.5px; color: #6a7b77; line-height: 1.35; }',
    '.app[aria-current] { background: #e2efe8; }',
    '.app[aria-current] b::after { content: " (sedang dibuka)"; font-weight: 500; font-size: 12px; color: #22604a; }',
    '.empty { padding: 6px 10px 8px 26px; font-size: 13px; color: #8a9893; }',
    '@media (prefers-color-scheme: dark) { :host([data-mode="tombol"]) .panel { background: #1e242b; color: #e8ecf0; }',
    '  :host([data-mode="tombol"]) .home:hover, :host([data-mode="tombol"]) .app:hover, :host([data-mode="tombol"]) .sec-h:hover { background: #2a323b; }',
    '  :host([data-mode="tombol"]) .sec { border-color: #323b45; } :host([data-mode="tombol"]) .app[aria-current] { background: #23382f; }',
    '  :host([data-mode="tombol"]) .app[aria-current] b::after { color: #8fd3b6; } :host([data-mode="tombol"]) .home small, :host([data-mode="tombol"]) .app small { color: #a7b3bd; } }',
    '@media (prefers-reduced-motion: no-preference) { .panel:not([hidden]) { animation: turun .16s ease-out; } }',
    '@keyframes turun { from { opacity: 0; transform: translateY(-6px); } }',
    '.panel.bawah:not([hidden]) { animation: naik .16s ease-out; }',
    '@keyframes naik { from { opacity: 0; transform: translate(-50%, 8px); } to { transform: translate(-50%, 0); } }'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // target="_self" wajib: aplikasi Aset memakai <base target="_blank">.
  function link(href, cls, inner, extra) {
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_self"' + (extra || '') + '>' + inner + '</a>';
  }

  function panelHTML(kiri) {
    var here = KEUUMUM.here;
    var html = '<div class="scrim" hidden></div>' +
      '<div class="panel' + (kiri ? ' kiri' : '') + '" role="dialog" aria-label="Pindah aplikasi" hidden>' +
      link('/', 'home', MARK + '<span>Beranda ' + esc(KEUUMUM.nama) + '<small>Semua bagian dan aplikasi</small></span>');

    KEUUMUM.bagian.forEach(function (b) {
      html += '<div class="sec" style="--c:' + esc(b.warna) + '">' +
        link(b.href, 'sec-h', '<i></i>' + esc(b.nama) + '<em>Beranda ' + esc(b.nama) + ' ›</em>');
      if (!b.apps.length) {
        html += '<div class="empty">Belum ada aplikasi</div>';
      }
      b.apps.forEach(function (a) {
        var cur = here.app === a ? ' aria-current="page"' : '';
        html += link(a.href, 'app', '<b>' + esc(a.nama) + '</b><small>' + esc(a.ket) + '</small>', cur);
      });
      html += '</div>';
    });

    return html + '</div>';
  }

  // Satu panel bisa dibuka dari beberapa tombol (appbar & tengah menu bawah).
  function wirePanel(root, button) {
    var scrim = root.querySelector('.scrim');
    var panel = root.querySelector('.panel');
    var aktif = button;

    function open(btn) {
      aktif = btn || button;
      panel.classList.toggle('bawah', aktif.classList.contains('keuumum-tengah'));
      scrim.hidden = false;
      panel.hidden = false;
      aktif.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('a');
      if (first) first.focus();
    }
    function close() {
      if (panel.hidden) return;
      scrim.hidden = true;
      panel.hidden = true;
      aktif.setAttribute('aria-expanded', 'false');
      aktif.focus();
    }
    function ikat(btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (panel.hidden) open(btn); else close();
      });
    }

    ikat(button);
    scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    return { ikat: ikat };
  }

  /* ---------- Tombol di tengah menu bawah ---------- */

  function pasangTengah(panelCtl) {
    var nav = document.querySelector('#nav, nav.nav, .kh-nav');
    if (!nav || nav.querySelector('.keuumum-tengah')) return;

    if (!document.getElementById('keuumum-tengah-css')) {
      var st = document.createElement('style');
      st.id = 'keuumum-tengah-css';
      st.textContent =
        '.keuumum-tengah { flex: 1; min-width: 0; white-space: nowrap; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 2px;' +
        '  background: none; border: 0; border-radius: 0; padding: 0 0 7px; font: inherit; font-size: 10.5px; font-weight: 700; color: #0b5394; cursor: pointer; }' +
        '.keuumum-tengah .kt-bulat { display: grid; place-items: center; width: 50px; height: 50px; margin-top: -24px; border-radius: 50%;' +
        '  background: linear-gradient(135deg, #1a73e8, #0a3d6b); color: #fff; border: 4px solid var(--card, var(--kh-card, #fff));' +
        '  box-shadow: 0 6px 14px rgba(11, 83, 148, .4); }' +
        '.keuumum-tengah:hover .kt-bulat { filter: brightness(1.1); }' +
        '.keuumum-tengah:focus-visible { outline: none; } .keuumum-tengah:focus-visible .kt-bulat { outline: 3px solid #ffd400; outline-offset: 2px; }' +
        '@media (prefers-color-scheme: dark) { .keuumum-tengah { color: #6ea8fe; } }';
      document.head.appendChild(st);
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'keuumum-tengah';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Beranda ' + KEUUMUM.nama + ' dan aplikasi lain');
    btn.innerHTML = '<span class="kt-bulat">' + GRID + '</span>' + esc(KEUUMUM.nama);

    // Disisipkan tepat di tengah menu bawah.
    var items = nav.children;
    nav.insertBefore(btn, items[Math.floor(items.length / 2)] || null);
    panelCtl.ikat(btn);
  }

  /* ---------- Mode bar ---------- */

  function renderBar(host) {
    var here = KEUUMUM.here;
    var shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });

    var tabs = KEUUMUM.bagian.map(function (b) {
      var cur = here.bagian === b ? ' aria-current="page" style="--c:' + esc(b.warna) + '"' : '';
      return link(b.href, 'tab', esc(b.nama), cur);
    }).join('');

    shadow.innerHTML =
      '<style>' + CSS + '</style>' +
      '<nav class="bar" aria-label="Navigasi ' + esc(KEUUMUM.nama) + '"><div class="bar__in">' +
        link('/', 'brand', MARK + '<span>' + esc(KEUUMUM.nama) + '</span>', ' aria-label="Beranda ' + esc(KEUUMUM.nama) + '"') +
        '<div class="tabs">' + tabs + '</div>' +
        '<button type="button" class="apps" aria-haspopup="dialog" aria-expanded="false">' + GRID + '<span>Aplikasi</span></button>' +
      '</div></nav>' +
      panelHTML(false);

    wirePanel(shadow, shadow.querySelector('.apps'));
  }

  /* ---------- Mode tombol (untuk appbar aplikasi PWA) ---------- */

  function renderTombol(selector) {
    if (document.querySelector('.keuumum-pindah')) return;
    var target = document.querySelector(selector || '.appbar');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'keuumum-pindah';
    btn.setAttribute('aria-label', 'Pindah aplikasi ' + KEUUMUM.nama);
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.title = 'Beranda dan aplikasi lain';
    btn.innerHTML = GRID;
    btn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0;';

    if (target) {
      target.insertBefore(btn, target.firstChild);
    } else {
      // Tidak ada appbar: tombol melayang di pojok kiri atas.
      btn.style.cssText += 'position:fixed;top:calc(env(safe-area-inset-top) + 10px);left:10px;z-index:2147482000;' +
        'background:#142120;color:#fff;border:0;border-radius:10px;padding:8px;box-shadow:0 4px 14px rgba(0,0,0,.25);';
      document.body.appendChild(btn);
    }

    if (target && !(script && script.getAttribute('data-jejak') === 'tidak')) pasangJejak(target);

    var host = document.createElement('keuumum-nav');
    host.setAttribute('data-mode', 'tombol');
    document.body.appendChild(host);
    var shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = '<style>' + CSS + '</style>' + panelHTML(true);
    pasangTengah(wirePanel(shadow, btn));
  }

  /* ---------- Jejak: Keu & Umum > Bagian > Aplikasi ---------- */

  function pasangJejak(appbar) {
    var here = KEUUMUM.here;
    if (!here.bagian || document.body.hasAttribute('data-hub')) return;

    var items = [link('/', 'j', esc(KEUUMUM.nama))];
    if (here.app && here.app.href !== here.bagian.href) items.push(link(here.bagian.href, 'j', esc(here.bagian.nama)));
    items.push('<span class="j cur" aria-current="page">' + esc(here.app ? here.app.nama : here.bagian.nama) + '</span>');

    var host = document.createElement('keuumum-nav');
    host.setAttribute('data-mode', 'jejak');
    var sh = host.attachShadow({ mode: 'open' });
    sh.innerHTML = '<style>' +
      ':host { all: initial; display: block; font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }' +
      'nav { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; padding: 6px 14px; background: #0a3d6b; color: #cfe0f2; font-size: 12.5px; line-height: 1.4; }' +
      '.j { color: #fff; text-decoration: none; font-weight: 600; padding: 2px 4px; border-radius: 6px; }' +
      'a.j:hover { background: rgba(255,255,255,.14); }' +
      '.j.cur { color: #cfe0f2; font-weight: 500; }' +
      '.sep { opacity: .6; }' +
      'a:focus-visible { outline: 2px solid #ffd400; outline-offset: 1px; }' +
      '</style><nav aria-label="Lokasi">' + items.join('<span class="sep" aria-hidden="true">›</span>') + '</nav>';
    appbar.parentNode.insertBefore(host, appbar.nextSibling);
  }

  /* ---------- Mulai ---------- */

  var script = document.currentScript;
  var mode = script && script.getAttribute('data-mode');

  KEUUMUM.pasangTombol = renderTombol;

  function start() {
    // Beranda & halaman bagian: hub.js membuat appbar lalu memanggil pasangTombol.
    if (document.body.hasAttribute('data-hub')) return;
    if (mode === 'tombol') {
      renderTombol(script && script.getAttribute('data-target'));
      return;
    }
    var host = document.querySelector('keuumum-nav');
    if (!host) {
      host = document.createElement('keuumum-nav');
      document.body.insertBefore(host, document.body.firstChild);
    }
    renderBar(host);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
