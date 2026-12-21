# Technical Decisions — IT Move v3.0.0

## TD-01 — Node.js static server + HTML/CSS/JavaScript
**Keputusan:** UI tetap HTML/CSS/JavaScript tanpa framework dan tanpa proses build; file disajikan oleh `server.js` menggunakan modul `http` bawaan Node.js.  
**Alasan:** source aplikasi sejak awal sudah JavaScript. Python hanya digunakan sebagai server file statis, bukan sebagai bahasa logika aplikasi. Node.js menghapus ketergantungan Python dan menyediakan endpoint health sederhana.  
**Konsekuensi:** tidak ada dependency npm eksternal untuk server; data tetap disimpan pada browser.

## TD-02 — Stitch design system
**Keputusan:** UI menggunakan tema terpisah `stitch-theme.css` agar gaya visual dapat diperbarui tanpa mengubah ID dan event handler yang dipakai `app.js`. Palet hijau, navy, mint, permukaan netral, dan hirarki font mengikuti referensi Stitch.  
**Alasan:** memisahkan presentasi dari logika interaksi dan mengurangi risiko regresi fitur.  
**Konsekuensi:** struktur DOM utama dipertahankan; beberapa komposisi visual tetap disesuaikan dengan komponen yang sudah tersedia.

## TD-03 — LocalStorage + IndexedDB
**Keputusan:** `localStorage` menyimpan preferensi, metadata gerakan custom, dan ringkasan riwayat; `IndexedDB` menyimpan file audio/gambar/video.  
**Alasan:** binary asset tidak cocok diletakkan pada localStorage.  
**Konsekuensi:** data hanya ada pada origin/browser perangkat dan bisa terhapus ketika data situs dibersihkan.

## TD-04 — Semua latihan berbasis repetisi
**Keputusan:** target aktivitas menggunakan repetisi. Countdown waktu hanya untuk pengingat berkala dan durasi informasi pada riwayat.  
**Alasan:** menghindari drift timer aktivitas.

## TD-05 — Countdown absolut
**Keputusan:** simpan deadline (`nextAt`) dan hitung sisa dari `Date.now()`. Nilai invalid/di luar interval maksimum dikoreksi dengan pengecualian quiet hours.  
**Konsekuensi:** tampilan tidak bergantung pada decrement counter, tetapi halaman dapat ditangguhkan OS/browser.

## TD-06 — Holistic Landmarker untuk semua sesi kamera
**Keputusan:** gunakan `@mediapipe/tasks-vision` Holistic Landmarker mode `VIDEO` saat kamera dibuka. Hasilnya mencakup `poseLandmarks`, `faceLandmarks`, `leftHandLandmarks`, dan `rightHandLandmarks`.  
**Alasan:** satu model mencakup postur badan, mesh wajah/orientasi kepala, dan detail jari kedua tangan. Secara teoritis 33 + 478 + (21 × 2) = 553 landmark.  
**Referensi:** https://developers.google.com/edge/mediapipe/solutions/vision/holistic_landmarker  
**Konsekuensi:** pemrosesan lebih berat daripada Pose Landmarker; perlu uji performa di laptop/ponsel target dan koneksi internet untuk pemuatan awal.

## TD-07 — Estimasi leher dan orientasi kepala
**Keputusan:** gunakan posisi landmark telinga/bahu pose dan landmark wajah untuk menggambar garis sumbu leher dan indikator perubahan orientasi kepala dari frame awal.  
**Batasan:** ini bukan model anatomi leher, bukan pengukuran sudut klinis, dan tidak menilai cedera atau kondisi kesehatan.

## TD-08 — Penghitungan aktivitas yang spesifik
**Keputusan:** evaluator landmark khusus tersedia untuk beberapa gerakan bawaan (squat, sit-to-stand, jumping jack, gerak jari, push-up, sit-up, gerak sisi badan, bahu, leher, pergelangan, dada, dan pinggul). Kualitas deteksi tetap eksperimental dan tombol hitung manual tersedia sebagai fallback. Gerakan custom tetap manual.  
**Alasan:** landmark holistik adalah koordinat, bukan pengenal universal gerakan. Contoh foto/video user disimpan hanya sebagai panduan dan tidak melatih model.  
**Konsekuensi:** semua sesi masih bisa menampilkan tracking, tetapi tidak semua sesi menghitung repetisi otomatis.

## TD-09 — Custom exercise builder
**Keputusan:** metadata custom disimpan di localStorage; gambar/video contoh disimpan di IndexedDB. Pengguna dapat menentukan nama, target dan instruksi.  
**Batasan:** custom exercise tidak menghasilkan classifier otomatis.

## TD-10 — Nada pengingat
**Keputusan:** nada built-in dibangun melalui Web Audio API; audio upload disimpan di IndexedDB dan dimainkan sebagai `Audio` object.  
**Konsekuensi:** autoplay policy browser/OS dapat membatasi suara otomatis. Sediakan preview berbasis klik pengguna.

