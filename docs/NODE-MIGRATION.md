# Catatan Migrasi Runtime ke Node.js

## Kondisi source sebelum migrasi

- `index.html`, `styles.css`, `app.js`, dan `sw.js` sudah berupa HTML/CSS/JavaScript.
- Perintah Python hanya menjalankan server statis lokal pada port `8000`.
- State pengguna disimpan di `localStorage` dan `IndexedDB` browser, bukan pada backend Python.

## Kondisi setelah migrasi

- `server.js` menggunakan Node.js `http`, `fs`, dan `path` bawaan.
- Port default adalah `3000`; dapat diubah dengan environment variable `PORT`.
- `GET /api/health` memberikan status server serta versi aplikasi.
- File statis disajikan dengan MIME type dan cache policy yang sesuai.
- Server menolak metode selain GET/HEAD dan memeriksa path agar tidak dapat keluar dari root project.
- Tidak ada dependency npm eksternal yang diperlukan untuk menjalankan server.

## Perintah

```bash
npm start
npm run check
```

Buka `http://localhost:3000`. Kamera browser hanya dapat digunakan pada secure context seperti `localhost` atau HTTPS.

## Tidak ada pemindahan penyimpanan pengguna ke server

Migrasi ini mengganti runtime server lokal, bukan mengubah model privasi. Riwayat, preferensi, aktivitas custom, dan media tetap tersimpan di browser pengguna. Tidak ada upload video maupun database server pada MVP.
