# QA Checklist — IT Move v3.0.0

## A. Countdown dan pengingat waktu
- [ ] Interval 30 / 45 / 60 / 90 menit ditampilkan dengan benar.
- [ ] Countdown dihitung dari timestamp absolut dan tidak melaju cepat.
- [ ] `nextAt` lama yang tidak valid atau terlalu jauh dikoreksi.
- [ ] Snooze 10 menit bekerja.
- [ ] Quiet hours menunda pengingat sampai jam selesai.
- [ ] Popup in-app muncul tepat ketika hitungan habis saat halaman aktif.

## B. Repetisi dan sesi
- [ ] Semua 14 aktivitas bawaan tampil dan dapat dipilih.
- [ ] Semua target latihan memakai satuan repetisi.
- [ ] Hitungan manual berfungsi untuk gerakan non-auto dan custom.
- [ ] Squat menghitung satu siklus turun lalu berdiri.
- [ ] Sit-to-Stand menghitung pola tekuk-lurus yang sesuai.
- [ ] Jumping Jack menghitung satu siklus terbuka lalu tertutup.
- [ ] Fist & Finger Spread heuristic diuji dibanding hitungan manusia; manual fallback tersedia.
- [ ] Jeda menghentikan kamera/hitungan; lanjutkan mencoba menyambung kamera.
- [ ] Sesi selesai/diakhiri dan riwayat tersimpan dengan benar.

## C. Kamera holistik
- [ ] Kamera baru diminta saat sesi dimulai.
- [ ] Preview kamera aktif setelah izin diterima.
- [ ] Model Holistic Landmarker dimuat, bukan Pose Landmarker lama.
- [ ] Kerangka 33 pose landmarks digambar ketika badan terdeteksi.
- [ ] Mesh wajah ditampilkan ketika wajah masuk bingkai.
- [ ] Kedua tangan masing-masing menampilkan jaringan 21 titik jari.
- [ ] Garis sumbu leher dan indikator perubahan orientasi kepala diperbarui dari frame awal.
- [ ] Status menjelaskan bagian tubuh/wajah/tangan yang belum terdeteksi.
- [ ] Setelah enam frame berurutan kehilangan pose/tangan, model fallback Pose/Hand diinisialisasi satu kali.
- [ ] Fallback memulihkan pose dan tiap tangan yang hilang tanpa menimpa hasil komponen lain yang masih valid.
- [ ] Kegagalan fallback tidak mengulang download/inisialisasi pada setiap frame; tombol retry sesi menginisialisasi ulang dengan bersih.
- [ ] Wajah, bahu, seluruh tubuh, serta kedua tangan diuji pada beberapa jarak dan pencahayaan.
- [ ] Izin ditolak, kamera hilang/dipakai aplikasi lain, koneksi model gagal, dan tombol retry diuji.
- [ ] Kamera, loop frame, dan model berhenti saat pause, finish, navigasi keluar, atau pagehide.

## D. Gerakan custom
- [ ] Gerakan tanpa file dapat ditambahkan.
- [ ] Nama minimal dua karakter dan target 1–100 tervalidasi.
- [ ] Instruksi sampai delapan baris ditampilkan dengan benar.
- [ ] Upload gambar di bawah 12 MB dapat dipreview dan tetap ada setelah reload.
- [ ] Upload video di bawah 12 MB dapat dipreview.
- [ ] File salah tipe/terlalu besar ditolak.
- [ ] Gerakan custom muncul di daftar aktivitas dan dropdown Profil.
- [ ] Gerakan custom dapat dimulai, dihitung manual, dicatat di riwayat, dan dihapus.
- [ ] UI tidak menyebut contoh file user sebagai pelatihan AI otomatis.

## E. Nada dan notifikasi
- [ ] Pilihan Silent, Gentle Chime, Soft Bell, dan Digital Pulse berfungsi.
- [ ] File audio maksimal 8 MB dapat diunggah, disimpan, dipreview, dan dihapus.
- [ ] Memutar preview baru menghentikan preview sebelumnya.
- [ ] Stop menghentikan audio custom dan nada Web Audio, menutup AudioContext, dan mencabut object URL.
- [ ] Pilihan nada tetap tersimpan setelah reload.
- [ ] Tombol Aktifkan memunculkan permintaan izin Notification API.
- [ ] Permission granted menampilkan notifikasi sistem uji.
- [ ] Reminder menampilkan popup in-app.
- [ ] Reminder menampilkan system notification jika izin tersedia.
- [ ] Klik notifikasi fokus/membuka aplikasi.
- [ ] Uji foreground/background pada OS target.
- [ ] Verifikasi bahwa browser closed / OS-suspended tidak dijanjikan.