## TD-11 — Popup dan notifikasi sistem
**Keputusan:** saat deadline tiba, tampilkan modal in-app; bila permission diberikan, panggil `ServiceWorkerRegistration.showNotification()`. Permission diminta dari aksi klik pengguna.  
**Referensi:** https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API  
**Konsekuensi:** notifikasi sistem tergantung support browser, secure context, izin, dan proses halaman yang berjalan. Tidak ada jaminan alarm setelah browser benar-benar ditutup tanpa push server atau scheduling native.

## TD-12 — Siklus hidup kamera
**Keputusan:** minta izin pada awal sesi; tampilkan preview; hentikan stream/model/loop saat jeda, sesi selesai, navigasi keluar, pagehide, atau error.  
**Privasi:** frame dan landmark hanya ada sementara di browser; tidak ada upload video.

## TD-13 — Validasi dan KPI
**Keputusan:** static source check, uji browser manual, serta uji hardware didokumentasikan terpisah.  
**Batasan:** target akurasi ≥90% pada ≥100 sesi berlabel belum divalidasi dan tidak boleh diklaim.

## TD-14 — Pose/hand recovery fallback (v2.4)
**Keputusan:** Holistic Landmarker tetap menjadi jalur utama. Bila pose atau salah satu tangan kosong selama enam frame berturut-turut, aplikasi memuat Pose Landmarker dan Hand Landmarker mandiri dengan ambang confidence 0,25 untuk mencoba memulihkan bagian yang hilang. Jalur fallback mencoba GPU lalu CPU, dan hanya dijalankan untuk komponen yang tidak muncul pada Holistic.
**Alasan:** satu model utama yang terpadu tetap menjaga sinkronisasi, sedangkan fallback khusus membantu ketika pelacakan pose/tangan gagal pada framing atau kondisi kamera tertentu.
**Konsekuensi:** fallback menambah beban komputasi saat aktif. Kualitas tetap tergantung jarak kamera, pencahayaan, sudut, oklusi, dan perangkat. Tidak menjamin semua landmark selalu muncul.

## TD-15 — Runtime service Node.js (v2.7)
**Keputusan:** gunakan Node.js built-in HTTP server untuk menyajikan aplikasi statis, dengan endpoint `/api/health` dan security headers dasar.  
**Alasan:** menghilangkan kebutuhan Python dan mempertahankan proyek tanpa framework/dependency server eksternal.  
**Konsekuensi:** tidak ada server database; seluruh data pengguna masih berada di browser.


## TD-16 — Vite build untuk single-source multi-platform (v3.0)
**Keputusan:** HTML/CSS/JS tetap menjadi satu source of truth; Vite membangun source ke folder `www/`, lalu web hosting dan Capacitor menggunakan artefak yang sama.
**Alasan:** Capacitor membutuhkan direktori web build yang eksplisit dan browser perlu dependency ESM dibundel secara benar.
**Konsekuensi:** `npm install` diperlukan; hasil build `www/` dapat dibuat dengan `npm run build`.

## TD-17 — Capacitor 8 Android wrapper (v3.0)
**Keputusan:** gunakan Capacitor 8 dengan `appId` `com.itmove.app` dan `webDir` `www`.
**Alasan:** mengemas antarmuka web yang sama menjadi aplikasi Android tanpa menulis ulang UI.
**Konsekuensi:** Android Studio dan Android SDK diperlukan untuk menghasilkan APK; APK debug dapat dibuat melalui Gradle. APK release membutuhkan keystore milik pemilik.

## TD-18 — Android camera permission (v3.0)
**Keputusan:** deklarasikan `android.permission.CAMERA` di manifest dan gunakan `getUserMedia()` di Capacitor WebView. Jangan minta mikrofon karena kamera menggunakan `audio: false`.
**Alasan:** MediaPipe bekerja pada stream kamera langsung; Capacitor Bridge WebChrome Client memetakan permintaan `VIDEO_CAPTURE` ke permission Android CAMERA.
**Konsekuensi:** permission runtime tetap harus disetujui pengguna dan diuji pada perangkat fisik.

## TD-19 — Native local notification scheduler (v3.0)
**Keputusan:** gunakan `@capacitor/local-notifications` untuk mengatur satu alarm pengingat berikutnya berdasarkan `state.nextAt`. Jadwal diperbarui saat onboarding, reset/snooze, perubahan pengaturan, dan sesi selesai.
**Alasan:** timer JavaScript browser dapat ditangguhkan ketika aplikasi masuk background; local notification disimpan oleh OS.
**Konsekuensi:** Android 13+ meminta `POST_NOTIFICATIONS`. Notifikasi standar dapat tertunda oleh Doze/optimasi baterai karena aplikasi tidak meminta exact-alarm special access.

## TD-20 — PWA notifications versus Android notifications (v3.0)
**Keputusan:** web memakai Notification API + Service Worker ketika halaman berjalan; Android memakai Local Notifications native.
**Alasan:** platform web dan native memiliki siklus hidup serta izin notifikasi berbeda.
**Konsekuensi:** PWA tidak menjamin timer ketika browser ditutup sepenuhnya; APK dapat menjadwalkan notifikasi di OS setelah izin diberikan.
