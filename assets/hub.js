/*
 * KEU & UMUM - BERANDA DAN HALAMAN BAGIAN
 * Gaya mengikuti aplikasi Aset UPKL & Umum UPKL: appbar biru,
 * salam, adegan dengan petugas PLN, daftar di bawahnya.
 * Isi diambil dari DAFTAR di nav.js, jadi tidak perlu diedit
 * saat menambah aplikasi.
 *
 *   <body data-hub="beranda">     -> beranda (adegan memilih bagian)
 *   <body data-hub="keuangan">    -> daftar aplikasi bagian Keuangan
 */
(function () {
  'use strict';

  var MAN = "<g id=\"hMan\" style=\"transform:translate(200px,392px) scale(.78,.78)\">\n<g id=\"hManIn\" transform=\"translate(-262,-392)\">\n<g class=\"breathe\">\n<ellipse cx=\"262\" cy=\"390\" rx=\"46\" ry=\"7\" fill=\"#000\" opacity=\".18\"/>\n<g class=\"legL\"><path d=\"M240 318 L236 376 L254 376 L258 324 Z\" fill=\"#23324a\"/><path d=\"M228 374 h30 v10 h-34 a6 6 0 0 1 4-10z\" fill=\"#1d1d1d\"/><path d=\"M224 382 h34\" stroke=\"#ffd400\" stroke-width=\"3\"/></g>\n<g class=\"legR\"><path d=\"M272 318 L270 376 L288 376 L286 322 Z\" fill=\"#23324a\"/><path d=\"M268 374 h28 a6 6 0 0 1 4 10 h-32z\" fill=\"#1d1d1d\"/><path d=\"M268 382 h32\" stroke=\"#ffd400\" stroke-width=\"3\"/></g>\n<path d=\"M236 236 q26 -12 52 0 l6 88 h-64 z\" fill=\"#f4f6f8\"/>\n<path d=\"M234 240 q28 -10 56 0 l4 84 h-24 l-6 -70 l-6 70 h-24 z\" fill=\"#3fa9e6\"/>\n<path d=\"M232 286 h62 v8 h-62z\" fill=\"#d8dee4\"/><path d=\"M232 300 h62 v6 h-62z\" fill=\"#d8dee4\"/>\n<path d=\"M246 242 v84 M278 242 v84\" stroke=\"#d8dee4\" stroke-width=\"6\"/>\n<rect x=\"282\" y=\"252\" width=\"13\" height=\"13\" rx=\"1\" fill=\"#ffd400\"/><path d=\"M289 254 l-3 5 h4 l-3 5\" stroke=\"#d9534f\" stroke-width=\"1.4\" fill=\"none\"/>\n<text x=\"257\" y=\"274\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#fff\">PLN</text>\n<g class=\"armR\"><path d=\"M236 246 q-30 6 -54 24\" stroke=\"#f4f6f8\" stroke-width=\"13\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M236 246 q-14 3 -22 8\" stroke=\"#3fa9e6\" stroke-width=\"15\" stroke-linecap=\"round\" fill=\"none\"/>\n<circle cx=\"180\" cy=\"272\" r=\"7\" fill=\"#f1c27d\"/><rect x=\"164\" y=\"258\" width=\"14\" height=\"24\" rx=\"3\" fill=\"#222\" transform=\"rotate(-20 171 270)\"/>\n<path class=\"beam\" id=\"hBeam\" style=\"display:none\" d=\"M164 266 L120 270 L164 276 Z\" fill=\"#ff3b30\" opacity=\".55\"/></g>\n<g class=\"wave\"><path d=\"M290 246 q18 -18 22 -46\" stroke=\"#f4f6f8\" stroke-width=\"13\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M290 246 q8 -8 12 -18\" stroke=\"#3fa9e6\" stroke-width=\"15\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"312\" cy=\"196\" r=\"8\" fill=\"#f1c27d\"/></g>\n<rect x=\"254\" y=\"222\" width=\"16\" height=\"16\" fill=\"#f1c27d\"/>\n<g class=\"head\"><circle cx=\"262\" cy=\"200\" r=\"27\" fill=\"#f6cf9a\"/>\n<ellipse cx=\"236\" cy=\"203\" rx=\"5\" ry=\"7\" fill=\"#f1c27d\"/><ellipse cx=\"288\" cy=\"203\" rx=\"5\" ry=\"7\" fill=\"#f1c27d\"/>\n<g class=\"eyes\"><ellipse cx=\"252\" cy=\"201\" rx=\"3.6\" ry=\"4.6\" fill=\"#2b2b2b\"/><ellipse cx=\"272\" cy=\"201\" rx=\"3.6\" ry=\"4.6\" fill=\"#2b2b2b\"/><circle cx=\"253\" cy=\"199\" r=\"1.2\" fill=\"#fff\"/><circle cx=\"273\" cy=\"199\" r=\"1.2\" fill=\"#fff\"/></g>\n<ellipse cx=\"246\" cy=\"211\" rx=\"4\" ry=\"2.5\" fill=\"#f19a8a\" opacity=\".6\"/><ellipse cx=\"278\" cy=\"211\" rx=\"4\" ry=\"2.5\" fill=\"#f19a8a\" opacity=\".6\"/>\n<path d=\"M254 212 q8 8 16 0\" stroke=\"#7a3a2a\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/>\n<path d=\"M232 190 q30 -42 60 0 z\" fill=\"#ffffff\" stroke=\"#c9d2da\" stroke-width=\"2\"/><rect x=\"228\" y=\"186\" width=\"68\" height=\"8\" rx=\"4\" fill=\"#ffffff\" stroke=\"#c9d2da\" stroke-width=\"2\"/>\n<rect x=\"255\" y=\"166\" width=\"14\" height=\"14\" rx=\"1\" fill=\"#ffd400\"/><path d=\"M262 168 l-3 5 h4 l-3 5\" stroke=\"#d9534f\" stroke-width=\"1.4\" fill=\"none\"/></g>\n</g>\n</g>\n</g>";

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function sapa() {
    var h = new Date().getHours();
    return h < 11 ? 'Selamat pagi,' : h < 15 ? 'Selamat siang,' : h < 18 ? 'Selamat sore,' : 'Selamat malam,';
  }

  function namaPengguna() {
    try {
      return localStorage.getItem('superapp:sembalun:nama') || 'Pegawai UPK Lombok';
    } catch (e) {
      return 'Pegawai UPK Lombok';
    }
  }

  function appbar(judul, sub, ikonHref) {
    return '<header class="appbar">' +
      '<a class="ab-ico" href="' + (ikonHref || '/') + '" target="_self" aria-label="Beranda">' +
        '<img src="/assets/favicon.svg" alt=""></a>' +
      '<div class="t"><b>' + esc(judul) + '</b><small>' + esc(sub) + '</small></div>' +
    '</header>';
  }

  function daftarApp(list) {
    if (!list.length) return '<div class="kh-empty">Belum ada aplikasi.</div>';
    return list.map(function (x) {
      return '<a class="kh-it" href="' + esc(x.a.href) + '" target="_self" style="--c:' + esc(x.b.warna) + '">' +
        '<i aria-hidden="true"></i>' +
        '<span class="kh-it__t"><b>' + esc(x.a.nama) + '</b><small>' + esc(x.a.ket) + '</small></span>' +
        '<span class="kh-pill">' + esc(x.b.nama) + '</span>' +
      '</a>';
    }).join('');
  }

  /* ========================================================
     ADEGAN BERANDA
     ======================================================== */

  // Tiga benda: brankas (Keuangan), kotak aset + scanner (Akuntansi), kantor (Umum).
  var BENDA = [
    // brankas
    '<rect x="-46" y="206" width="92" height="92" rx="8" fill="#1f6b4f" stroke="#123f2f" stroke-width="3"/>' +
    '<rect x="-37" y="215" width="74" height="74" rx="5" fill="#26805e" stroke="#123f2f" stroke-width="2"/>' +
    '<circle cx="-4" cy="252" r="17" fill="#e6eaee" stroke="#2b3440" stroke-width="3"/>' +
    '<g class="kh-dial"><path d="M-4 252 V239" stroke="#d9534f" stroke-width="3" stroke-linecap="round"/></g>' +
    '<circle cx="-4" cy="252" r="3" fill="#2b3440"/>' +
    '<rect x="22" y="236" width="7" height="32" rx="3" fill="#ffd400" stroke="#8a7300" stroke-width="1.5"/>' +
    '<rect x="-40" y="298" width="16" height="7" fill="#123f2f"/><rect x="24" y="298" width="16" height="7" fill="#123f2f"/>' +
    '<g class="tag"><rect x="-30" y="192" width="36" height="18" rx="3" fill="#ffd400" stroke="#8a7300" stroke-width="1.5"/>' +
      '<text x="-12" y="205" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="10" fill="#3a2f00">Rp</text></g>' +
    '<g class="kh-coin"><ellipse cx="62" cy="296" rx="14" ry="5" fill="#d9a400"/><rect x="48" y="282" width="28" height="14" fill="#f2c400"/>' +
      '<ellipse cx="62" cy="282" rx="14" ry="5" fill="#ffe066" stroke="#d9a400"/>' +
      '<rect x="50" y="268" width="24" height="12" fill="#f2c400"/><ellipse cx="62" cy="268" rx="12" ry="4.5" fill="#ffe066" stroke="#d9a400"/></g>',

    // kotak aset + scanner
    '<rect x="-58" y="232" width="70" height="66" rx="3" fill="#c98b5a" stroke="#7a5233" stroke-width="3"/>' +
    '<path d="M-58 254 H12 M-58 276 H12" stroke="#7a5233" stroke-width="2"/>' +
    '<rect x="-46" y="240" width="40" height="26" rx="2" fill="#fff" stroke="#2b3440" stroke-width="1.5"/>' +
    '<path d="M-42 244 v14 M-39 244 v14 M-35 244 v14 M-33 244 v14 M-29 244 v14 M-25 244 v14 M-22 244 v14 M-18 244 v14 M-14 244 v14 M-11 244 v14" stroke="#1d2228" stroke-width="1.6"/>' +
    '<text x="-26" y="264" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="700" font-size="4.5" fill="#1d2228">1000010233</text>' +
    '<path d="M44 298 V236" stroke="#2b3440" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="30" y="300" width="30" height="6" rx="3" fill="#2b3440"/>' +
    '<rect x="22" y="200" width="44" height="40" rx="6" fill="#1d2228"/>' +
    '<rect x="27" y="205" width="34" height="30" rx="3" fill="#fff"/>' +
    '<path d="M31 210 v20 M34 210 v20 M38 210 v20 M41 210 v20 M45 210 v20 M48 210 v20 M52 210 v20 M56 210 v20" stroke="#1d2228" stroke-width="1.8"/>' +
    '<g class="tag"><rect x="26" y="184" width="36" height="13" rx="2" fill="#ffd400"/>' +
      '<text x="44" y="194" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="8" fill="#3a2f00">SCAN</text></g>' +
    '<path class="beam" d="M22 222 L-8 246 L-8 252 L22 228 Z" fill="#ff3b30" opacity=".45"/>',

    // kantor umum
    '<rect x="-56" y="214" width="112" height="86" fill="#f7f1dc" stroke="#2b3440" stroke-width="3"/>' +
    '<path d="M-66 216 L0 178 L66 216 Z" fill="#7a4043" stroke="#3a1a1d" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="-40" y="224" width="80" height="14" rx="2" fill="#0b5394"/>' +
    '<text x="0" y="234.5" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="8" fill="#fff" letter-spacing="1">KANTOR</text>' +
    '<rect x="-14" y="250" width="28" height="50" rx="2" fill="#0a3d6b" stroke="#2b3440" stroke-width="2"/>' +
    '<circle cx="8" cy="276" r="2" fill="#ffd400"/>' +
    '<rect x="-48" y="248" width="26" height="22" fill="#26363e" stroke="#2b3440" stroke-width="2"/>' +
    '<rect x="22" y="248" width="26" height="22" fill="#26363e" stroke="#2b3440" stroke-width="2"/>' +
    '<path d="M-48 259 H-22 M-35 248 V270 M22 259 H48 M35 248 V270" stroke="#7d9aa5" stroke-width="1.5"/>' +
    '<path d="M52 214 V170" stroke="#2b3440" stroke-width="3"/>' +
    '<g class="kh-flag"><path d="M52 171 h22 v8 h-22 z" fill="#d9534f"/><path d="M52 179 h22 v8 h-22 z" fill="#fff" stroke="#c9d2da" stroke-width=".6"/></g>'
  ];

  // Posisi benda (titik tengah) sebagai pecahan lebar adegan.
  var POS = [0.2, 0.5, 0.8];

  function adeganSVG() {
    return '<svg id="khSvg" viewBox="0 0 390 400" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Petugas PLN memilih bagian Keuangan, Akuntansi, atau Umum">' +
      '<defs>' +
        '<linearGradient id="khSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c6ee"/><stop offset=".7" stop-color="#cfe9f7"/><stop offset="1" stop-color="#eef7fb"/></linearGradient>' +
        '<linearGradient id="khGunung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7f8f"/><stop offset="1" stop-color="#93a6b3"/></linearGradient>' +
        '<linearGradient id="khJalan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e3da"/><stop offset="1" stop-color="#c9c3b2"/></linearGradient>' +
      '</defs>' +
      '<rect x="-60" width="4000" height="300" fill="url(#khSky)"/>' +
      '<g class="awan a1"><ellipse cx="40" cy="44" rx="30" ry="10" fill="#fff"/><ellipse cx="56" cy="35" rx="17" ry="12" fill="#fff"/><ellipse cx="29" cy="38" rx="12" ry="9" fill="#fff"/></g>' +
      '<g class="awan a2"><ellipse cx="250" cy="24" rx="24" ry="8" fill="#fff" opacity=".95"/><ellipse cx="264" cy="18" rx="14" ry="9" fill="#fff" opacity=".95"/></g>' +
      '<g class="awan a3"><ellipse cx="150" cy="70" rx="20" ry="6" fill="#fff" opacity=".85"/><ellipse cx="160" cy="65" rx="11" ry="7" fill="#fff" opacity=".85"/></g>' +
      '<g id="khLatar"></g>' +
      '<g class="burung b1"><g transform="translate(0 60)"><path class="kepak" d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#2b3440" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(16 -8) scale(.8)"><path class="kepak k2" d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#2b3440" stroke-width="1.8" stroke-linecap="round"/></g></g></g>' +
      '<rect x="-60" y="298" width="4000" height="10" fill="#4f8f3e"/>' +
      '<rect x="-60" y="306" width="4000" height="100" fill="url(#khJalan)"/>' +
      '<g id="khBenda"></g>' +
      MAN +
      '<g id="khHit"></g>' +
    '</svg>' +
    '<div class="hBub" id="khBub"><b id="khBubT">Halo!</b><span id="khBubI"></span><i id="khBubTail"></i></div>';
  }

  function adegan(K) {
    var svg = document.getElementById('khSvg');
    var wrap = document.getElementById('khScene');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 390, hx = 120, hdir = 1, hi = -1, hover = false, walkT = 0;
    var cx = [0, 0, 0], sk = 1;

    function layout() {
      var pw = wrap.clientWidth || 390;
      var tinggi = pw < 700 ? pw * 400 / 390 : Math.min(440, Math.max(340, window.innerHeight * .48));
      W = Math.max(390, Math.round(pw * 400 / tinggi));
      svg.setAttribute('viewBox', '0 0 ' + W + ' 400');
      svg.style.setProperty('--hw', W + 60);
      cx = POS.map(function (f) { return Math.round(W * f); });
      // Di layar sempit benda diperkecil agar tidak berdempetan.
      sk = Math.max(.68, Math.min(1, W / 3 / 165));

      // Latar: gunung (Rinjani) & bukit sabana mengikuti lebar layar
      var m = W / 2;
      document.getElementById('khLatar').innerHTML =
        '<path d="M' + (m - 330) + ' 300 L' + (m - 120) + ' 150 L' + (m - 40) + ' 104 L' + (m - 10) + ' 118 L' + (m + 30) + ' 96 L' + (m + 110) + ' 160 L' + (m + 340) + ' 300 Z" fill="url(#khGunung)"/>' +
        '<path d="M' + (m - 52) + ' 112 L' + (m - 40) + ' 104 L' + (m - 10) + ' 118 L' + (m + 30) + ' 96 L' + (m + 52) + ' 114 L' + (m + 26) + ' 110 L' + (m - 8) + ' 126 L' + (m - 34) + ' 116 Z" fill="#c4d0d8"/>' +
        '<path d="M-60 300 Q' + (W * .2) + ' 236 ' + (W * .45) + ' 282 T' + (W + 60) + ' 262 V300 Z" fill="#8fb36a"/>' +
        '<path d="M-60 300 Q' + (W * .35) + ' 262 ' + (W * .7) + ' 290 T' + (W + 60) + ' 284 V300 Z" fill="#6e9b4f"/>';

      document.getElementById('khBenda').innerHTML = K.bagian.slice(0, 3).map(function (b, k) {
        return '<g class="kh-st" transform="translate(' + cx[k] + ' 300) scale(' + sk + ') translate(0 -300)">' +
          '<g class="hl" data-k="' + k + '"><rect x="-74" y="160" width="148" height="152" rx="10" fill="none" stroke="#ffd400" stroke-width="3.5" stroke-dasharray="14 3 6 3" stroke-linecap="round"/></g>' +
          '<g class="kh-obj">' + (BENDA[k] || '') + '</g>' +
          '<text class="kh-lbl" x="0" y="158" text-anchor="middle">' + esc(b.nama) + '</text>' +
        '</g>';
      }).join('');

      document.getElementById('khHit').innerHTML = K.bagian.slice(0, 3).map(function (b, k) {
        return '<a href="' + esc(b.href) + '" target="_self" class="hit" data-k="' + k + '" aria-label="Buka bagian ' + esc(b.nama) + '">' +
          '<rect x="' + (cx[k] - 74 * sk) + '" y="' + (300 - 168 * sk) + '" width="' + (148 * sk) + '" height="' + (180 * sk) + '" rx="10" fill="transparent"/></a>';
      }).join('');

      document.querySelectorAll('#khHit .hit').forEach(function (a) {
        var k = Number(a.getAttribute('data-k'));
        a.addEventListener('mouseenter', function () { hover = true; walk(stand(k), k); });
        a.addEventListener('focus', function () { walk(stand(k), k); });
      });

      hx = Math.max(40, Math.min(W - 40, hx));
      place(0);
    }

    // Petugas berdiri di depan-kanan benda.
    function stand(k) { return Math.min(W - 40, cx[k] + 58 * sk); }

    function bubble(judul, isi) {
      document.getElementById('khBubT').textContent = judul;
      document.getElementById('khBubI').textContent = isi;
      var b = document.getElementById('khBub');
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    }

    function place(dur) {
      var man = document.getElementById('hMan');
      man.style.transition = 'transform ' + (reduce ? 0 : dur) + 's linear';
      man.style.transform = 'translate(' + hx + 'px,392px) scale(' + (.78 * hdir) + ',.78)';
      var bub = document.getElementById('khBub');
      var R = svg.getBoundingClientRect().width || 390, bw = bub.offsetWidth || 220;
      var px = hx / W * R, left = Math.max(6, Math.min(R - bw - 6, px - bw * .7));
      bub.style.transition = 'left ' + (reduce ? 0 : dur) + 's linear';
      bub.style.left = left + 'px';
      document.getElementById('khBubTail').style.left = Math.max(14, Math.min(bw - 30, px - left - 7)) + 'px';
    }

    function walk(x, k) {
      x = Math.max(40, Math.min(W - 40, x));
      var d = Math.abs(x - hx);
      if (d < 4 && k === hi) return;
      var dur = Math.min(1.4, Math.max(.25, d / 190));
      if (x !== hx) hdir = x < hx ? -1 : 1;
      hx = x;
      var prev = hi; hi = k;
      document.querySelectorAll('#khSvg .hl').forEach(function (g) { g.classList.toggle('on', Number(g.getAttribute('data-k')) === k); });
      if (k !== prev) {
        if (k >= 0) {
          var b = K.bagian[k];
          var apps = b.apps.map(function (a) { return a.nama; }).join(', ');
          bubble(b.adegan ? b.adegan.judul : b.nama,
            b.ket + (apps ? ' (' + apps + ')' : '') + '. ' + (b.adegan ? b.adegan.ajak : 'Ketuk untuk membuka.'));
        } else {
          bubble(sapa().replace(',', '') + '!', 'Mau ke bagian mana? Sentuh brankas, kotak aset, atau kantor.');
        }
      }
      document.getElementById('hManIn').classList.toggle('walk', d > 4 && !reduce);
      place(dur);
      clearTimeout(walkT);
      walkT = setTimeout(function () { document.getElementById('hManIn').classList.remove('walk'); }, dur * 1000);
    }

    svg.addEventListener('mousemove', function (e) {
      if (e.target.closest && e.target.closest('.hit')) return;
      hover = true;
      var r = svg.getBoundingClientRect();
      walk((e.clientX - r.left) * W / r.width, -1);
    });
    svg.addEventListener('mouseleave', function () { hover = false; });
    window.addEventListener('resize', layout);

    // Berkeliling sendiri bila tidak disentuh.
    setInterval(function () {
      if (!hover && !document.hidden) walk(stand((hi + 1) % 3), (hi + 1) % 3);
    }, 4000);

    layout();
    bubble('Halo!', 'Mau ke bagian mana? Sentuh brankas, kotak aset, atau kantor.');
    setTimeout(function () { layout(); }, 60);
  }

  /* ========================================================
     HALAMAN
     ======================================================== */

  function renderBeranda(K, root) {
    document.title = K.nama;
    var semua = [];
    K.bagian.forEach(function (b) { b.apps.forEach(function (a) { semua.push({ a: a, b: b }); }); });

    root.innerHTML =
      appbar(K.nama, 'PLN UPK Lombok', '/') +
      '<div class="kh-home">' +
        '<section class="kh-greet"><div class="kh-hi">' + esc(sapa()) + '</div>' +
          '<div class="kh-name">' + esc(namaPengguna()) + '</div></section>' +
        '<section class="kh-scene" id="khScene"><div class="kh-wrap">' + adeganSVG() + '</div></section>' +
        '<section class="kh-sec">' +
          '<div class="kh-head"><span class="hand">Pilih bagian</span></div>' +
          '<div class="kh-list">' + K.bagian.map(function (b) {
            return '<a class="kh-it" href="' + esc(b.href) + '" target="_self" style="--c:' + esc(b.warna) + '">' +
              '<i aria-hidden="true"></i>' +
              '<span class="kh-it__t"><b>' + esc(b.nama) + '</b><small>' + esc(b.ket) + '</small></span>' +
              '<span class="kh-pill">' + b.apps.length + ' aplikasi</span></a>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="kh-sec">' +
          '<div class="kh-head"><span class="hand">Semua aplikasi</span></div>' +
          '<div class="kh-list">' + daftarApp(semua) + '</div>' +
        '</section>' +
        '<div class="kh-foot">' + esc(K.nama) + ' - © Han with Claude🤖✨</div>' +
      '</div>';

    adegan(K);
  }

  function renderBagian(K, root, id) {
    var b = K.bagian.filter(function (x) { return x.id === id; })[0];
    if (!b) {
      root.innerHTML = appbar(K.nama, 'PLN UPK Lombok', '/') +
        '<div class="kh-home"><section class="kh-sec"><div class="kh-empty">Bagian "' + esc(id) + '" tidak ada di daftar nav.js.</div></section></div>';
      return;
    }
    document.title = b.nama + ' | ' + K.nama;
    var list = b.apps.map(function (a) { return { a: a, b: b }; });

    root.innerHTML =
      appbar(b.nama, K.nama + ', PLN UPK Lombok', '/') +
      '<div class="kh-home">' +
        '<section class="kh-greet" style="border-left:5px solid ' + esc(b.warna) + '"><div class="kh-hi">Bagian</div>' +
          '<div class="kh-name">' + esc(b.nama) + '</div><div class="kh-hi">' + esc(b.ket) + '</div></section>' +
        '<section class="kh-sec">' +
          '<div class="kh-head"><span class="hand">Aplikasi ' + esc(b.nama) + '</span>' +
            '<a class="lnk" href="/" target="_self">Ke beranda</a></div>' +
          '<div class="kh-list">' + daftarApp(list) + '</div>' +
        '</section>' +
        '<div class="kh-foot">' + esc(K.nama) + ' - © Han with Claude🤖✨</div>' +
      '</div>';
  }

  function muatHuruf() {
    if (document.querySelector('link[data-kh-font]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.setAttribute('data-kh-font', '');
    l.href = 'https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }

  function start() {
    muatHuruf();
    var K = window.KEUUMUM;
    var root = document.getElementById('hub');
    if (!K || !root) return;

    // Halaman versi lama punya <keuumum-nav>: tidak dipakai lagi.
    var old = document.querySelector('keuumum-nav:not([data-mode])');
    if (old) old.remove();

    var which = document.body.getAttribute('data-hub') || 'beranda';
    if (which === 'beranda') renderBeranda(K, root);
    else renderBagian(K, root, which);

    if (K.pasangTombol) K.pasangTombol('.appbar');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
