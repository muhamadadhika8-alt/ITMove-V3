# IT MOVE v3.5.0 — MVP 5 Wellness Intelligence

## Evaluasi MVP 4
- Peragaan gerakan memiliki hitung mundur 5 detik sebelum sampling dimulai.
- Sampling pose menolak landmark berkeyakinan rendah dan frame yang hampir identik untuk mengurangi sensitivitas terhadap jitter kamera.
- Widget Android diperluas dengan progres hidrasi, jumlah latihan selesai hari ini, waktu pembaruan, tombol membuka aplikasi, dan refresh periodik sistem.

## MVP 5
- Laporan 7 hari: hari aktif, streak, latihan berhasil, hidrasi, serta grafik hidrasi/gerakan.
- Achievement lokal berbasis aktivitas yang tercatat.
- Seluruh analitik menggunakan data local-first yang sudah tersedia; tidak mengirim data ke cloud.

## Batasan
- Widget menampilkan snapshot terakhir yang disinkronkan saat aplikasi berjalan dan pembaruan sistem periodik (interval Android minimal sekitar 30 menit).
- Tombol widget membuka aplikasi; kontrol hidrasi langsung dari widget dan refresh instan di latar belakang belum diimplementasikan.
- Streak dan pencapaian didasarkan pada catatan, bukan verifikasi otomatis kualitas gerakan.
