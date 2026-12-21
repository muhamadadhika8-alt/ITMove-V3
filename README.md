# IT Move — Multi Platform

**Versi:** 3.1.0  
**Platform:** Web / Progressive Web App (PWA) dan Android APK  
**Teknologi:** HTML, CSS, JavaScript, Node.js 22+, Vite 8, Capacitor 8, MediaPipe Tasks Vision 1.2.2.

IT Move membantu pengguna mengingat jeda gerak saat belajar atau bekerja lama di depan komputer. Aplikasi menyediakan onboarding, dashboard, pengingat, panduan gerakan dengan stickman, kamera AI untuk pelacakan pose, penghitung repetisi, layar latihan penuh, hasil, riwayat, dan profil.

## Perubahan v3.1.0 — MVP 1 Smart Core

- Smart Reminder 2.0: pilihan interval 15, 30, 45, 60, 90, dan 120 menit; durasi snooze dapat diatur 5, 10, 15, atau 20 menit.
- Custom Daily Goal: target harian dapat dipilih dari 1 sampai 20 aktivitas; nilai lama 3/5/8 tetap terbaca.
- Exercise Search: pencarian katalog berdasarkan nama, durasi, dan instruksi gerakan.
- Dark Mode: tema Terang, Gelap, atau mengikuti pengaturan perangkat; pilihan disimpan lokal.
- Dashboard Analytics dasar: ringkasan sesi selesai, menit bergerak, dan hari aktif dalam tujuh hari terakhir.
- Penyimpanan tetap memakai key lokal `itmove_mvp_v1`; migrasi tidak menghapus riwayat maupun gerakan custom.
- Struktur runtime utama tetap dipertahankan untuk mengurangi risiko terhadap kamera, MediaPipe, dan Capacitor.

## Perubahan v3.0.1

- Memperbaiki paket resource Android yang sebelumnya tidak disertakan pada ZIP v3.0.0.
- Menambahkan launcher icon untuk lima density, adaptive icon XML, background color, dan status-notification icon.
- Memperbaiki `prepare-android.mjs` agar memvalidasi resource dan menampilkan pesan yang jelas bila ada file wajib hilang.

## Perubahan v3.0.0

- Menyatukan jalur build web dan Android dengan satu source code.
- Menambahkan Vite untuk membangun frontend menjadi folder `www/` yang dipakai PWA dan Capacitor.
- Menambahkan konfigurasi Capacitor 8 dengan application ID `com.itmove.app`.
- Menambahkan plugin Local Notifications untuk menjadwalkan pengingat native Android saat aplikasi berada di background.
- Menambahkan pemeriksaan dan permintaan izin notifikasi Android melalui tombol pada Profil.
- Menambahkan permission `CAMERA` dan permission notifikasi Android ke manifest saat proyek Android dibuat.
- Menambahkan ikon PWA 192×192 dan 512×512 serta ikon launcher Android per density.
- Menghapus script demo lama yang mengisi data `Tester` dan otomatis membuka Aktivitas/Squat.
- Memisahkan worker PWA dari runtime Android; Capacitor memakai native notification scheduling, bukan Service Worker web.
- Memperbarui cache PWA, server health endpoint, dan dokumentasi build.

## Persyaratan

### Pengembangan Web

- Node.js **22.12+** direkomendasikan.
- npm yang disertakan bersama Node.js.

### Android APK

- Node.js **22.12+**.
- Android Studio **2025.2.1 atau lebih baru** untuk Capacitor 8.
- Android SDK Platform **API 24 atau lebih baru** beserta Android SDK Build-Tools dan Platform-Tools.
- Perangkat/emulator Android untuk uji kamera, notifikasi, dan performa MediaPipe.
- Koneksi internet ketika pertama kali menginstal dependency dan mengunduh model MediaPipe.

Android Studio menyediakan JDK yang sesuai melalui instalasinya. Periksa persyaratan terbaru sebelum memperbarui major version Capacitor.

## 1. Menyiapkan source code

Ekstrak ZIP, buka terminal di folder proyek, lalu jalankan:

```bash
npm install
```

Perintah ini mengunduh dependency Vite, Capacitor, Android bridge, dan Local Notifications. `package-lock.json` akan dibuat oleh npm untuk mengunci versi dependency di komputer pengembang.

## 2. Menjalankan aplikasi Web secara lokal

Mode development dengan hot reload:

```bash
npm run dev
```

Buka `http://localhost:5173`.

