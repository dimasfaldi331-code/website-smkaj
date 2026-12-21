# Website SMK Analis Kesehatan Jember

Template website profil sekolah berbasis HTML, CSS, dan JavaScript murni. Dapat di-host gratis di GitHub Pages dan kontennya dapat dikelola melalui Pages CMS (paket Free).

## Struktur folder

- `index.html` — halaman utama.
- `assets/css/style.css` — gaya visual responsif.
- `assets/js/main.js` — logika tampilan dan pembacaan data.
- `assets/images/` — logo dan ilustrasi bawaan.
- `assets/uploads/` — tempat foto yang diunggah melalui Pages CMS.
- `data/site.json` — identitas sekolah, teks beranda, visi, SPMB, dan kontak.
- `data/programs.json` — daftar program keahlian.
- `data/news.json` — berita dan kegiatan.
- `data/gallery.json` — foto dan keterangan galeri sekolah; bagian galeri tampil otomatis saat sudah diisi.
- `.pages.yml` — konfigurasi dashboard Pages CMS.

## A. Hosting gratis di GitHub Pages

1. Buat akun di https://github.com/ jika belum punya.
2. Buat repository baru, misalnya `website-smkaj`. Pilih **Public** karena GitHub Free memerlukan repository publik untuk GitHub Pages.
3. Ekstrak ZIP ini di komputer. Pastikan `index.html` dan folder `.pages.yml` berada di tingkat teratas folder website, bukan di dalam folder bersarang lainnya.
4. Buka repository GitHub → **Add file** → **Upload files**.
5. Unggah seluruh isi folder `smkaj-website` (termasuk file tersembunyi `.pages.yml`). Jika `.pages.yml` tidak terlihat di pemilih file, aktifkan tampilan hidden files atau unggah file itu tersendiri.
6. Klik **Commit changes**.
7. Buka **Settings → Pages**.
8. Pada **Build and deployment**, pilih **Deploy from a branch**.
9. Pilih branch `main`, folder `/(root)`, lalu klik **Save**.
10. Tunggu proses deployment selesai. Alamat website akan berbentuk `https://NAMA-AKUN.github.io/website-smkaj/`.

Catatan: nama akun GitHub menentukan subdomain `NAMA-AKUN.github.io`. Untuk website organisasi, URL memakai nama organisasi. Jangan membuat repository `NAMA-AKUN.github.io` kecuali memang ingin menjadikannya website utama akun tersebut.

## B. Mengaktifkan dashboard admin gratis dengan Pages CMS

1. Pastikan repository website sudah berada di GitHub dan file `.pages.yml` ada di root repository.
2. Buka https://app.pagescms.org/ lalu masuk menggunakan GitHub.
3. Berikan izin GitHub App Pages CMS hanya ke repository website SMKAJ yang diperlukan.
4. Pilih repository `website-smkaj`.
5. Pages CMS akan membaca `.pages.yml` dan menampilkan menu **Identitas & Beranda**, **Program Keahlian**, **Berita & Kegiatan**, dan **Galeri Sekolah**.
6. Ubah konten atau unggah foto dari dashboard. Setiap penyimpanan akan membuat commit baru di GitHub.
7. Jika GitHub Pages diatur untuk branch `main`, perubahan pada branch itu akan tampil setelah halaman dipublikasikan ulang/terbarui oleh GitHub Pages.

Dashboard admin tidak berada di URL website publik. Pengelola masuk melalui Pages CMS dan otorisasi GitHub. Untuk mengundang pengelola lain, gunakan fitur kolaborator Pages CMS/GitHub sesuai hak akses yang dibutuhkan. Jangan bagikan akun atau token pribadi.

## C. Yang perlu dilengkapi sebelum dipublikasikan

- Logo resmi sekolah (ganti `assets/images/logo-mark.svg` bila tersedia file logo resmi).
- Foto asli gedung, fasilitas, kegiatan, siswa, dan guru yang telah mendapat izin publikasi.
- Alamat sekolah lengkap yang telah diperiksa.
- Nomor WhatsApp, email, Instagram resmi.
- Tautan formulir/informasi SPMB 2027/2028.
- Periksa kembali nama resmi program keahlian, uraian program, visi, dan seluruh informasi kelembagaan.

## D. Cara memperbarui konten

- Identitas, teks beranda, visi, SPMB, dan kontak: menu **Identitas & Beranda**.
- Nama program, deskripsi, foto, tautan program: menu **Program Keahlian**.
- Buat berita: menu **Berita & Kegiatan**, isi judul/tanggal/kategori/ringkasan, unggah foto, dan pastikan **Tampilkan berita di website** aktif.
- Foto yang diunggah melalui Pages CMS masuk ke `assets/uploads/`.
- Untuk menghapus berita, gunakan dashboard dan pahami bahwa penghapusan akan menjadi commit pada repository.

## E. Batasan teknis penting

- GitHub Pages hanya menyajikan website statis. Template ini tidak menyediakan login siswa/guru, database nilai, e-Rapor, atau penyimpanan data pribadi.
- Pages CMS adalah dashboard konten pihak ketiga yang menyimpan perubahan sebagai commit Git di repository. Paket Free hosted Pages CMS memiliki batas penggunaan sesuai kebijakan penyedia; periksa halaman harga untuk kondisi terbaru.
- Jangan unggah NIK, data kesehatan, nilai, alamat pribadi, nomor telepon pribadi, password, atau data sensitif peserta didik ke repository publik.
- GitHub Pages memiliki batasan penggunaan dan kuota; gunakan untuk website informasi sekolah, bukan aplikasi transaksi atau layanan yang memerlukan backend.
- Domain bawaan GitHub Pages gratis. Domain khusus seperti `.sch.id` memerlukan domain yang dimiliki/didaftarkan tersendiri.

## Tautan resmi

- GitHub: https://github.com/
- GitHub Pages: https://docs.github.com/en/pages
- Pages CMS: https://pagescms.org/
- Dashboard Pages CMS: https://app.pagescms.org/
- Harga Pages CMS: https://pagescms.org/pricing/
