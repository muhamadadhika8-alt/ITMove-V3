# Uji Manual IT MOVE v3.4.0

## MVP 3 refinement
1. Buka Wellness > Hidrasi, catat 150 ml dan 250 ml. Pastikan total menjadi 400 ml.
2. Tekan Reset catatan hari ini, batalkan konfirmasi. Total harus tetap 400 ml.
3. Tekan reset lagi dan konfirmasi. Total hari ini harus menjadi 0 ml; riwayat tanggal sebelumnya tidak boleh hilang.
4. Buka Aktivitas > Buat gerakan sendiri. Isi nama dan target.
5. Pilih Peragakan gerakan di depan kamera, izinkan kamera, tunggu AI siap, lalu rekam minimal 2 pose.
6. Simpan. Gerakan harus muncul di daftar custom. Buka panduan: ilustrasi stickman harus memperlihatkan pose hasil tangkapan dan langkah panduan tersimpan.
7. Tutup dan buka ulang aplikasi; pastikan gerakan custom dan pose-nya masih ada. Hitungan repetisi custom tetap manual.

## MVP 4 Android
1. Aktifkan notifikasi dari Profil, lalu uji pengingat perangkat.
2. Aktifkan pengingat hidrasi dan istirahat mata. Pastikan pengingat berikutnya dijadwalkan pada Android.
3. Ekspor jadwal kalender dan buka file `it-move-jadwal.ics` dengan aplikasi kalender.
4. Aktifkan Mode aksesibilitas. Pastikan teks lebih besar, fokus keyboard jelas, dan animasi berkurang.
5. Build dan instal APK v3.4.0. Dari Home Screen, tambahkan widget IT MOVE. Ketuk widget untuk membuka aplikasi.

## Build checks
- `npm run check`
- `npm run build` (di Windows dengan dependensi npm yang sesuai)
- `npm run android:sync`
- `npm run android:apk`
