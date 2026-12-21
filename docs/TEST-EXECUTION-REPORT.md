# Test Execution Report — IT Move v2.3 (historical report)

Tanggal source update: 5 November 2026

## Pemeriksaan statis pada source

| Pemeriksaan | Status | Catatan |
|---|---|---|
| `node --check app.js` | PASS | Tidak ada syntax error pada JavaScript utama. |
| `node --check sw.js` | PASS | Tidak ada syntax error pada service worker. |
| ID HTML unik | PASS | Diperiksa dengan parser HTML setelah update. |
| Referensi ID literal dari `app.js` | PASS | Seluruh elemen yang direferensikan tersedia pada index.html. |
| 11 gerakan bawaan | PASS (static) | Semua id konfigurasi, opsi onboarding dan list tersedia. |
| Builder custom | PASS (static) | Form, target repetisi, langkah, upload contoh dan daftar custom terhubung. |
| Opsi suara dan upload audio | PASS (static) | Select, preview, upload, remove, IndexedDB helpers tersedia. |
| Popup in-app dan system notification | PASS (static) | Event handler, Notification permission, SW showNotification dan notificationclick tersedia. |
| Holistic Landmarker references | PASS (static) | CDN package/model path serta empat output landmarks terhubung ke loop kamera. |

## Pemeriksaan browser dan perangkat

| Pemeriksaan | Status | Catatan |
|---|---|---|
| Full browser end-to-end | NOT VERIFIED | Lingkungan validasi ini tidak mengizinkan navigasi browser otomatis ke localhost/file. |
| Kamera fisik + Holistic Landmarker | PENDING DEVICE QA | Perlu kamera laptop/ponsel, izin, koneksi internet, dan browser target. |
| Ketepatan mesh wajah/jari dan orientasi kepala | PENDING DEVICE QA | Periksa pencahayaan, jarak, framing wajah, bahu dan dua telapak tangan. |
| Upload dan playback ringtone di perangkat | PENDING DEVICE QA | Uji audio file MP3/WAV/WebM, autoplay policy, volume, serta reset storage. |
| Popup dan system notification | PENDING DEVICE QA | Uji permission Allow/Block, app foreground/background, klik notifikasi. |
| Notifikasi saat browser ditutup sepenuhnya | OUT OF SCOPE | Tidak dijamin oleh static web app tanpa push service/native scheduler. |
| Counter pose/finger pada 100 sesi berlabel | NOT TESTED | Jangan klaim akurasi akademik ≥90%. |

## Batas interpretasi

Holistic Landmarker menyediakan titik badan, wajah, dan tangan; 553 adalah jumlah teoretis ketika 33 pose, 478 wajah, dan 42 titik kedua tangan terdeteksi bersama. Model tidak menjamin setiap bagian terlihat pada setiap frame. Pengukuran orientasi leher bersifat estimasi geometris dan bukan pengukuran klinis. Counter gerakan dan heuristic jari bersifat prototipe.

## Rencana validasi lapangan

1. Uji kamera pada Chrome/Edge desktop dan Android dengan izin diberikan/ditolak.
2. Tampilkan pose seluruh tubuh, wajah, dan kedua tangan bergantian, lalu catat titik yang hilang.
3. Jalankan 20 repetisi setiap gerakan otomatis, bandingkan hitungan AI dengan hitungan manual, dan catat false positive/negative.
4. Uji builder custom: tambah gerakan tanpa media, dengan gambar, dengan video, reload, gunakan, hapus.
5. Uji setiap ringtone built-in, upload audio, preview, reload, dan hapus.
6. Uji notification permission serta reminder saat halaman aktif dan tab berada di background.
7. Lengkapi template `TEST-PLAN.csv` hingga minimal 100 sesi berlabel sebelum membuat klaim KPI.
