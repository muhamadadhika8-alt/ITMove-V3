# Requirements Document — IT Move MVP

## Introduction
IT Move membantu mahasiswa mengingat jeda gerak setelah duduk lama. MVP harus mendemonstrasikan alur konfigurasi, pengingat, instruksi latihan, simulasi verifikasi gerakan, hasil, dan riwayat. MVP saat ini adalah aplikasi web mobile-first/PWA tanpa backend; AI dan kamera merupakan simulasi visual serta kontrol demo, bukan computer vision sungguhan.

## Requirements

### Requirement 1 — Onboarding dan konfigurasi awal
**User Story:** Sebagai mahasiswa, saya ingin mengatur nama panggilan, interval pengingat, dan gerakan pilihan agar aplikasi mengikuti preferensi saya.

#### Acceptance Criteria
- WHEN pengguna membuka aplikasi tanpa konfigurasi tersimpan, THE SYSTEM SHALL menampilkan layar onboarding.
- WHEN pengguna memilih interval, THE SYSTEM SHALL menyediakan pilihan 30, 45, 60, dan 90 menit.
- WHEN pengguna belum mengubah interval, THE SYSTEM SHALL menggunakan nilai default 60 menit.
- WHEN pengguna mengisi nama dan memilih gerakan lalu menekan Mulai Sekarang, THE SYSTEM SHALL menyimpan preferensi lokal dan membuka dashboard.
- WHEN konfigurasi disimpan, THE SYSTEM SHALL mempertahankan nama, interval, dan gerakan setelah halaman dimuat ulang pada browser yang sama.

### Requirement 2 — Dashboard dan countdown
**User Story:** Sebagai mahasiswa, saya ingin melihat waktu menuju jeda berikutnya dan progres hari ini agar saya memahami kebiasaan gerak saya.

#### Acceptance Criteria
- WHEN dashboard dibuka, THE SYSTEM SHALL menampilkan nama pengguna, countdown, interval aktif, progres aktivitas harian, target harian, dan rekomendasi gerakan.
- WHEN waktu berjalan, THE SYSTEM SHALL memperbarui countdown secara berkala.
- WHEN pengguna mengatur ulang countdown, THE SYSTEM SHALL menjadwalkan ulang pengingat berdasarkan interval yang tersimpan.
- WHEN aktivitas berhasil tercatat, THE SYSTEM SHALL memperbarui progres harian.

### Requirement 3 — Pengingat dan snooze
**User Story:** Sebagai mahasiswa, saya ingin menerima pengingat yang ramah pada interval pilihan dan menundanya ketika sedang sibuk.

#### Acceptance Criteria
- WHEN countdown mencapai nol di luar jam tenang, THE SYSTEM SHALL menampilkan layar pengingat.
- WHEN pengguna memilih Mulai Sekarang, THE SYSTEM SHALL melanjutkan ke alur pemilihan/panduan gerakan.
- WHEN pengguna memilih Ingatkan 10 Menit Lagi, THE SYSTEM SHALL memindahkan jadwal pengingat tepat 10 menit dan kembali ke dashboard.
- WHEN waktu pengingat jatuh dalam jam tenang, THE SYSTEM SHALL menunda pengingat sampai jam tenang berakhir.
- THE SYSTEM SHALL menjelaskan bahwa pengingat browser MVP tidak dijamin berjalan saat halaman/browser ditutup.

### Requirement 4 — Katalog dan panduan gerakan
**User Story:** Sebagai mahasiswa, saya ingin memilih latihan sederhana dan membaca petunjuk sebelum melakukannya.

#### Acceptance Criteria
- THE SYSTEM SHALL menyediakan Squat dengan target 10 kali, Jumping Jack dengan target 15 kali, dan Stretching dengan target 30 detik.
- WHEN latihan dipilih, THE SYSTEM SHALL menampilkan nama, target, estimasi durasi, dan instruksi berurutan.
- THE SYSTEM SHALL menampilkan peringatan: lakukan sesuai kemampuan dan berhenti bila merasa tidak nyaman.
- WHEN pengguna mengaktifkan mode deteksi dari panduan, THE SYSTEM SHALL membuka layar sesi.

### Requirement 5 — Simulasi verifikasi gerakan
**User Story:** Sebagai mahasiswa/penguji, saya ingin mendemonstrasikan cara sistem menerima atau menolak repetisi tanpa mengklaim bahwa model AI sungguhan telah aktif.

