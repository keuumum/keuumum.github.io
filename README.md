# keuumum.github.io

Beranda **Keu & Umum** UPK Lombok, dengan navigasi bersama untuk semua aplikasi.

| Alamat | Repo |
|---|---|
| `/` | repo ini (beranda) |
| `/keuangan/` dan `/keuangan/sembalun/` | `keuangan` |
| `/akuntansi/` dan `/akuntansi/asset/` | `akuntansi` |
| `/umum/` | `umum` |

## File penting

- `assets/nav.js`: **daftar semua bagian dan aplikasi** + bar navigasi + tombol pindah aplikasi.
  Tambah aplikasi baru cukup di sini.
- `assets/hub.js`: mengisi beranda dan halaman bagian dari daftar di `nav.js`.
- `assets/superapp.css`, `assets/api.js`: gaya dan klien Apps Script yang dipakai bersama
  (dipakai juga oleh SEMBALUN di repo `keuangan`).

## Memasang navigasi di halaman

```html
<!-- halaman baru: bar di atas -->
<script src="/assets/nav.js" defer></script>

<!-- aplikasi HP yang sudah punya .appbar: satu tombol di appbar -->
<script src="/assets/nav.js" data-mode="tombol" defer></script>
```

Semua tautan dibuka di tab yang sama, termasuk di aplikasi yang memakai `<base target="_blank">`.
