# VGA Class

VGA Class menyediakan les Kalkulus 1 dan 2 untuk mahasiswa ITS dan kampus lain. Mahasiswa bisa belajar privat atau berkelompok, secara online maupun tatap muka.

## Fitur

- **Program dan harga** — bandingkan tarif per mahasiswa berdasarkan mata kuliah, paket, jumlah peserta, durasi, dan pilihan kelas.
- **Mentor** — lihat profil mentor dan buka jadwal masing-masing langsung dari profilnya.
- **Jadwal** — cek sesi yang sudah terisi dan waktu yang bisa diajukan, lalu konfirmasikan pilihan lewat WhatsApp.
- **Beranda** — kenali VGA Class, jelajahi galeri, dan baca jawaban atas pertanyaan umum.

Website ini menggunakan Vue 3, TypeScript, Vite, dan Tailwind CSS. Layanan jadwal membaca Google Calendar lewat Apps Script dan menyimpan hasilnya di cache Cloudflare.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm.

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite. Jadwal demo aktif secara default saat pengembangan lokal. Untuk menggunakan kalender sendiri, salin [.env.example](.env.example) ke `.env`, isi konfigurasi server, lalu atur `VITE_SCHEDULE_DEMO=false`.

## Mengubah konten

Data program, tarif, mentor, galeri, dan FAQ ada di [src/content](src/content). Perhitungan harga ada di [src/utils/pricing.ts](src/utils/pricing.ts).

Untuk mengganti kutipan di bagian About dengan foto, simpan foto di `public/about/kelas.webp` lalu isi `aboutPhoto` di [src/content/brand.ts](src/content/brand.ts) dengan `src: "/about/kelas.webp"` dan `alt` berisi deskripsi foto. Gunakan foto rasio 6:5, misalnya 1200 × 1000 piksel. Kosongkan `src` untuk menampilkan kutipan lagi.

## Pengujian dan build

- `npm test` menjalankan tes unit dan komponen.
- `npm run build` memeriksa tipe, membuat hasil produksi di `dist/`, dan menjalankan pemeriksaan keamanan.
- `npm run test:e2e` menjalankan tes browser setelah build. Siapkan Chromium dengan `npx playwright install chromium`.