Untuk menjalankan versi production lokal:

```bash
npm start
```

Perintah `npm start` akan membangun aplikasi ke `www/`, lalu menjalankan server Node.js di `http://localhost:3000`. Endpoint pemeriksaan tersedia di `http://localhost:3000/api/health`.

## 3. Membuat paket Web / PWA

Build frontend:

```bash
npm run build
```

Hasil produksi berada di folder `www/`. Upload **isi folder `www/`** ke hosting statis yang menyediakan HTTPS, misalnya Netlify, Cloudflare Pages, atau hosting kampus. Jangan upload folder source root secara langsung.

Setelah online:

1. Buka URL HTTPS dari HP/laptop.
2. Izinkan notifikasi dan kamera ketika diminta.
3. Pada Android Chrome, buka menu browser dan pilih **Install app** atau **Tambahkan ke layar utama**.
4. Pada perangkat yang mendukung, IT Move akan terbuka dalam tampilan standalone seperti aplikasi.

### Perilaku PWA

- Kamera memerlukan HTTPS atau `localhost`.
- Pengingat web memakai JavaScript timer dan Service Worker Notification API. Browser yang ditutup penuh atau sistem yang menangguhkan halaman dapat menunda/menghentikan timer; web build tidak menjanjikan pengingat tepat waktu saat browser benar-benar ditutup.
- Riwayat serta preferensi tersimpan lokal di browser/perangkat dan tidak otomatis tersinkronisasi ke APK atau perangkat lain.

## 4. Membuat proyek Android

Pastikan Android Studio dan Android SDK sudah terpasang. Jalankan:

```bash
npm run android:add
```

Script tersebut akan:

1. Membangun frontend ke `www/`.
2. Membuat folder proyek native `android/` melalui Capacitor.
3. Menambahkan permission `CAMERA`, `POST_NOTIFICATIONS`, dan deklarasi fitur kamera opsional.
4. Menyalin ikon launcher serta ikon status notifikasi IT Move.

Buka Android Studio:

```bash
npm run android:open
```

Tunggu Gradle Sync selesai. Hubungkan perangkat Android dengan USB debugging aktif atau pilih emulator, lalu tekan **Run** di Android Studio.

Jika proyek Android sudah pernah dibuat dan source berubah, jalankan:

```bash
npm run android:sync
```

Jangan menghapus folder `android/` setelah konfigurasi awal karena folder tersebut menyimpan proyek native Android dan perubahan signing.

## 5. Membuat APK debug

Dengan Android Studio, Android SDK, dan Gradle yang sudah siap:

```bash
npm run android:apk
```

Perintah menjalankan build web, sinkronisasi Capacitor, menyiapkan permission/ikon, lalu memanggil Gradle `assembleDebug`.

APK debug biasanya berada di:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

APK debug cocok untuk pengujian internal. Untuk membagikan APK release, buka Android Studio → **Build → Generate Signed Bundle / APK → APK**, lalu buat/pilih keystore. Simpan file keystore dan password di tempat aman; jangan commit ke Git atau masukkan ke ZIP publik. APK release belum ditandatangani oleh proyek ini karena keystore harus dimiliki oleh pemilik aplikasi.

## 6. Izin dan fitur Android

### Kamera dan MediaPipe

- `AndroidManifest.xml` menyatakan permission `android.permission.CAMERA`.
- Runtime permission kamera akan diminta oleh Android ketika layar kamera memanggil `getUserMedia()`.
- Capacitor Android WebView menangani permission WebView kamera melalui Bridge WebChrome Client setelah permission dideklarasikan.
- `audio: false` tetap digunakan, jadi aplikasi tidak meminta akses mikrofon.
- Kamera hanya aktif selama sesi; frame dan landmark diproses di perangkat dan tidak dikirim sebagai video ke server.

Jika izin kamera ditolak, buka **Settings Android → Apps → IT Move → Permissions → Camera**, izinkan akses, lalu buka ulang sesi kamera.

### Notifikasi lokal native

