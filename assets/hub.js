/*
 * KEU & UMUM - ISI BERANDA DAN HALAMAN BAGIAN
 * Dibaca dari DAFTAR di nav.js, jadi tidak perlu diedit
 * saat menambah aplikasi.
 *
 *   <body data-hub="beranda">     -> semua bagian
 *   <body data-hub="keuangan">    -> aplikasi di bagian Keuangan
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function appRow(a) {
    var extra = (a.tautan || []).map(function (t) {
      // Tautan luar (spreadsheet) dibuka di tab baru agar form tetap terbuka.
      return '<a class="hub-app__extra" href="' + esc(t.href) + '" target="_blank" rel="noopener">' + esc(t.nama) + '</a>';
    }).join('');

    return '<li class="hub-app">' +
      '<a class="hub-app__main" href="' + esc(a.href) + '" target="_self">' +
        '<b>' + esc(a.nama) + '</b><span>' + esc(a.ket) + '</span>' +
        '<i class="hub-app__go" aria-hidden="true"></i>' +
      '</a>' + (extra ? '<div class="hub-app__links">' + extra + '</div>' : '') +
    '</li>';
  }

  function appList(b) {
    if (!b.apps.length) {
      return '<p class="hub-empty">Belum ada aplikasi di bagian ini.</p>';
    }
    return '<ul class="hub-apps">' + b.apps.map(appRow).join('') + '</ul>';
  }

  function renderBeranda(K, root) {
    document.title = K.nama;
    root.innerHTML =
      '<header class="hub-head"><div class="hub-head__in">' +
        '<h1>' + esc(K.nama) + '</h1>' +
        '<p>' + esc(K.unit) + '</p>' +
      '</div>' + RIDGE + '</header>' +
      '<div class="hub-main hub-main--grid">' +
        K.bagian.map(function (b) {
          return '<section class="hub-sec" style="--c:' + esc(b.warna) + '" aria-labelledby="sec-' + esc(b.id) + '">' +
            '<a class="hub-sec__head" href="' + esc(b.href) + '" target="_self">' +
              '<h2 id="sec-' + esc(b.id) + '">' + esc(b.nama) + '</h2>' +
              '<p>' + esc(b.ket) + '</p>' +
            '</a>' +
            appList(b) +
          '</section>';
        }).join('') +
      '</div>' +
      '<footer class="hub-foot">' + esc(K.nama) + ', ' + esc(K.unit) + '</footer>';
  }

  function renderBagian(K, root, id) {
    var b = K.bagian.filter(function (x) { return x.id === id; })[0];
    if (!b) {
      root.innerHTML = '<div class="hub-main"><p class="hub-empty">Bagian "' + esc(id) + '" tidak ada di daftar nav.js.</p></div>';
      return;
    }
    document.title = b.nama + ' | ' + K.nama;
    root.innerHTML =
      '<header class="hub-head hub-head--sec" style="--c:' + esc(b.warna) + '"><div class="hub-head__in">' +
        '<a class="hub-back" href="/" target="_self">Beranda</a>' +
        '<h1>' + esc(b.nama) + '</h1>' +
        '<p>' + esc(b.ket) + '</p>' +
      '</div>' + RIDGE + '</header>' +
      '<div class="hub-main">' +
        '<section class="hub-sec hub-sec--solo" style="--c:' + esc(b.warna) + '" aria-label="Aplikasi ' + esc(b.nama) + '">' +
          appList(b) +
        '</section>' +
      '</div>';
  }

  var RIDGE =
    '<svg class="hub-ridge" viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">' +
    '<path fill="#edf1ee" d="M0 72 L0 58 L120 52 L230 56 L360 40 L470 46 L560 30 L640 34 L720 8 L770 22 L820 18 L900 38 L1010 34 L1120 48 L1240 42 L1340 54 L1440 50 L1440 72 Z"/></svg>';

  function start() {
    var K = window.KEUUMUM;
    var root = document.getElementById('hub');
    if (!K || !root) return;
    var which = document.body.getAttribute('data-hub') || 'beranda';
    if (which === 'beranda') renderBeranda(K, root);
    else renderBagian(K, root, which);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
