# VGA Class

Website les Kalkulus 1 dan 2 untuk mahasiswa. Pengunjung dapat membandingkan paket dan harga, melihat profil mentor, serta mengecek jadwal sebelum menghubungi admin lewat WhatsApp.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm.

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite. Mode lokal memakai jadwal demo secara default. Untuk mengatur integrasi kalender, salin [.env.example](.env.example) ke `.env` dan isi konfigurasi server.

## Pengujian dan build

- `npm test` menjalankan tes unit dan komponen.
- `npm run build` memeriksa tipe, membuat hasil produksi di `dist/`, dan menjalankan pemeriksaan keamanan.
- `npm run test:e2e` menjalankan tes browser setelah build. Siapkan Chromium dengan `npx playwright install chromium`.
