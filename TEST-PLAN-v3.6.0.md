# IT MOVE v3.6.0 — Test Plan

## A. Paket Gerakan

| Input / tindakan | Hasil yang diharapkan |
|---|---|
| Buka Aktivitas | Daftar gerakan paket tampil dengan checkbox dan target repetisi |
| Pilih 3 gerakan, isi target 8, 10, 12 lalu Simpan | Paket dan target per gerakan tersimpan lokal |
| Keluar lalu buka Aktivitas lagi | Pilihan paket tersimpan dimuat kembali |
| Tekan Mulai Paket | Panduan gerakan pertama dibuka dengan indikator urutan paket |
| Selesaikan gerakan pertama | Layar penyelesaian menawarkan gerakan berikutnya |
| Selesaikan seluruh gerakan | Paket ditandai selesai dan aplikasi kembali ke Beranda |
| Hapus gerakan custom yang ada di paket | Gerakan tidak valid dikeluarkan dari paket ketika dibaca kembali |

## B. Navigasi

| Input / tindakan | Hasil yang diharapkan |
|---|---|
| Periksa bottom navigation | Beranda, Aktivitas, Wellness, Riwayat; tidak ada menu Profil |
| Tekan avatar header | Halaman Profil tetap dapat diakses |
| Periksa ikon Wellness | Ikon SVG tetes air terlihat konsisten dengan navigasi |

## C. Kamera

| Input / tindakan | Hasil yang diharapkan |
|---|---|
| Mulai sesi gerakan berkamera | Kamera depan diminta sebagai default |
| Tekan Kamera belakang | Stream kamera diganti ke kamera environment jika tersedia |
| Tekan Kamera depan | Stream kembali ke kamera user jika tersedia |
| Perangkat tidak memiliki kamera belakang | Browser mencoba fallback; status kamera menjelaskan jika akses gagal |

## D. Widget Android

| Input / tindakan | Hasil yang diharapkan |
|---|---|
| Buka atau ubah data hidrasi di aplikasi | Progres widget mengikuti data terbaru |
| Selesaikan sesi gerakan | Movement progress dan streak widget diperbarui |
| Tekan +250 ml di widget | Widget bertambah 250 ml; saat aplikasi aktif/kembali dibuka, catatan lokal ikut bertambah 250 ml |
| Tekan Istirahat mata | Aplikasi dibuka dan sesi jeda mata 20 detik dimulai |
| Tekan Napas | Aplikasi dibuka dan latihan napas terpandu dimulai |
| Tekan Buka | Aplikasi IT MOVE terbuka |

## E. Pemeriksaan otomatis yang dijalankan

- `npm run check` — lulus.
- Seluruh XML Android — berhasil diparse.
- HTML — tidak ditemukan ID duplikat; seluruh referensi ID statis dari `app.js` dan `wellness.js` tersedia.
- Build Vite dan kompilasi Android perlu dijalankan pada mesin pengembangan Windows/Android karena binary Rolldown Linux dan distribusi Gradle tidak tersedia di lingkungan pemeriksaan ini.
