# Menjalankan WahidChat di Wahid VPS WinHost

WinHost yang dimaksud adalah aplikasi desktop Wahid Hosting Domain di PC ini. Proyek berjalan sebagai aplikasi Node.js.

## Menambahkan proyek

1. Buka **Proyek → Tambah Proyek**.
2. Pilih folder `D:\\Koding Tugas\\WahidChat`.
3. Klik **Deteksi** dan pastikan jenisnya **Node.js**.
4. Gunakan perintah start `node server.js`. Port internal dikelola WinHost.
5. Isi alias `wahid-chat`, simpan, lalu jalankan proyek.
6. Buka alamat gateway yang ditampilkan WinHost dengan akhiran `/wahid-chat/`.

Node.js 24 tersedia pada lingkungan pengembangan ini. Proyek tidak memerlukan pemasangan paket npm tambahan. Data akun dan percakapan tersimpan di `data/workspace.json`.

## Masuk lewat alias gateway

1. Buka alamat gateway WinHost dengan akhiran `/wahid-chat/`.
2. Pada halaman awal, masuk dengan akun contoh `wahid` / `wahid123`, atau pilih tab **Daftar** untuk membuat akun baru.
3. Untuk pengujian dua pengguna, buka `/wahid-chat/` di tab/browser kedua dan masuk dengan akun lain (misalnya `nadia` / `wahid123`).
4. Sesudah selesai, gunakan **Pengaturan → Keluar**; sesi dicabut oleh server.

Cookie sesi memakai `Path=/`, sehingga tetap terkirim untuk rute `/wahid-chat/` maupun rute tanpa alias.

## Jika halaman belum tampil

Lihat log proyek di WinHost. Saat server siap, log menampilkan `WahidChat running at http://127.0.0.1:<port>`. Pastikan folder yang dipilih adalah folder yang berisi `package.json` dan `server.js`, bukan folder `public`. Pesan `Silakan masuk terlebih dahulu` (HTTP 401) pada log berarti permintaan API datang tanpa cookie sesi — hal itu normal untuk pemeriksaan awal dan diperbaiki setelah pengguna masuk.

Sinkronisasi menggunakan permintaan pembaruan berkala agar dapat melewati gateway yang menampung respons streaming. Panggilan media dan PWA tetap bergantung pada kemampuan browser dan alamat akses.

## Batasan

WahidChat ditujukan untuk penggunaan lokal dan demonstrasi. Jangan gunakan untuk data pribadi atau layanan publik; kata sandi disimpan ter-hash tetapi tanpa lapisan enkripsi penyimpanan tambahan.
