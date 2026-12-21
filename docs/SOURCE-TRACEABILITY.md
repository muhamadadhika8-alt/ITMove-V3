# Source Traceability

Dokumen acuan: `IT MOVE_KELOMPOK 12.pdf` (file tugas Kelompok 12).

| Keputusan/fitur MVP | Bagian sumber |
|---|---|
| Masalah mahasiswa duduk terlalu lama | Halaman 2 |
| Interval pengingat dan pilihan gerakan | Halaman 2–3 |
| Data dan data cleaning | Halaman 3 |
| Dekomposisi, abstraksi, pola, aturan inti | Halaman 3–4 |
| IPO dan wireframe delapan layar | Halaman 4–8 |
| Design brief dan delapan screen | Halaman 9–13 |
| Flowchart dan cabang keputusan | Halaman 14–16 |
| Konsep produk dan Responsible AI | Halaman 17 |
| KPI akurasi ≥90% pada ≥100 sesi | Halaman 17 |

Catatan source v2.4: seluruh sesi kamera memakai MediaPipe Holistic Landmarker untuk pose badan, mesh wajah/orientasi kepala-leher, dan landmark kedua tangan; bila pose atau salah satu tangan hilang selama enam frame, Pose/Hand Landmarker mandiri menjadi jalur fallback. Counter otomatis yang tersedia tetap spesifik: Squat, Sit-to-Stand Squat, Jumping Jack, dan heuristic eksperimental Fist & Finger Spread. Pengguna dapat membuat aktivitas custom dengan contoh gambar/video yang hanya menjadi panduan visual, bukan data pelatihan. Nada pengingat dapat dipilih/diunggah; popup dalam aplikasi dan notifikasi sistem browser tersedia setelah izin diberikan. Batasan teknis dan validasi terperinci ada di README dan laporan pengujian. KPI akurasi 90% pada 100 sesi belum dibuktikan.
