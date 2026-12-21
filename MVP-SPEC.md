# IT Move — Spesifikasi MVP v3.0.0

## Tujuan
Membantu mahasiswa membuat jeda gerak singkat saat belajar atau bekerja lama di depan komputer, dengan pengingat, panduan aktivitas, penghitung repetisi, pose tracking, hasil, dan riwayat.

## Fitur aplikasi
1. Onboarding nama, interval 30/45/60/90 menit, dan aktivitas pilihan.
2. Dashboard countdown timestamp absolut, progres harian, dan rekomendasi gerakan.
3. Pengingat dalam aplikasi, popup modal, snooze 10 menit, dan opsi notifikasi sistem browser pada Web/PWA dan Local Notifications native pada Android.
4. Katalog 14 aktivitas bawaan dan pilihan aktivitas custom.
5. Builder aktivitas custom: nama, target repetisi, sampai delapan langkah, contoh gambar/video opsional, hingga 50 gerakan.
6. Semua aktivitas fisik berbasis repetisi; timer hanya untuk pengingat dan informasi riwayat.
7. Kamera live dengan MediaPipe Holistic Landmarker pada setiap sesi kamera: pose, mesh wajah, orientasi kepala/leher estimatif, dan 21 landmark tiap tangan. Fallback Pose/Hand Landmarker aktif setelah enam frame berurutan kehilangan pose atau satu/dua tangan.
8. Penghitungan otomatis prototipe memakai evaluator berbasis landmark yang spesifik untuk sejumlah gerakan. Input repetisi manual tetap tersedia sebagai fallback ketika kamera atau deteksi tidak optimal.
9. Nada pengingat: silent, Gentle Chime, Soft Bell, Digital Pulse, dan unggahan audio pribadi.
10. Jeda, lanjutkan, akhiri, hasil Berhasil/Belum tercapai, riwayat dan statistik.
11. Profil, preferensi, quiet hours, notifikasi, hapus riwayat, reset, PWA service worker pada Web serta native notification scheduler pada Android.
12. Penyimpanan lokal: localStorage untuk data ringkas dan IndexedDB untuk aset biner.

## Runtime dan UI versi 3.0.0
- Aplikasi menggunakan Vite untuk build asset web ke `www/`; Node.js built-in HTTP server (`server.js`) menyajikan hasil build.
- Tampilan diperbarui mengikuti delapan layar Stitch melalui `stitch-theme.css`; logika aplikasi dan penyimpanan browser tetap dipertahankan.
- Navigasi utama memuat Beranda, Aktivitas, Riwayat, dan Profil; panduan gerakan menampilkan animasi stickman spesifik gerakan.
- Sesi kamera mendukung mode layar penuh menggunakan Fullscreen API atau fallback CSS. Panel bawah tetap menampilkan jumlah/target repetisi, progress, input manual, jeda, dan akhiri.
- Endpoint `GET /api/health` tersedia untuk memeriksa server.

## Batasan eksplisit
- Holistic Landmarker menghasilkan gabungan landmark tubuh, wajah, dan tangan; 553 merupakan total teoritis saat seluruh bagian terdeteksi (33 pose + 478 wajah + 42 tangan). Model tidak menjamin semua titik hadir setiap frame.
- Perkiraan sudut/orientasi leher merupakan indikator geometris, bukan penilaian klinis atau alat medis.
- Contoh foto/video pada gerakan custom hanya menjadi panduan visual; file tidak digunakan untuk melatih model.
- Tidak ada pengenal universal untuk gerakan baru. Gerakan custom dicatat manual.
- Heuristic hitung jari dan counter pose bersifat eksperimental. KPI akurasi 90% pada 100 sesi belum diuji.
- Pengingat browser tidak dijamin jika browser ditutup sepenuhnya atau OS menangguhkan proses tanpa layanan push/native scheduling.
- Tidak ada backend, akun, atau sinkronisasi.
- Produk bukan alat diagnosis atau perawatan medis.

## Aturan inti
- Countdown pengingat dihitung dari deadline absolut `nextAt`, tidak decrement counter.
- Latihan fisik selalu dihitung dalam repetisi.
- Counter otomatis hanya menambah hitungan sesudah satu siklus state-machine/heuristic selesai.
- Semua sesi kamera memuat Holistic Landmarker bila izin kamera dan model tersedia.
- Jika kamera/model gagal, UI memberikan pesan yang relevan dan input manual tetap tersedia. Jika Holistic kehilangan pose/tangan, jalur model Pose/Hand mandiri mencoba pemulihan.
- Ketika sesi dijeda, kamera dihentikan. Saat dilanjutkan, aplikasi mencoba menghubungkan kamera kembali.
- Data pose/frame tidak dipersistenkan atau dikirim ke server.
- Notifikasi sistem baru berjalan setelah izin pengguna diberikan.

## Data utama
State lokal: `name`, `interval`, `exercise`, `goal`, `quietStart`, `quietEnd`, `nextAt`, `history[]`, `customExercises[]`, `reminderSound`, `customSoundKey`. Blob gambar/video/audio disimpan di IndexedDB.

Record riwayat: `id`, `exerciseId`, `exercise`, `reps`, `target`, `unit`, `durationSeconds`, `status`, `startedAt`.

## KPI dan validasi
Target evaluasi akademik tetap akurasi minimal 90% pada setidaknya 100 sesi berlabel, dibandingkan penilaian manual. Target ini belum dapat diklaim sampai dataset, pengujian gerakan, dan perhitungan metrik selesai.


## Multi-platform v3.0.0

- Source web tetap menjadi single source of truth dan dibangun oleh Vite ke `www/`.
- Capacitor 8 mengemas folder `www/` menjadi aplikasi Android.
- Local Notifications menyediakan satu jadwal pengingat native berikutnya setelah izin diberikan.
- Akses kamera native memakai `getUserMedia()` di Capacitor WebView dengan permission Android `CAMERA`.
- Website PWA dan APK tetap menyimpan data latihan secara lokal, tidak ada sinkronisasi akun/cloud.
