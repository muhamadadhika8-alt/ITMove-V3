# Pemetaan UI IT Move ke Referensi Stitch

Tema baru disimpan pada `stitch-theme.css`. File tersebut dimuat setelah `styles.css`, sehingga sistem presentasi dapat diperbarui tanpa mengubah ID elemen dan event handler yang digunakan `app.js`.

## Pemetaan delapan layar

| Referensi Stitch | Layar aplikasi | Penyesuaian utama |
|---|---|---|
| 1. Onboarding / Pengaturan Awal | `#screen-onboarding` | Header versi on-device, hero hijau mint, form nama, pilihan interval, dan gerakan pilihan |
| 2. Dashboard Utama / Beranda | `#screen-home` | Greeting, chip tanggal, kartu countdown navy, progres target, rekomendasi gerakan, dan bottom navigation |
| 3. Pengingat Bergerak | `#screen-reminder` | Hero reminder, label waktu jeda, ringkasan gerakan, tombol mulai, dan snooze |
| 4. Panduan / Seleksi Gerakan | `#screen-activities` + `#screen-instructions` | Kartu katalog gerakan, status mode AI/manual, instruksi langkah, dan catatan keamanan |
| 5. AI Camera / Deteksi Gerakan | `#screen-camera` | Viewfinder gelap, status AI, indikator pose, penghitung repetisi, progres, dan kontrol sesi |
| 6. Aktivitas Selesai / Completion | `#screen-completion` | Indikator keberhasilan, ringkasan repetisi/durasi, pesan motivasi, dan navigasi lanjutan |
| 7. Riwayat / Statistik | `#screen-history` | Filter periode, kartu statistik, grafik aktivitas, dan daftar riwayat |
| 8. Profil / Pengaturan Privasi | `#screen-profile` | Kartu profil, preferensi pengingat, waktu tenang, nada, notifikasi, privasi, dan reset data |

## Design tokens

| Token | Nilai |
|---|---|
| Canvas | `#f8faf9` |
| Primary green | `#006a43` |
| Green container | `#008656` |
| Mint surface | `#ddf5e8` |
| Navy | `#15243a` |
| Primary text | `#191c1c` |
| Muted text | `#63796f` |
| Warning | `#f59e0b` |
| Heading | Plus Jakarta Sans |
| Body | Inter |
| Technical readout | JetBrains Mono |
| Card radius | 16px |

## Catatan implementasi

- Semua ID HTML yang dipakai `app.js` dipertahankan.
- Navigasi, form, timer, MediaPipe, audio, notification API, localStorage, dan IndexedDB tetap menggunakan mekanisme aplikasi yang sudah ada.
- Foto/visual pada Stitch adalah mockup desain; tampilan kamera aplikasi menggunakan live camera dan overlay landmark aktual saat izin kamera diberikan.
- Layout tetap mobile-first dan diberi batas lebar yang nyaman pada desktop. Perilaku kamera dan notifikasi tetap perlu diuji pada perangkat/browser target.
