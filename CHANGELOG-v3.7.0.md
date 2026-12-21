# IT MOVE 3.7.0 — Minimalist Modern UI Refinement

## Fokus perubahan
- Penyegaran visual halaman aplikasi ke gaya Minimalist Modern.
- Konsistensi tipografi, warna, radius, jarak, border, tombol, input, dan kartu.
- Perapian tampilan Beranda, Reminder, Aktivitas, Paket Gerakan, Panduan, Kamera, Penyelesaian, Riwayat, Wellness, dan Profil.
- Perbaikan responsivitas untuk layar kecil dan tablet.
- Penyesuaian visual mode gelap agar tetap terbaca.
- Pembersihan karakter literal `\\n` yang tidak sengaja muncul sebelum bagian Profil.

## Batasan yang dijaga
- Tidak mengubah file native Android Home Screen Widget.
- Tidak mengubah layout XML, provider, plugin, drawable, atau konfigurasi widget.
- Tidak mengubah ID elemen HTML yang dipakai JavaScript.
- Tidak mengubah logika aktivitas, paket gerakan, kamera, Wellness, riwayat, atau penyimpanan.

## Validasi
- Pemeriksaan sintaks JavaScript dasar dan keberadaan ID halaman dilakukan.
- Hash file native widget dibandingkan sebelum dan sesudah; tidak berubah.
- Build Vite/Gradle belum dijalankan di lingkungan ini karena instalasi dependensi npm tidak selesai.