- Pengguna harus menekan **Profil → Aktifkan** untuk meminta izin notifikasi.
- Android 13+ meminta izin `POST_NOTIFICATIONS`.
- Setelah izin diberikan, aplikasi menjadwalkan satu pengingat berikutnya pada perangkat menggunakan Local Notifications. Ketika interval/gerakan/waktu tenang berubah, jadwal diperbarui.
- Saat aplikasi terlihat di layar, modal in-app ditampilkan dan alarm native yang jatuh pada waktu yang sama dibatalkan untuk menghindari notifikasi ganda; saat aplikasi tersembunyi/background, alarm OS dibiarkan aktif.
- Pengingat berikutnya dijadwalkan ulang setelah sesi latihan selesai atau pengguna memilih snooze.
- Android dapat menunda notifikasi biasa karena Doze, battery optimization, atau kebijakan exact alarm. Proyek ini tidak meminta `SCHEDULE_EXACT_ALARM`; jangan menganggap waktu notifikasi selalu presisi hingga detik.
- Jika pengguna mengubah/mencabut izin notifikasi di Settings Android, status aplikasi harus diperiksa kembali.

### Fullscreen dan orientasi

Mode layar penuh menggunakan Fullscreen API/fallback CSS yang sudah ada pada layar latihan. Uji pada WebView Android dalam portrait dan landscape. Fullscreen browser dan immersive native tidak sepenuhnya identik di semua versi Android.

## 7. Deploy web dan Android dari satu source

Alur pengembangan yang disarankan:

```text
Source code (index.html, app.js, CSS, assets)
                 │
              Vite build
                 │
               www/
             /      \
            /        \
       Web/PWA     Capacitor sync
                         │
                      Android
                         │
                    Android Studio
                         │
                       APK
```

Setiap mengubah `app.js`, HTML, atau CSS, jalankan `npm run build` untuk web, atau `npm run android:sync` sebelum menguji aplikasi Android.

## 8. Struktur proyek

```text
IT_MOVE_V3/
├── index.html
├── app.js
├── native-bridge.js
├── styles.css
├── stitch-theme.css
├── server.js
├── vite.config.js
├── capacitor.config.json
├── package.json
├── public/
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── icon.svg
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
├── resources/android/
│   ├── drawable/ic_stat_itmove.xml
│   └── mipmap-*/ic_launcher.png
├── scripts/
│   ├── prepare-android.mjs
│   └── build-apk.mjs
├── docs/
└── www/                 # dihasilkan oleh npm run build
```

## 9. Pemeriksaan source dan uji perangkat

Pemeriksaan sintaks:

```bash
npm run check
```

Checklist manual sebelum demo/release:

- [ ] Website production berhasil dibuka di HTTPS.
- [ ] PWA dapat dipasang dan ikon tampil benar.
- [ ] Onboarding dan empat tab navigasi berfungsi.
- [ ] Panduan stickman, AI Camera, MediaPipe, penghitung repetisi, dan manual fallback berfungsi.
- [ ] Kamera Android meminta izin runtime dan dapat menampilkan preview.
- [ ] Model MediaPipe berhasil dimuat dan frame rate dapat diterima pada HP target.
- [ ] Mode latihan layar penuh tetap menampilkan penghitung repetisi dan tombol sesi.
- [ ] Izin notifikasi Android dapat diminta melalui Profil.
- [ ] Jadwal notifikasi tetap ada setelah aplikasi masuk background/ditutup.
- [ ] Snooze, edit interval, waktu tenang, dan penyelesaian sesi memperbarui jadwal native.
- [ ] Riwayat tersimpan lokal setelah aplikasi ditutup/dibuka kembali.
- [ ] Uji battery optimization/Doze pada perangkat target.
- [ ] Build APK release ditandatangani dengan keystore pemilik proyek.

`npm run check` dan `npm run build` adalah static/build checks; keduanya tidak menggantikan uji kamera fisik, uji notifikasi background, pengukuran akurasi AI, atau uji pada berbagai model Android.

## 10. Privasi dan batasan MVP

- Tidak ada akun pengguna, backend database, atau sinkronisasi cloud.
- Preferensi dan riwayat tetap tersimpan di localStorage; media custom tersimpan di IndexedDB.
- Video kamera tidak direkam atau diunggah ke server aplikasi.
- MediaPipe dan file model diunduh dari CDN/Google Cloud Storage saat pertama kali dipakai, sehingga koneksi internet dibutuhkan saat pemuatan awal.
- Penghitung otomatis merupakan prototipe berbasis aturan gerakan, bukan pengenal universal untuk semua latihan.
- Gerakan custom menggunakan panduan dan hitungan manual; media contoh tidak melatih model AI.
- IT Move adalah aplikasi kebiasaan aktif, bukan alat diagnosis atau penilaian medis.

## Referensi resmi teknis

