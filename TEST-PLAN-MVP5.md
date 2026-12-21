# Test Plan — IT MOVE v3.5.0

## Evaluasi MVP 4
1. Mulai perekaman contoh gerakan: tombol harus memulai hitung mundur 5, 4, 3, 2, 1 sebelum sampling pose aktif.
2. Diam di depan kamera: frame hampir identik tidak boleh memenuhi kuota sampel.
3. Bergerak perlahan: pose dengan landmark utama yang cukup terlihat dan perpindahan bermakna disimpan; minimal dua pose diperlukan sebelum simpan.
4. Batalkan saat countdown: timer harus berhenti dan kamera ditutup.

## MVP 5 — Wellness Intelligence
1. Tambah catatan hidrasi dan pastikan nilai hari ini serta laporan 7 hari berubah.
2. Selesaikan aktivitas gerakan dan pastikan hitungan latihan hari ini masuk ke laporan.
3. Periksa metrik hari aktif, streak, latihan selesai, hidrasi, dan pencapaian.
4. Periksa data lintas tanggal: laporan menampilkan tujuh tanggal lokal terakhir.
5. Pastikan data tetap lokal di localStorage.

## Android Widget
1. Instal APK pada Android dan tambahkan widget IT MOVE ke Home Screen.
2. Buka aplikasi, catat air minum dan selesaikan gerakan.
3. Pastikan widget menampilkan progres hidrasi dan jumlah latihan yang disinkronkan.
4. Ketuk widget/tombol Buka IT MOVE untuk membuka aplikasi.
5. Widget dapat melakukan refresh snapshot oleh Android dengan interval periodik; update langsung dari aplikasi saat data berubah.

## Pemeriksaan otomatis pada paket
- `npm run check`: lulus (termasuk wellness.js).
- XML Android: parsing berhasil.
- `npm run build`: belum dapat diverifikasi di lingkungan pembuat karena binary native Rolldown Linux tidak tersedia.
- Kompilasi Android: belum dapat diverifikasi karena Gradle distribution belum tersedia lokal dan jaringan eksternal tidak tersedia.
