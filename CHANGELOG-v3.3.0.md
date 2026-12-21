# IT MOVE v3.3.0 — MVP 2 Refinement + MVP 3 Smart Intelligence

## Perbaikan MVP 2
- Inisialisasi modul Wellness sekarang dipanggil saat aplikasi dimulai; sebelumnya modul hanya dirender saat menu dibuka sehingga listener tombol tidak pernah dipasang.
- Seluruh tombol Wellness diberi tipe button eksplisit dan event delegation dibuat lebih tahan terhadap klik pada elemen anak.
- Permintaan izin notifikasi dilakukan saat pengguna mengaktifkan pengingat, jika browser mendukungnya.
- Kontras mode gelap untuk kartu, label, teks, input, select, tombol, histori, dan ringkasan Wellness ditingkatkan.
- Tipografi Wellness diseragamkan menggunakan DM Sans untuk isi dan Manrope untuk judul dengan ukuran responsif.

## MVP 3 — Smart Intelligence
- Panduan posisi kamera menyesuaikan jenis gerakan dan landmark yang harus terlihat.
- Kalibrasi posisi netral tubuh di perangkat untuk sesi kamera.
- Umpan balik postur dasar untuk gerakan squat, sit-to-stand squat, push-up, dan sit-up berdasarkan perubahan kemiringan torso dari hasil kalibrasi.
- Rekomendasi gerakan personal lokal berdasarkan gerakan yang paling lama belum dilakukan dari riwayat aktivitas.
- Mempertahankan penghitung repetisi AI yang sudah tersedia untuk gerakan dengan aturan deteksi; gerakan yang belum memiliki aturan tervalidasi tetap dapat dihitung manual.

## Catatan batasan
- Kalibrasi dan umpan balik postur adalah heuristik pendamping, bukan penilaian biomekanik atau diagnosis medis.
- Rekomendasi menggunakan riwayat lokal dan aturan rotasi sederhana; belum menggunakan model machine learning yang dilatih dari data pengguna.
- Build Vite perlu dijalankan pada mesin pengguna setelah dependensi dipasang untuk platform OS yang sesuai.
