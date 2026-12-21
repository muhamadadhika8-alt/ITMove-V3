# Implementation Plan — IT Move MVP

> Status awal: baseline aplikasi dan dokumen proyek sudah tersedia. Kiro harus audit perilaku nyata sebelum menandai task sebagai selesai. Jangan mengklaim task selesai hanya karena file ada.

- [x] 1. Tetapkan batasan produk dan ruang lingkup MVP
  - [x] 1.1 Dokumentasikan target pengguna, alur inti, dan out-of-scope.
  - [x] 1.2 Dokumentasikan Responsible AI, privasi, dan batasan simulasi.
  - [x] 1.3 Buat requirement acceptance criteria untuk sepuluh area fungsi.

- [ ] 2. Audit dan hardening state/persistence
  - [ ] 2.1 Validasi struktur localStorage saat load; tangani JSON rusak dan bentuk data yang tidak sesuai.
  - [ ] 2.2 Tangani kegagalan localStorage tanpa membuat aplikasi blank.
  - [ ] 2.3 Pastikan interval, nama, latihan, target, quiet hours, dan next reminder tervalidasi.
  - [ ] 2.4 Pastikan reset dan delete history menghapus data yang tepat.

- [ ] 3. Audit lifecycle sesi latihan
  - [ ] 3.1 Pastikan event invalid tidak mengubah counter.
  - [ ] 3.2 Pastikan sesi pause menolak event valid dan resume melanjutkan.
  - [ ] 3.3 Pastikan target tercapai hanya menyimpan satu record.
  - [ ] 3.4 Pastikan manual end menyimpan status belum tercapai.
  - [ ] 3.5 Pastikan timer Stretching berhenti saat pause dan menyimpan durasi yang benar.
  - [ ] 3.6 Pastikan timer dan timeout dibersihkan saat selesai/reset.

- [ ] 4. Audit pengingat
  - [ ] 4.1 Verifikasi countdown, reset interval, dan snooze 10 menit.
  - [ ] 4.2 Verifikasi quiet hours, termasuk rentang lintas tengah malam.
  - [ ] 4.3 Tampilkan batasan bahwa pengingat tidak dijamin ketika halaman ditutup/suspended.
  - [ ] 4.4 Pastikan Notification API hanya diminta setelah klik pengguna.

- [ ] 5. Audit riwayat dan statistik
  - [ ] 5.1 Verifikasi filter harian, mingguan, dan bulanan.
  - [ ] 5.2 Verifikasi statistik hanya berdasarkan record sesuai definisi yang tampil.
  - [ ] 5.3 Verifikasi empty state dan tampilan record Berhasil/Belum tercapai.
  - [ ] 5.4 Verifikasi perubahan timezone/tanggal tidak membuat tanggal invalid crash.

- [ ] 6. Audit UX, aksesibilitas, dan PWA
  - [ ] 6.1 Periksa semua layar pada viewport 390 × 844 dan desktop.
  - [ ] 6.2 Pastikan semua tombol utama dapat dicapai lewat keyboard dan memiliki nama aksesibel.
  - [ ] 6.3 Pastikan status simulasi tampak jelas pada layar deteksi dan hasil.
  - [ ] 6.4 Verifikasi manifest dan Service Worker pada localhost/HTTPS.
  - [ ] 6.5 Pastikan asset shell dapat dimuat ulang setelah cache pertama.

- [ ] 7. Verifikasi end-to-end dan serah terima
  - [ ] 7.1 Jalankan `node --check app.js`.
  - [ ] 7.2 Selesaikan `docs/QA-CHECKLIST.md` dan catat hasil aktual.
  - [ ] 7.3 Jalankan skenario demo 3–5 menit.
  - [ ] 7.4 Perbarui README dengan batasan dan hasil pengujian yang benar-benar dilakukan.

## Release gate
MVP boleh disebut siap demo setelah task 2–7 diverifikasi dan tidak ada bug blocker pada alur onboarding → pengingat → latihan → hasil → riwayat. Jangan menyebutnya sebagai AI vision app yang sudah aktif. KPI ≥90% baru dapat dinilai setelah integrasi model nyata dan pengujian lapangan teranotasi.
