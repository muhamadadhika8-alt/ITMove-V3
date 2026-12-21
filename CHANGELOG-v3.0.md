# IT Move v3.0.0 — Multi Platform

Tanggal: 8 November 2026

## Fitur
- Satu source code untuk membangun Web/PWA dan Android APK.
- Vite 8 build frontend menjadi folder `www/`.
- Capacitor 8 app config dengan ID `com.itmove.app`.
- Native Local Notifications untuk penjadwalan pengingat Android berikutnya.
- Sinkronisasi jadwal notifikasi dengan onboarding, interval, waktu tenang, snooze, dan penyelesaian sesi.
- Permission kamera dan notifikasi Android diterapkan oleh `scripts/prepare-android.mjs`.
- Ikon PWA 192/512 dan ikon status notifikasi Android.
- API server health menampilkan versi 3.0.0.

## Perbaikan
- Menghapus seeded state `Tester` dan script auto-navigation demo dari HTML produksi.
- Menghapus duplikasi closing `</main>`.
- Menghindari registrasi Service Worker web saat berjalan di Capacitor Android.
- Mengarahkan PWA dan APK ke direktori build yang sama.

## Batasan
- APK belum dibangun/ditandatangani dari environment ini. Jalankan `npm install`, `npm run android:add`, lalu `npm run android:apk` pada komputer dengan Android Studio dan Android SDK.
- Uji runtime kamera dan notifikasi background tetap harus dilakukan di perangkat Android fisik.
- Notifikasi biasa Android dapat ditunda oleh Doze/optimasi baterai; aplikasi tidak meminta izin exact alarm khusus.
