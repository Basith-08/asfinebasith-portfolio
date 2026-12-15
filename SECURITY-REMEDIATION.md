# Perbaikan dependency — 15 Desember 2026

## Temuan awal

API GitHub menunjukkan 7 alert Dependabot terbuka: 1 high, 5 medium,
dan 1 low. Alert tersebut mewakili 5 advisory unik; dua advisory
terdeteksi pada `package.json` dan `package-lock.json` sekaligus.

`package.json` mengizinkan Vite `>=6.4.3`, termasuk versi yang rentan.
`package-lock.json` mengunci Vite `8.0.16`, yang juga rentan. Mengubah
batas versi saja tidak cukup karena instalasi menggunakan versi lockfile.

| Alert GitHub | Advisory | Tingkat | Dampak dan kondisi utama |
| --- | --- | --- | --- |
| [#9](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/9) | [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm) | High | Pemeriksaan keberadaan path dapat dilewati pada Windows; jika digabungkan dengan kelemahan escaping, dapat menyebabkan command injection melalui pembuka editor. |
| [#8](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/8), [#13](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/13) | [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv) | Medium | Karakter `%` tidak di-escape dengan benar pada Windows; nama file dan nilai environment yang dikendalikan penyerang dapat menyebabkan eksekusi perintah. |
| [#10](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/10) | [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw) | Medium | Nama file dapat ditafsirkan sebagai flag/perintah editor; pengguna Vite terdampak pada WSL dengan editor tertentu dan file buatan penyerang. |
| [#11](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/11), [#14](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/14) | [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22) | Medium | Dev server non-Windows yang diekspos ke jaringan dapat menyajikan file di luar `server.fs.allow` jika path import proyek cocok dengan path sistem dan tidak diblokir `server.fs.deny`. |
| [#12](https://github.com/Basith-08/asfinebasith-portfolio/security/dependabot/12) | [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw) | Low | Custom middleware yang meneruskan URL request ke `transformIndexHtml` dapat memuat JavaScript lintas origin melalui inline module. |

Audit npm juga menemukan dua advisory tambahan pada dependency turunan
PostCSS yang belum tercantum dalam daftar alert GitHub saat pemeriksaan:

- [nanoid — GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8): high menurut npm; custom generator dengan ukuran nol dapat berulang tanpa henti. Versi awal `3.3.17`, perbaikan mulai `3.3.18`.
- [source-map-js — GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q): high menurut npm; offset section pada indexed source map dapat menyebabkan denial of service pada event loop. Versi awal `1.2.1`, perbaikan mulai `1.2.2`.

Jumlah `3 high` dari npm audit awal adalah jumlah paket terdampak
(`vite`, `nanoid`, `source-map-js`), bukan jumlah advisory atau alert GitHub.

## Perubahan

| Paket/konfigurasi | Sebelum | Sesudah |
| --- | --- | --- |
| Rentang Vite di `package.json` | `>=6.4.3` | `^8.4.3` |
| Vite di lockfile | `8.0.16` | `8.4.3` |
| PostCSS | `8.5.26` | `8.5.35` |
| nanoid | `3.3.17` | `3.3.20` |
| source-map-js | `1.2.1` | `1.3.0` |
| Rolldown | `1.0.3` | `1.4.0` |
| Lightning CSS | `1.32.0` | `1.33.0` |
| picomatch | `4.0.4` | `4.0.7` |

Vite `8.4.3` adalah versi stabil terbaru menurut registry npm pada saat
pemeriksaan. Versi ini berada di luar seluruh rentang rentan pada alert
awal dan kompatibel dengan peer dependency `vite: ^8.0.0` milik
`@vitejs/plugin-react@6.0.2`. Rentang caret menjaga pembaruan dalam major 8.
Pembaruan Vite sekaligus menyegarkan dependency turunannya dan PostCSS
di lockfile; tidak diperlukan override atau `npm audit fix --force`.

React dan React DOM tetap `18.3.1`. Kode aplikasi dan konfigurasi Vite
tidak diubah. Binding native lintas platform di lockfile ikut berubah
mengikuti versi Rolldown dan Lightning CSS.

## Verifikasi

- `npm ci --cache /tmp/asfinebasith-npm-cache`: instalasi bersih berhasil.
- `npm run build`: berhasil dengan Vite `8.4.3`, 25 modul ditransformasi.
- `npm audit --json`: 0 vulnerabilities pada seluruh dependency.
- `npm audit --omit=dev`: 0 vulnerabilities pada dependency production.
- `npm ls --all`: berhasil, tidak ada konflik dependency wajib; paket optional untuk platform/fitur lain memang tidak dipasang.
- `git diff --check`: tidak ada kesalahan whitespace.
- Chrome headless pada hasil build lokal: judul halaman dan hero tampil,
  section about/projects/process/contact tersedia, 7 kartu proyek tampil,
  tidak ada gambar rusak atau respons aset lokal dengan HTTP >= 400,
  serta tidak ada runtime exception selama pemeriksaan.
- Ukuran desktop 1440×1000 dan mobile 390×844 diperiksa. Tombol menu
  mobile membuka menu, tautan proyek mengubah hash ke `#projects`,
  dan menu kembali tertutup setelah navigasi.

Pemeriksaan dilakukan dengan Node `26.13.1` dan npm `11.20.0` pada Linux.
Vite memerlukan Node `^20.19.0 || >=22.12.0`.

## Interpretasi dan batas pemeriksaan

Temuan ini menunjukkan penggunaan dependency dengan kerentanan yang
diketahui, bukan bukti bahwa situs telah diretas. Konfigurasi proyek
berupa SPA standar tanpa custom middleware atau pengaturan `server.host`.
Sebagian besar advisory Vite tersebut menyasar dev server dan integrasi
editor, bukan JavaScript statis yang disajikan dari folder `dist`.

Uji browser memeriksa hasil build lokal, bukan deployment production.
Eksploitasi khusus Windows/WSL tidak dijalankan; penutupan kerentanannya
diverifikasi melalui versi paket dan database advisory. Audit bersih
berlaku terhadap advisory yang tersedia pada waktu pemeriksaan, bukan
jaminan tidak adanya kerentanan yang belum diketahui.

Dependabot menilai branch default GitHub. Alert baru dapat dinyatakan
tertutup setelah perubahan tersedia pada `main` dan GitHub memproses
ulang dependency graph; alert tidak ditutup dengan dismissal manual.
