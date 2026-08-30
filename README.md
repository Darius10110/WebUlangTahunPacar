# Birthday Love Website — Hosting Publik

Website ini adalah Node.js app dengan upload admin dan penyimpanan media permanen.

## Deploy paling mudah: Railway
1. Upload isi folder ini ke repository GitHub privat/public.
2. Di Railway buat project baru → Deploy from GitHub Repo.
3. Tambahkan environment variable:
   - `ADMIN_PASSWORD` = password admin kamu
   - `DATA_DIR` = `/data`
4. Tambahkan Railway Volume dan mount ke `/data`.
5. Setelah deploy, buat Public Domain di Settings/Networking.
6. Buka URL publik tersebut dari HP untuk tes. QR admin otomatis mengikuti domain publik.

Folder `public/uploads` dan `media.json` awal dipakai sebagai seed. Saat volume `/data` masih kosong, server otomatis menyalin semua foto dan lagu awal ke volume tersebut, sehingga upload berikutnya tetap tersimpan.

## Lokal
```bash
npm install
ADMIN_PASSWORD=20in2026 npm start
```