#### Acceptance Criteria
- WHEN layar sesi ditampilkan, THE SYSTEM SHALL menampilkan label SIMULASI AI atau keterangan simulasi yang terlihat jelas.
- THE SYSTEM SHALL menampilkan overlay pose ilustratif, nama latihan, counter, progres, feedback, kontrol jeda, dan akhiri.
- WHEN event Gerakan valid dipicu, THE SYSTEM SHALL menambah counter tepat satu sampai target.
- WHEN event Gerakan tidak valid dipicu, THE SYSTEM SHALL mempertahankan counter tanpa perubahan dan menampilkan feedback.
- WHEN sesi dijeda, THE SYSTEM SHALL menolak event hitungan valid sampai sesi dilanjutkan.
- WHEN target tercapai, THE SYSTEM SHALL menghentikan sesi dan menyimpan status Berhasil satu kali.
- THE SYSTEM SHALL NOT access camera APIs, request camera permission, or state that real pose estimation is running in this MVP.

### Requirement 6 — Timer Stretching
**User Story:** Sebagai mahasiswa, saya ingin menjalankan regangan berbasis waktu agar aktivitas tidak harus dihitung dalam repetisi.

#### Acceptance Criteria
- WHEN Stretching dimulai, THE SYSTEM SHALL menampilkan timer 30 detik.
- WHEN timer berjalan, THE SYSTEM SHALL memperbarui sisa waktu dan progres.
- WHEN timer dijeda, THE SYSTEM SHALL menghentikan pengurangan waktu sampai dilanjutkan.
- WHEN timer mencapai nol, THE SYSTEM SHALL menyimpan sesi Stretching sebagai Berhasil.
- WHEN pengguna mengakhiri sesi sebelum timer selesai, THE SYSTEM SHALL menyimpan sesi sebagai Belum tercapai.

### Requirement 7 — Hasil aktivitas
**User Story:** Sebagai mahasiswa, saya ingin melihat ringkasan hasil setelah latihan.

#### Acceptance Criteria
- WHEN target tercapai, THE SYSTEM SHALL menampilkan status Berhasil, latihan, jumlah/target, durasi, dan pesan motivasi.
- WHEN pengguna mengakhiri sesi sebelum target, THE SYSTEM SHALL menampilkan status Belum Mencapai Target beserta progres aktual.
- WHEN sesi selesai, THE SYSTEM SHALL menyimpan satu catatan riwayat dengan waktu mulai, durasi, target, jumlah, latihan, dan status.
- THE SYSTEM SHALL prevent duplicate history entries when the completion event is triggered more than once.

### Requirement 8 — Riwayat dan statistik
**User Story:** Sebagai mahasiswa, saya ingin melihat riwayat aktivitas untuk memantau konsistensi.

#### Acceptance Criteria
- THE SYSTEM SHALL menyediakan filter Hari ini, Minggu ini, dan Bulan ini.
- WHEN filter berubah, THE SYSTEM SHALL memperbarui daftar riwayat dan statistik sesuai rentang yang dipilih.
- THE SYSTEM SHALL show total successful activities, total reps/time units, and active minutes for the selected period.
- WHEN there is no activity in the selected period, THE SYSTEM SHALL show a helpful empty state.

### Requirement 9 — Profil, notifikasi, dan privasi
**User Story:** Sebagai mahasiswa, saya ingin mengubah pengaturan dan menghapus data aktivitas saya.

#### Acceptance Criteria
- THE SYSTEM SHALL allow changes to display name, reminder interval, preferred exercise, daily goal, and quiet hours.
- WHEN browser notification permission is requested, THE SYSTEM SHALL do so only following a user action and display the permission state.
- WHEN pengguna memilih hapus riwayat, THE SYSTEM SHALL remove activity records after confirmation.
- WHEN pengguna memilih reset aplikasi, THE SYSTEM SHALL remove all app-local settings and history after confirmation.
- THE SYSTEM SHALL explain that this MVP does not access or record the camera and that summaries are stored locally.

### Requirement 10 — PWA dan responsivitas
**User Story:** Sebagai mahasiswa, saya ingin menggunakan IT Move dengan nyaman melalui browser ponsel.

#### Acceptance Criteria
- THE SYSTEM SHALL render a usable mobile-first layout at 390 × 844 CSS pixels and adapt to larger screens.
- THE SYSTEM SHALL expose a web app manifest and register a Service Worker only in a supported secure/local context.
- WHEN the app is served over localhost or HTTPS and the Service Worker installs successfully, THE SYSTEM SHALL cache the static app shell for offline revisit.
- THE SYSTEM SHALL remain usable without third-party network requests.

## Definition of Done
- All 10 requirements are manually checked using `docs/QA-CHECKLIST.md`.
- JavaScript syntax passes `node --check app.js`.
- Critical journey from onboarding through history is demonstrated end to end.
- No user-facing statement implies that camera or real AI is implemented.
- Any incomplete behavior is documented in README and demo notes.
