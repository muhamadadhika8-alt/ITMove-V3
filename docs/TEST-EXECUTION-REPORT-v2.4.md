# Laporan Pengujian IT Move v2.4

Tanggal: 6 November 2026

## Pengujian source dan alur terisolasi

| Pemeriksaan | Status | Detail |
|---|---|---|
| `node --check app.js` | PASS | Sintaks JavaScript utama valid. |
| `node --check sw.js` | PASS | Sintaks Service Worker valid. |
| ID HTML unik dan referensi literal | PASS | Parser menemukan ID unik; seluruh referensi ID langsung dari JS tersedia. |
| Audio preview terisolasi | PASS | Replay mengganti audio sebelumnya; stop menjeda audio, menghentikan oscillator, menutup context dan mencabut object URL; load async usang dibatalkan. |
| Holistic renderer terisolasi | PASS | Tes mock memeriksa pose 33 titik, wajah 478 titik, dua tangan 21 titik, serta fallback GPU ke CPU. |
| Pose/hand fallback | PASS (mock) | Jalur fallback terinisialisasi setelah enam frame tanpa komponen; hasil backup digabungkan dengan output utama. |

## Pengujian perangkat yang belum dapat dilakukan

| Pemeriksaan | Status | Catatan |
|---|---|---|
| Browser end-to-end pada kamera fisik | PENDING DEVICE QA | Lingkungan build tidak mengizinkan navigasi otomatis ke localhost/file; kamera laptop pengguna tidak tersedia. |
| Download CDN/WASM/model di lingkungan build | NOT VERIFIED | DNS keluar dari lingkungan build diblokir, sehingga tidak dapat menguji download asset MediaPipe. |
| Deteksi pose dan tangan pada framing nyata | PENDING DEVICE QA | Perlu uji Chrome/Edge, kamera fisik, jarak full/upper-body, cahaya, dan posisi kedua tangan. |
| Beban CPU/GPU setelah fallback aktif | PENDING DEVICE QA | Fallback menambah inferensi Pose dan Hand ketika komponen Holistic hilang selama enam frame. |
| Audio upload, playback dan stop di berbagai browser | PENDING DEVICE QA | Tes alur terisolasi lulus; decoding format/codec bergantung browser dan perangkat. |

## Catatan interpretasi

Holistic Landmarker menyediakan 33 titik pose, 478 titik wajah, serta 21 titik per tangan ketika semuanya terdeteksi. Angka ini adalah kapasitas keluaran, bukan jaminan setiap frame. Fallback memperluas jalur pemulihan tetapi tidak menjamin seluruh tubuh/tangan selalu terlihat. Pastikan kamera tidak hanya membingkai wajah; mundur dari kamera dan atur ulang sudut agar bahu, lengan, telapak, dan bagian tubuh yang diperlukan terlihat. Pada latihan squat, seluruh tubuh sampai kaki perlu berada di bingkai.

Belum ada dasar untuk mengklaim akurasi akademik 90% pada 100 sesi berlabel. Penghitungan repetisi otomatis tetap hanya untuk gerakan yang memiliki aturan counter; fallback landmark tidak otomatis membuat gerakan custom dipahami AI.
