# IT MOVE v3.4.0 — MVP 3 Refinement + MVP 4 Android Experience

## Perbaikan MVP 3
- Tombol reset hidrasi menghapus hanya catatan air minum hari ini; data hari sebelumnya tetap disimpan dan konfirmasi ditampilkan sebelum penghapusan.
- Penambahan gerakan kini mendukung peragaan langsung di depan kamera.
- MediaPipe menangkap hingga 12 sampel landmark pose tubuh selama peragaan; video mentah tidak direkam atau disimpan.
- Sistem menghasilkan langkah panduan heuristik dari perubahan landmark dan menyusun ilustrasi stickman dari pose awal, tengah, dan akhir.
- Gerakan hasil peragaan disimpan lokal dan tetap memakai hitungan manual karena aturan hitung repetisi khusus belum divalidasi.

## MVP 4 — Android Experience
- Android Home Screen Widget native untuk akses cepat membuka IT MOVE.
- Ekspor jadwal pengingat aktivitas, hidrasi, istirahat mata, dan rutinitas tidur ke format kalender `.ics`.
- Notifikasi native Android untuk pengingat aktivitas utama serta pengingat wellness terjadwal berikutnya melalui Capacitor Local Notifications.
- Mode aksesibilitas dengan teks lebih besar, fokus keyboard lebih jelas, dan pengurangan animasi.
- Penyempurnaan permission notifikasi dan kompatibilitas Android.

## Batasan teknis yang perlu diketahui
- Widget saat ini merupakan widget akses cepat statis; sinkronisasi progres real-time ke widget memerlukan jembatan native tambahan.
- Calendar integration berupa ekspor `.ics`, bukan akses langsung untuk membaca/menulis kalender perangkat.
- Pengingat wellness native yang dijadwalkan merupakan pengingat berikutnya (one-shot); pengulangan berkelanjutan saat aplikasi tertutup memerlukan penjadwalan native periodik/background work lebih lanjut.
- Pose capture menggunakan MediaPipe Holistic yang sudah ada dan menyimpan landmark, bukan video. Sistem tidak mengklaim mengenali nama/kelas gerakan secara otomatis; teks instruksi disusun dari perubahan posisi sendi secara heuristik.
- Ilustrasi stickman dibangun dari landmark pose yang tertangkap; gerakan custom tetap memakai penghitung manual sampai algoritma repetisi spesifik diuji dan divalidasi.
