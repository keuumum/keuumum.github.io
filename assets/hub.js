/*
 * KEU & UMUM - BERANDA DAN HALAMAN BAGIAN
 * Gaya mengikuti aplikasi Aset UPKL & Umum UPKL: appbar biru,
 * salam, adegan dengan petugas PLN, daftar, dan menu bawah.
 * Isi diambil dari DAFTAR di nav.js, jadi tidak perlu diedit
 * saat menambah aplikasi.
 *
 *   <body data-hub="beranda">     -> beranda: gunung & pantai, pilih bagian
 *   <body data-hub="keuangan">    -> ruang keuangan (brankas, uang)
 *   <body data-hub="akuntansi">   -> ruang pembukuan (neraca, arsip, audit)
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

  var F = 'font-family="Plus Jakarta Sans,sans-serif" font-weight="800"';

  /* ========================================================
     GAMBAR BENDA (titik (0,300) = tengah bawah benda)
     ======================================================== */

  var GAMBAR = {
    brankas:
      '<rect x="-46" y="206" width="92" height="92" rx="8" fill="#1f6b4f" stroke="#123f2f" stroke-width="3"/>' +
      '<rect x="-37" y="215" width="74" height="74" rx="5" fill="#26805e" stroke="#123f2f" stroke-width="2"/>' +
      '<circle cx="-4" cy="252" r="17" fill="#e6eaee" stroke="#2b3440" stroke-width="3"/>' +
      '<g class="kh-dial"><path d="M-4 252 V239" stroke="#d9534f" stroke-width="3" stroke-linecap="round"/></g>' +
      '<circle cx="-4" cy="252" r="3" fill="#2b3440"/>' +
      '<rect x="22" y="236" width="7" height="32" rx="3" fill="#ffd400" stroke="#8a7300" stroke-width="1.5"/>' +
      '<rect x="-40" y="298" width="16" height="7" fill="#123f2f"/><rect x="24" y="298" width="16" height="7" fill="#123f2f"/>' +
      '<g class="tag"><rect x="-30" y="192" width="36" height="18" rx="3" fill="#ffd400" stroke="#8a7300" stroke-width="1.5"/>' +
        '<text x="-12" y="205" text-anchor="middle" ' + F + ' font-size="10" fill="#3a2f00">Rp</text></g>' +
      '<ellipse cx="62" cy="296" rx="14" ry="5" fill="#d9a400"/><rect x="48" y="282" width="28" height="14" fill="#f2c400"/>' +
      '<ellipse cx="62" cy="282" rx="14" ry="5" fill="#ffe066" stroke="#d9a400"/>' +
      '<rect x="50" y="268" width="24" height="12" fill="#f2c400"/><ellipse cx="62" cy="268" rx="12" ry="4.5" fill="#ffe066" stroke="#d9a400"/>',

    aset:
      '<rect x="-58" y="232" width="70" height="66" rx="3" fill="#c98b5a" stroke="#7a5233" stroke-width="3"/>' +
      '<path d="M-58 254 H12 M-58 276 H12" stroke="#7a5233" stroke-width="2"/>' +
      '<rect x="-46" y="240" width="40" height="26" rx="2" fill="#fff" stroke="#2b3440" stroke-width="1.5"/>' +
      '<path d="M-42 244 v14 M-39 244 v14 M-35 244 v14 M-33 244 v14 M-29 244 v14 M-25 244 v14 M-22 244 v14 M-18 244 v14 M-14 244 v14 M-11 244 v14" stroke="#1d2228" stroke-width="1.6"/>' +
      '<path d="M44 298 V236" stroke="#2b3440" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="30" y="300" width="30" height="6" rx="3" fill="#2b3440"/>' +
      '<rect x="22" y="200" width="44" height="40" rx="6" fill="#1d2228"/>' +
      '<rect x="27" y="205" width="34" height="30" rx="3" fill="#fff"/>' +
      '<path d="M31 210 v20 M34 210 v20 M38 210 v20 M41 210 v20 M45 210 v20 M48 210 v20 M52 210 v20 M56 210 v20" stroke="#1d2228" stroke-width="1.8"/>' +
      '<g class="tag"><rect x="26" y="184" width="36" height="13" rx="2" fill="#ffd400"/>' +
        '<text x="44" y="194" text-anchor="middle" ' + F + ' font-size="8" fill="#3a2f00">SCAN</text></g>' +
      '<path class="beam" d="M22 222 L-8 246 L-8 252 L22 228 Z" fill="#ff3b30" opacity=".45"/>',

    kantor:
      '<rect x="-56" y="214" width="112" height="86" fill="#f7f1dc" stroke="#2b3440" stroke-width="3"/>' +
      '<path d="M-66 216 L0 178 L66 216 Z" fill="#7a4043" stroke="#3a1a1d" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-40" y="224" width="80" height="14" rx="2" fill="#0b5394"/>' +
      '<text x="0" y="234.5" text-anchor="middle" ' + F + ' font-size="8" fill="#fff" letter-spacing="1">KANTOR</text>' +
      '<rect x="-14" y="250" width="28" height="50" rx="2" fill="#0a3d6b" stroke="#2b3440" stroke-width="2"/>' +
      '<circle cx="8" cy="276" r="2" fill="#ffd400"/>' +
      '<rect x="-48" y="248" width="26" height="22" fill="#26363e" stroke="#2b3440" stroke-width="2"/>' +
      '<rect x="22" y="248" width="26" height="22" fill="#26363e" stroke="#2b3440" stroke-width="2"/>' +
      '<path d="M-48 259 H-22 M-35 248 V270 M22 259 H48 M35 248 V270" stroke="#7d9aa5" stroke-width="1.5"/>' +
      '<path d="M52 214 V170" stroke="#2b3440" stroke-width="3"/>' +
      '<g class="kh-flag"><path d="M52 171 h22 v8 h-22 z" fill="#d9534f"/><path d="M52 179 h22 v8 h-22 z" fill="#fff" stroke="#c9d2da" stroke-width=".6"/></g>',

    // meja dokumen RAB / PA / Kontrak dengan stempel SETUJU (SEMBALUN)
    dokumen:
      '<rect x="-66" y="250" width="132" height="12" rx="3" fill="#9b6a43" stroke="#5e3d22" stroke-width="2"/>' +
      '<rect x="-58" y="262" width="8" height="38" fill="#7a5233"/><rect x="50" y="262" width="8" height="38" fill="#7a5233"/>' +
      '<g transform="rotate(-6 -20 236)"><rect x="-52" y="214" width="52" height="38" rx="2" fill="#fff" stroke="#2b3440" stroke-width="2"/>' +
        '<text x="-26" y="228" text-anchor="middle" ' + F + ' font-size="9" fill="#2b5c86">PA</text>' +
        '<path d="M-46 234 h40 M-46 240 h34 M-46 246 h28" stroke="#9aa5ad" stroke-width="2"/></g>' +
      '<rect x="-34" y="196" width="60" height="54" rx="2" fill="#fff" stroke="#2b3440" stroke-width="2.5"/>' +
      '<rect x="-34" y="196" width="60" height="12" fill="#0b5394"/>' +
      '<text x="-4" y="205.5" text-anchor="middle" ' + F + ' font-size="8.5" fill="#fff" letter-spacing="1">RAB</text>' +
      '<path d="M-28 216 h48 M-28 223 h40 M-28 230 h44 M-28 237 h30" stroke="#9aa5ad" stroke-width="2"/>' +
      '<g class="kh-stamp"><g transform="rotate(-14 6 238)"><rect x="-14" y="230" width="40" height="15" rx="3" fill="none" stroke="#d9534f" stroke-width="2.4"/>' +
        '<text x="6" y="241.5" text-anchor="middle" ' + F + ' font-size="8" fill="#d9534f">SETUJU</text></g></g>' +
      '<g class="kh-stamper"><rect x="34" y="214" width="16" height="20" rx="3" fill="#d9534f" stroke="#8e2b28" stroke-width="2"/>' +
        '<rect x="30" y="234" width="24" height="8" rx="2" fill="#2b3440"/><circle cx="42" cy="210" r="7" fill="#d9534f" stroke="#8e2b28" stroke-width="2"/></g>' +
      '<rect x="-60" y="242" width="22" height="8" rx="2" fill="#ffd400" stroke="#8a7300" stroke-width="1.2" transform="rotate(-20 -49 246)"/>'
  };

  // Kios umum untuk aplikasi yang belum punya gambar.
  function kios(nama, warna) {
    var t = String(nama || '').slice(0, 12);
    return '<rect x="-48" y="206" width="96" height="94" rx="8" fill="#f7f1dc" stroke="#2b3440" stroke-width="3"/>' +
      '<path d="M-56 214 h112 l-8 -18 h-96 z" fill="' + esc(warna || '#0b5394') + '" stroke="#2b3440" stroke-width="2.5"/>' +
      '<path d="M-40 214 v-18 M-24 214 v-18 M-8 214 v-18 M8 214 v-18 M24 214 v-18 M40 214 v-18" stroke="#fff" stroke-width="5" opacity=".5"/>' +
      '<rect x="-36" y="226" width="72" height="18" rx="3" fill="#fff" stroke="#2b3440" stroke-width="2"/>' +
      '<text x="0" y="239" text-anchor="middle" ' + F + ' font-size="9" fill="#1d2228">' + esc(t) + '</text>' +
      '<rect x="-14" y="254" width="28" height="46" rx="2" fill="#0a3d6b" stroke="#2b3440" stroke-width="2"/>';
  }

  /* ========================================================
     LATAR
     ======================================================== */

  function awanBurung() {
    return '<g class="awan a1"><ellipse cx="40" cy="44" rx="30" ry="10" fill="#fff"/><ellipse cx="56" cy="35" rx="17" ry="12" fill="#fff"/><ellipse cx="29" cy="38" rx="12" ry="9" fill="#fff"/></g>' +
      '<g class="awan a2"><ellipse cx="250" cy="24" rx="24" ry="8" fill="#fff" opacity=".95"/><ellipse cx="264" cy="18" rx="14" ry="9" fill="#fff" opacity=".95"/></g>' +
      '<g class="awan a3"><ellipse cx="150" cy="70" rx="20" ry="6" fill="#fff" opacity=".85"/><ellipse cx="160" cy="65" rx="11" ry="7" fill="#fff" opacity=".85"/></g>' +
      '<g class="burung"><g transform="translate(0 60)"><path class="kepak" d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#2b3440" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(16 -8) scale(.8)"><path class="kepak k2" d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#2b3440" stroke-width="1.8" stroke-linecap="round"/></g></g></g>';
  }

  function palem(x, y0, tinggi, miring) {
    var tx = x + miring, ty = y0 - tinggi;
    var daun = [[-36, 6], [-26, -12], [-8, -22], [12, -20], [30, -8], [38, 10], [-20, 18], [22, 20]].map(function (d) {
      return '<path d="M' + tx + ' ' + ty + ' Q' + (tx + d[0] * .55) + ' ' + (ty + d[1] * .55 - 10) + ' ' + (tx + d[0]) + ' ' + (ty + d[1] + 6) +
        ' Q' + (tx + d[0] * .5) + ' ' + (ty + d[1] * .5 - 2) + ' ' + tx + ' ' + (ty + 2) + 'Z"/>';
    }).join('');
    return '<path d="M' + x + ' ' + y0 + ' Q' + (x + miring * .2) + ' ' + (y0 - tinggi * .5) + ' ' + tx + ' ' + ty + '" stroke="#7b6a52" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + x + ' ' + y0 + ' Q' + (x + miring * .2) + ' ' + (y0 - tinggi * .5) + ' ' + tx + ' ' + ty + '" stroke="#a08c6c" stroke-width="6" stroke-dasharray="1.5 3.5" fill="none"/>' +
      '<g class="kh-daun" fill="#3f8f45" stroke="#1f5226" stroke-width=".6">' + daun + '</g>' +
      '<circle cx="' + (tx - 3) + '" cy="' + (ty + 5) + '" r="3.5" fill="#6b4a2a"/><circle cx="' + (tx + 3) + '" cy="' + (ty + 6) + '" r="3.5" fill="#6b4a2a"/>';
  }

  // Beranda: Gunung Rinjani di tengah, pantai di kanan.
  function latarBeranda(W) {
    var m = W * .45, pantai = W * .7;
    var ombak = '';
    for (var i = 0; i < 4; i++) {
      var y = 262 + i * 9;
      ombak += '<path class="kh-ombak o' + (i % 2) + '" d="M' + (pantai - 40) + ' ' + y + ' q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>';
    }
    return {
      langit: 'url(#khSky)',
      belakang:
        awanBurung() +
        // laut
        '<rect x="' + (pantai - 60) + '" y="246" width="' + (W - pantai + 140) + '" height="60" fill="url(#khLaut)"/>' +
        '<g clip-path="url(#khLautClip)">' + ombak + '</g>' +
        '<circle cx="' + (W * .9) + '" cy="58" r="20" fill="#ffd95a" opacity=".9"/>' +
        // gunung
        '<path d="M' + (m - 300) + ' 300 L' + (m - 110) + ' 150 L' + (m - 36) + ' 104 L' + (m - 8) + ' 118 L' + (m + 30) + ' 96 L' + (m + 104) + ' 160 L' + (m + 280) + ' 300 Z" fill="url(#khGunung)"/>' +
        '<path d="M' + (m - 48) + ' 112 L' + (m - 36) + ' 104 L' + (m - 8) + ' 118 L' + (m + 30) + ' 96 L' + (m + 50) + ' 114 L' + (m + 24) + ' 110 L' + (m - 6) + ' 126 L' + (m - 32) + ' 116 Z" fill="#c4d0d8"/>' +
        // bukit sabana
        '<path d="M-60 300 Q' + (W * .18) + ' 236 ' + (W * .4) + ' 282 T' + (pantai + 10) + ' 290 L' + (pantai + 10) + ' 300 Z" fill="#8fb36a"/>' +
        '<path d="M-60 300 Q' + (W * .3) + ' 262 ' + (W * .58) + ' 290 L' + (pantai) + ' 300 Z" fill="#6e9b4f"/>' +
        // tanah: rumput & jalan di kiri, pasir di kanan
        '<rect x="-60" y="298" width="' + (pantai + 60) + '" height="10" fill="#4f8f3e"/>' +
        '<rect x="-60" y="306" width="' + (pantai + 110) + '" height="100" fill="url(#khJalan)"/>' +
        '<path d="M' + (pantai - 30) + ' 296 Q' + (pantai + 20) + ' 300 ' + (pantai + 10) + ' 400 L' + (W + 60) + ' 400 L' + (W + 60) + ' 300 L' + (pantai - 30) + ' 296 Z" fill="#f1dca6"/>' +
        '<path d="M' + (pantai - 30) + ' 297 L' + (W + 60) + ' 301" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>' +
        palem(W * .96, 322, 150, -26) + palem(W * .74, 318, 110, 18),
      depan: ''
    };
  }

  function lantaiKayu(W, warna, garis) {
    var p = '';
    for (var x = -40; x < W + 60; x += 46) p += 'M' + x + ' 300 L' + (x - 30) + ' 400 ';
    return '<rect x="-60" y="300" width="' + (W + 120) + '" height="100" fill="' + warna + '"/>' +
      '<path d="' + p + 'M-60 336 H' + (W + 60) + ' M-60 370 H' + (W + 60) + '" stroke="' + garis + '" stroke-width="1.5" opacity=".6"/>' +
      '<rect x="-60" y="296" width="' + (W + 120) + '" height="6" fill="' + garis + '"/>';
  }

  function uangJatuh(W, n) {
    var h = '';
    for (var i = 0; i < n; i++) {
      var x = Math.round((i + .5) * W / n + (i % 2 ? 18 : -12));
      var hijau = i % 3 === 0;
      h += '<g class="kh-uang" style="animation-delay:' + (-i * 1.7) + 's;animation-duration:' + (9 + (i % 4) * 2) + 's">' +
        '<g transform="translate(' + x + ' 0)"><g class="kh-uang-in">' +
        '<rect x="-15" y="-8" width="30" height="16" rx="2" fill="' + (hijau ? '#7fc48e' : '#e7a0a0') + '" stroke="' + (hijau ? '#2f7a45' : '#a14a4a') + '" stroke-width="1.2"/>' +
        '<circle cx="0" cy="0" r="4.5" fill="none" stroke="' + (hijau ? '#2f7a45' : '#a14a4a') + '" stroke-width="1"/>' +
        '<text x="-11" y="-1.5" ' + F + ' font-size="4.5" fill="' + (hijau ? '#1f5a33' : '#7a2f2f') + '">Rp</text></g></g></g>';
    }
    return h;
  }

  // Keuangan: ruang dengan pintu brankas besar, grafik naik, uang & koin.
  function latarKeuangan(W) {
    var vx = W * .14, gx = W * .8;
    var jari = '';
    for (var a = 0; a < 6; a++) {
      var r = a * Math.PI / 3;
      jari += 'M' + (Math.cos(r) * 10).toFixed(1) + ' ' + (Math.sin(r) * 10).toFixed(1) + ' L' + (Math.cos(r) * 30).toFixed(1) + ' ' + (Math.sin(r) * 30).toFixed(1) + ' ';
    }
    var baut = '';
    for (var b = 0; b < 12; b++) {
      var t = b * Math.PI / 6;
      baut += '<circle cx="' + (Math.cos(t) * 62).toFixed(1) + '" cy="' + (Math.sin(t) * 62).toFixed(1) + '" r="3.2" fill="#5b666e"/>';
    }
    return {
      langit: '#e4efe8',
      belakang:
        '<rect x="-60" y="230" width="' + (W + 120) + '" height="70" fill="#cfe2d6"/>' +
        '<path d="M-60 230 H' + (W + 60) + '" stroke="#9cc1aa" stroke-width="4"/>' +
        // pintu brankas
        '<g transform="translate(' + vx + ' 168)">' +
          '<rect x="-84" y="-84" width="168" height="168" rx="14" fill="#7d8a93" stroke="#4d5960" stroke-width="5"/>' +
          '<circle r="70" fill="#a7b2b9" stroke="#4d5960" stroke-width="5"/>' + baut +
          '<circle r="44" fill="#8e9aa2" stroke="#4d5960" stroke-width="4"/>' +
          '<g class="kh-roda"><path d="' + jari + '" stroke="#36414a" stroke-width="7" stroke-linecap="round"/><circle r="10" fill="#36414a"/>' +
            '<circle cx="30" cy="0" r="5" fill="#ffd400"/></g>' +
          '<rect x="70" y="-24" width="14" height="48" rx="4" fill="#4d5960"/>' +
        '</g>' +
        // grafik naik
        '<g transform="translate(' + gx + ' 56)">' +
          '<rect x="-70" y="0" width="140" height="108" rx="6" fill="#fff" stroke="#2b3440" stroke-width="3"/>' +
          '<text x="-58" y="18" ' + F + ' font-size="11" fill="#1f6b4f">Rp</text>' +
          '<text x="58" y="18" text-anchor="end" ' + F + ' font-size="8" fill="#5b6470">ANGGARAN</text>' +
          '<rect x="-52" y="72" width="16" height="26" fill="#9cc1aa"/><rect x="-28" y="60" width="16" height="38" fill="#6fb08a"/>' +
          '<rect x="-4" y="48" width="16" height="50" fill="#3f9a6b"/><rect x="20" y="34" width="16" height="64" fill="#1f6b4f"/>' +
          '<path class="kh-naik" d="M-50 66 L-22 54 L4 42 L30 26 L50 20" fill="none" stroke="#f2c400" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M44 16 L54 19 L48 27" fill="none" stroke="#f2c400" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M-58 98 H60" stroke="#2b3440" stroke-width="2"/>' +
        '</g>' +
        // jam dinding
        '<g transform="translate(' + (W * .47) + ' 64)"><circle r="22" fill="#fff" stroke="#2b3440" stroke-width="3"/>' +
          '<path class="kh-jarum" d="M0 0 V-14" stroke="#2b3440" stroke-width="2.5" stroke-linecap="round"/><path d="M0 0 H10" stroke="#d9534f" stroke-width="2" stroke-linecap="round"/></g>' +
        lantaiKayu(W, '#c49a6c', '#8f6a45') +
        // tumpukan koin & karung uang
        '<g transform="translate(' + (W * .93) + ' 0)"><ellipse cx="0" cy="330" rx="16" ry="5" fill="#d9a400"/><rect x="-16" y="312" width="32" height="18" fill="#f2c400"/>' +
          '<ellipse cx="0" cy="312" rx="16" ry="5" fill="#ffe066" stroke="#d9a400"/><rect x="-14" y="296" width="28" height="16" fill="#f2c400"/><ellipse cx="0" cy="296" rx="14" ry="4.5" fill="#ffe066" stroke="#d9a400"/></g>' +
        '<g transform="translate(' + (W * .06) + ' 0)"><path d="M-22 342 Q-26 300 -8 296 L8 296 Q26 300 22 342 Z" fill="#c8a36a" stroke="#7a5a2a" stroke-width="2.5"/>' +
          '<path d="M-10 296 Q0 286 10 296" fill="none" stroke="#7a5a2a" stroke-width="3"/><text x="0" y="326" text-anchor="middle" ' + F + ' font-size="11" fill="#5a3f15">Rp</text></g>',
      depan: uangJatuh(W, Math.max(5, Math.round(W / 90)))
    };
  }

  // Akuntansi: ruang pembukuan dengan rak arsip, poster neraca, papan audit.
  function latarAkuntansi(W) {
    var rx = W * .13, nx = W * .5, cx = W * .85;
    var map = [['#2b5c86', '2024'], ['#22604a', '2025'], ['#9c6814', '2026'], ['#b23b2a', 'AUDIT'], ['#5b6470', 'JURNAL'], ['#2b5c86', 'BUKU BESAR']];
    var odner = '';
    map.forEach(function (m, i) {
      var row = i < 3 ? 0 : 1, col = i % 3;
      var x = -54 + col * 38, y = row ? 92 : 14;
      odner += '<rect x="' + x + '" y="' + y + '" width="30" height="62" rx="2" fill="' + m[0] + '" stroke="#1d2228" stroke-width="1.5"/>' +
        '<rect x="' + (x + 5) + '" y="' + (y + 8) + '" width="20" height="26" rx="1" fill="#fff"/>' +
        '<text transform="translate(' + (x + 15) + ' ' + (y + 21) + ') rotate(-90)" text-anchor="middle" ' + F + ' font-size="' + (m[1].length > 5 ? 4.2 : 5.5) + '" fill="#1d2228">' + m[1] + '</text>' +
        '<circle cx="' + (x + 15) + '" cy="' + (y + 48) + '" r="4" fill="none" stroke="#fff" stroke-width="1.6"/>';
    });
    var ceklis = '';
    for (var c = 0; c < 4; c++) {
      ceklis += '<rect x="-38" y="' + (40 + c * 18) + '" width="10" height="10" rx="2" fill="#fff" stroke="#2b3440" stroke-width="1.5"/>' +
        '<path d="M-34 ' + (52 + c * 18) + ' h44" stroke="#9aa5ad" stroke-width="2" transform="translate(12 -6)"/>' +
        (c < 3 ? '<path class="kh-cek c' + c + '" d="M-37 ' + (45 + c * 18) + ' l3 4 l7 -9" fill="none" stroke="#22604a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' : '');
    }
    return {
      langit: '#e7ecf4',
      belakang:
        '<rect x="-60" y="230" width="' + (W + 120) + '" height="70" fill="#cdd6e4"/>' +
        '<path d="M-60 230 H' + (W + 60) + '" stroke="#9fb0c8" stroke-width="4"/>' +
        // rak arsip
        '<g transform="translate(' + rx + ' 70)">' +
          '<rect x="-64" y="0" width="128" height="166" rx="4" fill="#9b6a43" stroke="#5e3d22" stroke-width="4"/>' +
          '<rect x="-58" y="8" width="116" height="72" fill="#6e4a2c"/><rect x="-58" y="86" width="116" height="72" fill="#6e4a2c"/>' +
          odner +
        '</g>' +
        // poster neraca (aktiva = pasiva)
        '<g transform="translate(' + nx + ' 12) scale(.86)">' +
          '<rect x="-78" y="0" width="156" height="118" rx="6" fill="#fff" stroke="#2b3440" stroke-width="3"/>' +
          '<text x="0" y="20" text-anchor="middle" ' + F + ' font-size="12" fill="#2b5c86" letter-spacing="2">NERACA</text>' +
          '<path d="M0 32 V96 M-34 96 H34" stroke="#2b3440" stroke-width="3" stroke-linecap="round"/>' +
          '<g class="kh-timbang"><path d="M-48 44 H48" stroke="#2b3440" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M-48 44 L-62 72 H-34 Z M48 44 L34 72 H62 Z" fill="#ffd95a" stroke="#8a7300" stroke-width="1.5"/>' +
            '<text x="-48" y="86" text-anchor="middle" ' + F + ' font-size="7" fill="#1d2228">AKTIVA</text>' +
            '<text x="48" y="86" text-anchor="middle" ' + F + ' font-size="7" fill="#1d2228">PASIVA</text></g>' +
          '<circle cx="0" cy="32" r="4" fill="#2b3440"/>' +
          '<text x="0" y="111" text-anchor="middle" ' + F + ' font-size="8" fill="#22604a">= SEIMBANG</text>' +
        '</g>' +
        // papan audit (ceklis) + kaca pembesar
        '<g transform="translate(' + cx + ' 46)">' +
          '<rect x="-48" y="0" width="96" height="124" rx="6" fill="#c98b5a" stroke="#7a5233" stroke-width="3"/>' +
          '<rect x="-40" y="16" width="80" height="102" rx="2" fill="#fff"/>' +
          '<rect x="-16" y="-6" width="32" height="14" rx="3" fill="#9aa5ad" stroke="#5b6470" stroke-width="2"/>' +
          '<text x="0" y="31" text-anchor="middle" ' + F + ' font-size="9" fill="#b23b2a" letter-spacing="1.5">AUDIT</text>' +
          ceklis +
          '<g class="kh-lup"><circle cx="34" cy="104" r="16" fill="#cfe9f7" fill-opacity=".6" stroke="#2b3440" stroke-width="4"/>' +
            '<path d="M45 116 L62 134" stroke="#2b3440" stroke-width="7" stroke-linecap="round"/></g>' +
        '</g>' +
        // lantai
        lantaiKayu(W, '#b9a58a', '#8a7558') +
        // kalkulator & tumpukan buku di lantai
        '<g transform="translate(' + (W * .94) + ' 0)"><rect x="-18" y="306" width="36" height="28" rx="3" fill="#2b5c86" stroke="#1d2228" stroke-width="2"/>' +
          '<rect x="-18" y="298" width="36" height="8" rx="2" fill="#22604a" stroke="#1d2228" stroke-width="2"/><rect x="-18" y="290" width="36" height="8" rx="2" fill="#9c6814" stroke="#1d2228" stroke-width="2"/></g>' +
        '<g transform="translate(' + (W * .05) + ' 0)"><rect x="-16" y="292" width="32" height="44" rx="4" fill="#3d444c" stroke="#1d2228" stroke-width="2"/>' +
          '<rect x="-11" y="297" width="22" height="9" rx="1" fill="#a6e3b8"/>' +
          '<g fill="#e6ebef"><rect x="-11" y="310" width="6" height="5"/><rect x="-3" y="310" width="6" height="5"/><rect x="5" y="310" width="6" height="5"/>' +
          '<rect x="-11" y="318" width="6" height="5"/><rect x="-3" y="318" width="6" height="5"/><rect x="5" y="318" width="6" height="5" fill="#ffd400"/>' +
          '<rect x="-11" y="326" width="6" height="5"/><rect x="-3" y="326" width="6" height="5"/><rect x="5" y="326" width="6" height="5"/></g></g>',
      depan: ''
    };
  }

  var LATAR = { beranda: latarBeranda, keuangan: latarKeuangan, akuntansi: latarAkuntansi };

  /* ========================================================
     ADEGAN
     ======================================================== */

  function adeganSVG(label) {
    return '<svg id="khSvg" viewBox="0 0 390 400" preserveAspectRatio="xMidYMax meet" role="img" aria-label="' + esc(label) + '">' +
      '<defs>' +
        '<linearGradient id="khSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c6ee"/><stop offset=".7" stop-color="#cfe9f7"/><stop offset="1" stop-color="#eef7fb"/></linearGradient>' +
        '<linearGradient id="khGunung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7f8f"/><stop offset="1" stop-color="#93a6b3"/></linearGradient>' +
        '<linearGradient id="khJalan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e3da"/><stop offset="1" stop-color="#c9c3b2"/></linearGradient>' +
        '<linearGradient id="khLaut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8fc0"/><stop offset="1" stop-color="#6fd0e2"/></linearGradient>' +
        '<clipPath id="khLautClip"><rect id="khLautRect" x="0" y="246" width="4000" height="54"/></clipPath>' +
      '</defs>' +
      '<rect id="khLangit" x="-60" width="4000" height="300" fill="url(#khSky)"/>' +
      '<g id="khLatar"></g>' +
      '<g id="khBenda"></g>' +
      MAN +
      '<g id="khDepan"></g>' +
      '<g id="khHit"></g>' +
    '</svg>' +
    '<div class="hBub" id="khBub"><b id="khBubT">Halo!</b><span id="khBubI"></span><i id="khBubTail"></i></div>';
  }

  function posisi(n) {
    if (n <= 1) return [0.5];
    if (n === 2) return [0.34, 0.66];
    if (n === 3) return [0.2, 0.5, 0.8];
    var out = [];
    for (var i = 0; i < n; i++) out.push(0.12 + i * 0.76 / (n - 1));
    return out;
  }

  // titik: [{nama, href, judul, isi, gambar, warna}]
  function adegan(jenis, titik, sapaan) {
    var svg = document.getElementById('khSvg');
    var wrap = document.getElementById('khScene');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 390, hx = 120, hdir = 1, hi = -1, hover = false, walkT = 0, cx = [], sk = 1;
    var POS = posisi(titik.length);
    var latarFn = LATAR[jenis] || latarBeranda;

    function layout() {
      var pw = wrap.clientWidth || 390;
      var tinggi = pw < 700 ? pw * 400 / 390 : Math.min(440, Math.max(340, window.innerHeight * .48));
      W = Math.max(390, Math.round(pw * 400 / tinggi));
      svg.setAttribute('viewBox', '0 0 ' + W + ' 400');
      svg.style.setProperty('--hw', W + 60);
      cx = POS.map(function (f) { return Math.round(W * f); });
      sk = Math.max(.68, Math.min(1, W / Math.max(3, titik.length) / 165));

      var L = latarFn(W);
      document.getElementById('khLangit').setAttribute('fill', L.langit);
      document.getElementById('khLatar').innerHTML = L.belakang;
      document.getElementById('khDepan').innerHTML = L.depan;

      document.getElementById('khBenda').innerHTML = titik.map(function (t, k) {
        return '<g class="kh-st" transform="translate(' + cx[k] + ' 300) scale(' + sk + ') translate(0 -300)">' +
          '<g class="hl" data-k="' + k + '"><rect x="-74" y="160" width="148" height="152" rx="10" fill="none" stroke="#ffd400" stroke-width="3.5" stroke-dasharray="14 3 6 3" stroke-linecap="round"/></g>' +
          '<g class="kh-obj">' + (GAMBAR[t.gambar] || kios(t.nama, t.warna)) + '</g>' +
          '<text class="kh-lbl" x="0" y="158" text-anchor="middle">' + esc(t.nama) + '</text>' +
        '</g>';
      }).join('');

      document.getElementById('khHit').innerHTML = titik.map(function (t, k) {
        return '<a href="' + esc(t.href) + '" target="_self" class="hit" data-k="' + k + '" aria-label="Buka ' + esc(t.nama) + '">' +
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

    function stand(k) {
      var x = cx[k] + 58 * sk;
      return x > W - 40 ? cx[k] - 58 * sk : x;
    }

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
        if (k >= 0) bubble(titik[k].judul, titik[k].isi);
        else bubble(sapa().replace(',', '') + '!', sapaan);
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

    // Berkeliling sendiri bila tidak disentuh. Satu benda: bolak-balik menyapa.
    setInterval(function () {
      if (hover || document.hidden) return;
      if (titik.length === 1) {
        if (hi === 0) walk(Math.max(40, cx[0] - 120 * sk), -1); else walk(stand(0), 0);
      } else {
        walk(stand((hi + 1) % titik.length), (hi + 1) % titik.length);
      }
    }, 4500);

    layout();
    bubble('Halo!', sapaan);
    setTimeout(layout, 60);
  }

  /* ========================================================
     BAGIAN HALAMAN
     ======================================================== */

  var IKON = {
    beranda: '<path d="M3 11l9-7 9 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    keuangan: '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.6"/><path d="M6 9.5v.01M18 15.5v.01"/>',
    akuntansi: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>',
    umum: '<path d="M4 20V8l8-4 8 4v12"/><path d="M9 20v-6h6v6M3 20h18"/>',
    lain: '<rect x="4" y="4" width="16" height="16" rx="3"/>'
  };

  function ikon(key) {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (IKON[key] || IKON.lain) + '</svg>';
  }

  function appbar(judul, sub, ikonHref) {
    return '<header class="appbar">' +
      '<a class="ab-ico" href="' + (ikonHref || '/') + '" target="_self" aria-label="Beranda Keu &amp; Umum">' +
        '<img src="/assets/favicon.svg" alt=""></a>' +
      '<div class="t"><b>' + esc(judul) + '</b><small>' + esc(sub) + '</small></div>' +
    '</header>';
  }

  // Menu bawah: kiri = Beranda (keuumum.github.io), lalu tiap bagian.
  function menuBawah(K, aktif) {
    return '<nav class="kh-nav" aria-label="Menu utama">' +
      '<a href="/" target="_self"' + (aktif === 'beranda' ? ' class="on" aria-current="page"' : '') + '>' + ikon('beranda') + 'Beranda</a>' +
      K.bagian.map(function (b) {
        return '<a href="' + esc(b.href) + '" target="_self"' + (aktif === b.id ? ' class="on" aria-current="page"' : '') + '>' + ikon(b.id) + esc(b.nama) + '</a>';
      }).join('') +
    '</nav>';
  }

  function jejak(bagian) {
    return '<nav class="kh-jejak" aria-label="Lokasi"><a href="/" target="_self">Keu &amp; Umum</a><span aria-hidden="true">›</span>' +
      '<span aria-current="page">' + esc(bagian.nama) + '</span></nav>';
  }

  function salam() {
    return '<section class="kh-greet"><div class="kh-hi">' + esc(sapa()) + '</div>' +
      '<div class="kh-name">' + esc(namaPengguna()) + '</div></section>';
  }

  function baris(href, warna, judul, ket, pill) {
    return '<a class="kh-it" href="' + esc(href) + '" target="_self" style="--c:' + esc(warna) + '">' +
      '<i aria-hidden="true"></i>' +
      '<span class="kh-it__t"><b>' + esc(judul) + '</b><small>' + esc(ket) + '</small></span>' +
      '<span class="kh-pill">' + esc(pill) + '</span></a>';
  }

  function renderBeranda(K, root) {
    document.title = K.nama;
    var semua = [];
    K.bagian.forEach(function (b) { b.apps.forEach(function (a) { semua.push(baris(a.href, b.warna, a.nama, a.ket, b.nama)); }); });

    root.innerHTML =
      appbar(K.nama, 'PLN UPK Lombok', '/') +
      '<div class="kh-home">' + salam() +
        '<section class="kh-scene" id="khScene"><div class="kh-wrap">' + adeganSVG('Petugas PLN memilih bagian Keuangan, Akuntansi, atau Umum') + '</div></section>' +
        '<section class="kh-sec"><div class="kh-head"><span class="hand">Pilih bagian</span></div>' +
          '<div class="kh-list">' + K.bagian.map(function (b) {
            return baris(b.href, b.warna, b.nama, b.ket, b.apps.length + ' aplikasi');
          }).join('') + '</div></section>' +
        '<section class="kh-sec"><div class="kh-head"><span class="hand">Semua aplikasi</span></div>' +
          '<div class="kh-list">' + (semua.join('') || '<div class="kh-empty">Belum ada aplikasi.</div>') + '</div></section>' +
        '<div class="kh-foot">' + esc(K.nama) + ' - © Han with Claude🤖✨</div>' +
      '</div>' + menuBawah(K, 'beranda');

    adegan('beranda', K.bagian.map(function (b) {
      var apps = b.apps.map(function (a) { return a.nama; }).join(', ');
      return {
        nama: b.nama, href: b.href, gambar: b.gambar, warna: b.warna,
        judul: b.adegan ? b.adegan.judul : b.nama,
        isi: b.ket + (apps ? ' (' + apps + ')' : '') + '. ' + (b.adegan ? b.adegan.ajak : 'Ketuk untuk membuka.')
      };
    }), 'Mau ke bagian mana? Sentuh brankas, kotak aset, atau kantor.');
  }

  function renderBagian(K, root, id) {
    var b = K.bagian.filter(function (x) { return x.id === id; })[0];
    if (!b) {
      root.innerHTML = appbar(K.nama, 'PLN UPK Lombok', '/') +
        '<div class="kh-home"><section class="kh-sec"><div class="kh-empty">Bagian "' + esc(id) + '" tidak ada di daftar nav.js.</div></section></div>' +
        menuBawah(K, '');
      return;
    }
    document.title = b.nama + ' | ' + K.nama;

    root.innerHTML =
      appbar(b.nama, K.nama + ', PLN UPK Lombok', '/') +
      jejak(b) +
      '<div class="kh-home">' + salam() +
        '<section class="kh-scene" id="khScene"><div class="kh-wrap">' + adeganSVG('Petugas PLN di ruang ' + b.nama) + '</div></section>' +
        '<section class="kh-sec"><div class="kh-head"><span class="hand">Aplikasi ' + esc(b.nama) + '</span>' +
            '<a class="lnk" href="/" target="_self">Ke beranda</a></div>' +
          '<div class="kh-list">' + (b.apps.map(function (a) { return baris(a.href, b.warna, a.nama, a.ket, 'Buka'); }).join('') ||
            '<div class="kh-empty">Belum ada aplikasi di bagian ini.</div>') + '</div></section>' +
        '<div class="kh-foot">' + esc(K.nama) + ' - © Han with Claude🤖✨</div>' +
      '</div>' + menuBawah(K, b.id);

    var ruang = b.id === 'keuangan' ? 'ruang keuangan' : b.id === 'akuntansi' ? 'ruang pembukuan' : 'bagian ' + b.nama;
    adegan(b.id, b.apps.map(function (a) {
      return { nama: a.nama, href: a.href, gambar: a.gambar, warna: b.warna, judul: a.nama, isi: a.ket + '. Ketuk untuk membuka!' };
    }), 'Selamat datang di ' + ruang + '. Sentuh benda di dekat saya untuk membuka aplikasinya.');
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
