# IT MOVE v3.2.0 — MVP 1 refinement + MVP 2

## Perbaikan target repetisi pribadi
- Pengguna dapat mengubah target repetisi 1–100 pada halaman panduan setiap gerakan.
- Target disimpan per ID gerakan pada penyimpanan lokal dan tidak mengubah target katalog bawaan.
- Hitung otomatis AI dan input manual menggunakan target pribadi yang sama.
- Target sesi tetap direkam pada riwayat aktivitas.

## Daily Wellness
- Hidrasi: target harian yang dapat diubah, pencatatan 150/250/500 ml, dan pengingat interval.
- Istirahat mata: pengingat interval dan pencatatan jeda dengan panduan 20-20-20.
- Napas & relaksasi: latihan terpandu dengan fase tarik/hembus napas dan pilihan durasi.
- Rutinitas tidur: penyimpanan target jam tidur/bangun dan pencatatan manual rutinitas.
- Ringkasan serta log wellness harian disimpan lokal menggunakan localStorage.

## Batasan
- Pengingat wellness berjalan saat aplikasi terbuka; notifikasi saat aplikasi berada di latar belakang bergantung pada izin dan dukungan perangkat.
- Pencatatan tidur bersifat manual, bukan pelacakan tidur otomatis.
- Data wellness disimpan pada perangkat dan tidak disinkronkan ke cloud.