## F. Data dan browser
- [ ] Riwayat versi sebelumnya tetap dapat dibaca.
- [ ] Custom media/audio berada di IndexedDB, bukan localStorage.
- [ ] Reset aplikasi menghentikan kamera dan membersihkan state lokal.
- [ ] `node --check app.js` dan `node --check sw.js` lulus.
- [ ] Jalankan `npm start`, lalu buka `http://localhost:3000` pada browser terbaru.
- [ ] Uji fisik dilakukan pada perangkat demo.


## G. Mode latihan layar penuh v2.9
- [ ] Tombol Layar penuh tampil pada header layar sesi kamera.
- [ ] Klik tombol masuk ke layar penuh native bila Fullscreen API didukung.
- [ ] Browser tanpa Fullscreen API tetap menampilkan fallback full-viewport.
- [ ] Preview kamera mengisi area utama, tanpa menutupi panel progres.
- [ ] Panel bawah selalu menampilkan nama gerakan, jumlah repetisi saat ini, dan target.
- [ ] Penambahan repetisi dari kamera memperbarui angka di panel bawah.
- [ ] Tombol tambah repetisi manual memperbarui penghitung yang sama.
- [ ] Progress bar dan persentase berubah sesuai jumlah repetisi.
- [ ] Tombol Jeda/Lanjutkan dan Akhiri tetap dapat digunakan dalam mode layar penuh.
- [ ] Tombol Keluar layar penuh dan tombol Escape (fallback) mengembalikan layout normal tanpa mereset progres.
- [ ] Penyelesaian target otomatis keluar dari layar penuh dan menampilkan hasil.
- [ ] Layout diuji dalam orientasi portrait dan landscape, termasuk safe area perangkat mobile.


## H. Build Web / PWA v3.0.0
- [ ] `npm install` selesai tanpa error pada Node.js 22.12+.
- [ ] `npm run check` lulus untuk server, app, native bridge, service worker, dan script helper.
- [ ] `npm run build` menghasilkan folder `www/` berisi index, asset hash, manifest, service worker, SVG, dan ikon PNG.
- [ ] `npm start` menyajikan build di `http://localhost:3000`.
- [ ] `GET /api/health` mengembalikan versi 3.0.0 dan platform web/android.
- [ ] Tidak ada seeded Tester state atau auto-navigation ke Aktivitas/Squat.
- [ ] PWA icon 192/512 tampil di browser install prompt/home screen.
- [ ] Deploy folder `www/` ke HTTPS; kamera dan notifikasi browser diizinkan hanya setelah aksi user.

## I. Android Capacitor v3.0.0
- [ ] `npm run android:add` membuat folder `android/` dan menyelesaikan konfigurasi izin/ikon.
- [ ] `AndroidManifest.xml` mendeklarasikan `CAMERA`, `POST_NOTIFICATIONS`, dan fitur kamera optional tanpa duplikasi.
- [ ] Android Studio melakukan Gradle Sync tanpa error.
- [ ] Runtime permission CAMERA ditampilkan pada sesi kamera pertama; jika granted, `getUserMedia()` menampilkan preview.
- [ ] MediaPipe Holistic dan fallback dapat dimuat pada model perangkat target.
- [ ] Runtime permission notifikasi Android diberikan melalui tombol Profil.
- [ ] Local Notification terjadwal untuk `nextAt`, termasuk ketika aplikasi di-background/ditutup.
- [ ] Snooze, perubahan interval/quiet hours, sesi selesai, dan reset aplikasi memperbarui/membatalkan jadwal native.
- [ ] Android Doze/battery optimization diuji; toleransi keterlambatan notifikasi didokumentasikan.
- [ ] `npm run android:apk` membangun `app-debug.apk` pada komputer dengan SDK/Gradle siap.
- [ ] APK release dibuat lewat Generate Signed Bundle/APK dengan keystore pemilik proyek.
- [ ] Keystore/password tidak berada di source ZIP atau Git.
