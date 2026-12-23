# WahidChat

Aplikasi pesan berbasis web untuk demonstrasi lokal. Antarmuka mendukung desktop dan ponsel, dengan percakapan pribadi dan grup, lampiran, reaksi, pencarian, status, profil, riwayat panggilan, serta ringkasan administrasi.

Riwayat dimuat bertahap, pencarian mencakup pesan lama, dan pesan tertunda disimpan di browser untuk dikirim ulang ketika koneksi tersedia. Kontak dapat ditambah atau dihapus. Undangan grup dapat diterima atau ditolak melalui daftar percakapan. Indikator mengetik, notifikasi browser, suara pesan, dan pilihan bahasa tersedia pada versi lokal.

## Menjalankan

Gunakan Node.js 24 atau versi yang lebih baru.

    npm start

Jika npm belum tersedia, jalankan langsung dengan

    node server.js

Buka http://127.0.0.1:3000. Variabel PORT dapat digunakan untuk memilih port lain. Data disimpan di `data/workspace.json`. Untuk pengujian terpisah, arahkan `WAHIDCHAT_DATA_DIR` ke direktori lain.

## Akun, masuk, dan keluar

Setiap pengguna memiliki akun dengan kata sandi. Halaman awal menawarkan tab **Masuk** dan **Daftar**:

- **Daftar** membutuhkan nama, username, kata sandi, dan konfirmasi kata sandi (minimal 6 karakter). Username bersifat unik tanpa membedakan huruf besar/kecil.
- **Masuk** membutuhkan username dan kata sandi. Kata sandi disimpan ter-hash (`scrypt` dengan salt per akun), tidak pernah dikirim ulang ke browser.
- Sesi menggunakan cookie `wahid-session` yang HttpOnly dan bertahan 7 hari. Setelah layanan dimulai ulang, sesi dan seluruh percakapan tetap berlaku.
- **Keluar** dicabut dari menu Pengaturan dan langsung membatalkan sesi di server.

Akun contoh bawaan data awal: username `wahid` dengan kata sandi `wahid123` (akun administrator), serta `nadia`, `fajar`, dan `rizky` dengan kata sandi `wahid123`. Akun yang didaftarkan sendiri bebas memilih kata sandi.

## Mencoba percakapan antar-tab

Buka aplikasi di dua tab. Pada halaman pembuka (landing page), klik **Masuk** lalu masuk dengan akun contoh `wahid` / `wahid123` di tab pertama; di tab kedua, klik **Daftar gratis** atau masuk dengan akun lain (misalnya `nadia` / `wahid123`). Tambahkan kontak berdasarkan username melalui halaman Kontak, lalu mulai percakapan. Pesan disinkronkan melalui permintaan pembaruan berkala yang dapat melewati gateway WinHost.

Panggilan menggunakan WebRTC dan memerlukan izin mikrofon atau kamera dari browser. Panggilan mendukung pratinjau kamera, kontrol media, durasi, riwayat, dan panggil ulang. Status teks, foto, dan video dapat dilihat berurutan selama 24 jam.

## Pengujian

    node --test

Pengujian fungsional memakai direktori data sementara dan port lokal terpisah.
Pengujian mencakup pendaftaran, masuk, keluar, perlindungan sesi, dua akun yang saling menemukan dan berkirim pesan serta lampiran, undangan grup, pertahanan data setelah layanan dimulai ulang, alias WinHost, pesan, grup, profil, status, kontak, pencarian riwayat, pengiriman ulang tanpa duplikasi, dan pencatatan riwayat panggilan.

## Cakupan dan batasan

Implementasi ini menggunakan Node.js, penyimpanan JSON lokal, dan antarmuka JavaScript tanpa dependensi tambahan. Laravel, React/Inertia, MySQL, Reverb, dan Filament dalam PRD merupakan rekomendasi teknologi yang belum diintegrasikan.

Pendaftaran, masuk, keluar, sesi persisten, dan pembagian izin administrator (akun `wahid`) sudah tersedia. OTP, pemulihan akun, serta pengelolaan sesi dari panel admin belum tersedia. Aplikasi ini ditujukan untuk penggunaan lokal. Panggilan belum dikonfigurasi dengan STUN/TURN dan dapat gagal pada jaringan tertentu. Sinkronisasi perangkat terautentikasi, penyimpanan produksi, pencadangan dan pemulihan operasional, serta pengujian dan penerapan produksi masih memerlukan pekerjaan lanjutan. E2EE berada di luar versi ini.
