# IT Move v3.1.0 — MVP 1 Smart Core

## Fitur
- Smart Reminder 2.0 dengan interval 15–120 menit dan snooze 5–20 menit.
- Custom Daily Goal 1–20 aktivitas per hari.
- Pencarian gerakan berdasarkan nama, durasi, dan langkah instruksi.
- Tema terang, gelap, dan mengikuti perangkat.
- Ringkasan analitik 7 hari: sesi selesai, total menit bergerak, dan jumlah hari aktif.

## Kompatibilitas dan privasi
- Mempertahankan localStorage key `itmove_mvp_v1`.
- Mempertahankan struktur record riwayat dan penyimpanan IndexedDB untuk aset.
- Tidak menambahkan backend, akun, atau sinkronisasi cloud.
- Tidak mengubah alur pemrosesan kamera/MediaPipe.

## Pemeriksaan
- `node --check` lulus untuk app.js, server.js, native-bridge.js, public/sw.js, dan skrip Android.
- Pemeriksaan ID statis pada HTML tidak menemukan selector aplikasi yang hilang.
- Build Vite dan uji fisik Android tetap perlu dijalankan di lingkungan pengembang dengan dependency terpasang.
