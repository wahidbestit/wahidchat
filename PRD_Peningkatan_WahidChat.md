# PRD Peningkatan WahidChat

## 1. Ringkasan

WahidChat saat ini menyediakan profil demo yang dapat dipilih langsung. Peningkatan ini ditujukan agar pengguna dapat membuat akun sendiri, masuk, keluar, menemukan pengguna lain, dan berinteraksi melalui WinHost di PC.

## 2. Tujuan

- Pengguna baru dapat mendaftar tanpa bantuan operator.
- Pengguna kembali ke akun yang sama setelah masuk lagi.
- Pengguna dapat keluar dan kembali ke halaman masuk.
- Percakapan, kontak, grup, lampiran, dan panggilan dapat digunakan oleh akun yang terdaftar.
- Tampilan nyaman digunakan melalui desktop dan ponsel.

## 3. Pengguna

**Pengguna baru** membuat akun dan melengkapi profil.

**Pengguna terdaftar** masuk, mengelola profil, mencari kontak, dan berkomunikasi.

**Operator** menjalankan proyek di WinHost serta memantau status layanan.

## 4. Alur utama

### Pendaftaran

1. Pengguna membuka halaman WahidChat dan memilih Daftar.
2. Pengguna mengisi nama, username, password, dan konfirmasi password.
3. Form menampilkan pesan yang mudah dipahami jika isian belum lengkap, username sudah digunakan, atau konfirmasi berbeda.
4. Setelah berhasil, pengguna masuk ke halaman percakapan dengan profil baru.

### Masuk dan keluar

1. Pengguna membuka halaman Masuk dan mengisi username serta password.
2. Jika berhasil, daftar percakapan milik pengguna tampil.
3. Jika gagal, form menampilkan pemberitahuan dan memungkinkan pengguna mencoba lagi.
4. Pengguna memilih Pengaturan → Keluar dan kembali ke halaman Masuk.
5. Setelah masuk kembali, riwayat percakapan akun tersebut tersedia.

### Interaksi

1. Pengguna mencari username dan membuka profil ringkas.
2. Pengguna menambahkan kontak atau memulai percakapan.
3. Kedua pengguna dapat mengirim pesan dan melihat pembaruan percakapan.
4. Pengguna dapat membuat grup, mengundang anggota, serta menerima atau menolak undangan.

## 5. Kebutuhan fungsional

| ID | Prioritas | Fitur | Hasil yang diharapkan |
| --- | --- | --- | --- |
| A01 | P0 | Daftar | Form nama, username, password, dan konfirmasi tersedia. |
| A02 | P0 | Masuk | Pengguna masuk ke akun yang terdaftar dan melihat percakapannya. |
| A03 | P0 | Keluar | Pengguna kembali ke halaman masuk melalui Pengaturan. |
| A04 | P0 | Profil | Pengguna dapat melihat dan mengubah nama, bio, serta foto. |
| C01 | P0 | Pencarian kontak | Pengguna dapat menemukan akun berdasarkan username. |
| C02 | P0 | Chat pribadi | Dua akun dapat bertukar pesan dan melihat riwayatnya. |
| C03 | P0 | Lampiran | Pengguna dapat mengirim dan mengunduh dokumen serta video. |
| G01 | P1 | Grup | Pengguna dapat membuat grup dan mengelola undangan. |
| C04 | P1 | Interaksi pesan | Balas, reaksi, pencarian, dan penerusan tersedia. |
| M01 | P1 | Panggilan | Pengguna dapat menerima atau menolak panggilan suara dan video ketika browser mendukungnya. |
| M02 | P1 | Status | Pengguna dapat membagikan status teks, foto, dan video selama 24 jam. |

## 6. Pengalaman pengguna

- Halaman awal menampilkan pilihan Masuk dan Daftar.
- Form memiliki label jelas, pesan kesalahan dekat isian, dan indikator proses.
- Setelah akun dibuat, pengguna baru melihat keadaan percakapan kosong dengan tombol Cari kontak.
- Tombol Keluar mudah ditemukan di Pengaturan.
- Pengiriman lampiran menampilkan kemajuan dan pilihan mencoba lagi jika gagal.
- Tata letak menyesuaikan ukuran layar dan dapat digunakan dengan keyboard.

## 7. Operasional WinHost

- Proyek dapat dijalankan dari folder WahidChat melalui aplikasi WinHost di PC.
- Halaman dapat dibuka melalui alias `/wahid-chat/`.
- Data akun dan percakapan tetap tersedia setelah proyek dimulai ulang.
- Dokumentasi menjelaskan cara menjalankan proyek, lokasi data, dan cara melihat log ketika layanan gagal dimulai.
- Pengujian penerimaan dilakukan melalui alamat gateway WinHost dan dua browser atau tab terpisah.

## 8. Kriteria penerimaan

1. Pengguna baru berhasil mendaftar dan melihat halaman percakapan.
2. Form menolak isian yang tidak lengkap dan username yang sudah digunakan dengan pesan yang jelas.
3. Pengguna terdaftar dapat masuk kembali dan melihat riwayatnya.
4. Tombol Keluar mengembalikan pengguna ke halaman Masuk.
5. Dua akun dapat saling menemukan, mengirim pesan, dan mengunduh lampiran.
6. Undangan grup dapat diterima atau ditolak.
7. Setelah WinHost memulai ulang proyek, akun dan percakapan tetap tersedia.
8. Alur utama berhasil melalui alias WinHost pada desktop dan layar ponsel.

## 9. Tahapan

**Tahap 1** — Halaman daftar, masuk, keluar, dan profil.

**Tahap 2** — Penemuan kontak, chat pribadi, serta lampiran.

**Tahap 3** — Grup, status, panggilan, dan penyempurnaan pengalaman pengguna.

**Tahap 4** — Pengujian penerimaan dan dokumentasi operasional WinHost.

## 10. Di luar cakupan awal

- Aplikasi Android dan iOS native.
- Pembayaran dan langganan.
- Sinkronisasi lintas beberapa instalasi server.
- Fitur administrasi tingkat lanjut.

## 11. Ukuran keberhasilan

- Seluruh kriteria penerimaan P0 lulus pada WinHost.
- Pengguna baru dapat menyelesaikan pendaftaran tanpa bantuan.
- Dua pengguna dapat menyelesaikan percakapan dan pertukaran lampiran.
- Tidak ada pesan atau profil yang hilang setelah layanan dimulai ulang.