- Capacitor environment: https://capacitorjs.com/docs/getting-started/environment-setup
- Capacitor Android: https://capacitorjs.com/docs/android
- Capacitor Local Notifications: https://capacitorjs.com/docs/apis/local-notifications
- Vite: https://vite.dev/guide/


## MVP 4 — Android Experience (v3.4.0)

### Perbaikan dan fitur
- Reset hidrasi menghapus hanya catatan air minum tanggal hari ini setelah konfirmasi.
- Peragaan gerakan custom: isi nama dan target, pilih **Peragakan gerakan di depan kamera**, izinkan kamera, lalu mulai peragaan. Gerakkan tubuh secara perlahan dengan seluruh tubuh di dalam bingkai. Sistem menyimpan landmark pose (bukan video), membuat langkah panduan heuristik, dan membentuk ilustrasi stickman dari pose awal/tengah/akhir.
- Gerakan custom hasil peragaan masih menggunakan penghitung manual. Model belum mengklasifikasikan jenis gerakan secara semantik atau melatih model baru.
- Mode aksesibilitas tersedia pada Profil > Tampilan aplikasi.
- Ekspor jadwal melalui tombol **Ekspor jadwal ke kalender (.ics)** di Profil. Buka file `.ics` dengan aplikasi kalender pilihan.
- Android menyediakan widget layar utama IT MOVE. Setelah APK v3.4.0 terpasang, tekan lama area kosong di Home Screen Android > Widget > IT MOVE > tambahkan widget. Widget ini merupakan pintasan untuk membuka aplikasi.
- Notifikasi wellness native menjadwalkan pengingat berikutnya. Untuk pengulangan setelah notifikasi pertama saat aplikasi benar-benar tertutup, diperlukan pengembangan penjadwal periodik native berikutnya.

### Build Android
Di Windows/Kiro:
```bash
npm run check
npm run build
npm run android:sync
npm run android:apk
```

## v3.6.0 — Widget 2.0, Paket Gerakan, dan Kamera Belakang

- Widget Android kini menampilkan pengingat gerakan + countdown, progres latihan, progres hidrasi, habit streak, daily status, dan waktu sinkronisasi.
- Quick action widget: tambah 250 ml, mulai jeda mata 20 detik, dan mulai latihan napas. Penambahan air dari widget disinkronkan ke catatan lokal saat aplikasi dibuka/kembali aktif.
- Data widget diperbarui saat catatan hidrasi atau sesi gerakan berubah. Android tetap dapat menunda pembaruan berkala sesuai kebijakan sistem.
- Menu Profil di bottom navigation dihapus; halaman profil tetap dapat dibuka melalui avatar header.
- Pengguna dapat menyusun paket beberapa gerakan, mengatur target repetisi masing-masing, menyimpan paket, lalu menjalankannya berurutan.
- Setiap sesi kamera menyediakan tombol kamera depan/belakang. Ketersediaan kamera belakang mengikuti perangkat dan izin browser.

Perintah pemeriksaan: `npm run check`. Untuk APK Android, jalankan `npm run android:apk` pada lingkungan pengembangan dengan dependensi Vite/Rolldown dan Gradle Android yang sesuai.


## IT MOVE 3 — Pemulihan fitur + widget Desain 2

Paket ini menggunakan basis aplikasi IT MOVE 1 (rilis 3.6.0) untuk memulihkan:
- Menu Daily Wellness beserta pencatatan hidrasi, istirahat mata, napas/relaksasi, rutinitas tidur, dan laporan mingguan.
- Pembuat paket gerakan: pengguna dapat memilih beberapa gerakan, mengatur target, menyimpan, lalu menjalankan paket secara berurutan.
- Sesi kamera dengan pilihan kamera depan/belakang.
- Navigation pane tetap tidak menampilkan menu Profil; halaman Profil tetap tersedia melalui avatar/header.

Untuk Home Screen Widget, paket ini memakai layout, drawable, konfigurasi ukuran, dan visual widget dari IT MOVE 2. Native provider/plugin telah disatukan agar format data Wellness IT MOVE 1 dapat memperbarui widget Desain 2 dan tombol widget tetap mengirim aksi ke aplikasi.

Build:
```bash
npm install
npm run check
npm run build
npm run android:apk
```

Catatan: proses kompilasi Android/Gradle dan uji perangkat fisik tetap perlu dijalankan pada komputer yang memiliki Android SDK dan JDK yang sesuai. Widget perlu ditambahkan ulang dari menu Widgets setelah APK terbaru diinstal bila launcher tidak memperbaruinya otomatis.
