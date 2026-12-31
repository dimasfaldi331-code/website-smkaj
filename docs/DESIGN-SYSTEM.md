# Design System & UI/UX Blueprint — SMK Analis Kesehatan Jember

**Versi:** 1.1  
**Status:** Fondasi desain untuk tahap redesign website  
**Arah desain:** Minimalist School Identity — *White + Deep Blue*

Dokumen ini menjadi acuan visual dan pengalaman pengguna untuk homepage, halaman internal, komponen UI, serta pengembangan Pages CMS. Referensi visual boleh menginspirasi pola dan kualitas pengalaman, tetapi identitas, konten, foto, dan struktur informasi tetap milik SMK Analis Kesehatan Jember.

## 1. Tujuan pengalaman pengguna

Website harus membantu pengunjung melakukan tiga hal utama dengan cepat:

1. Calon peserta didik dan orang tua memahami identitas sekolah, program keahlian, fasilitas, dan kegiatan.
2. Calon peserta didik menemukan informasi SPMB, persyaratan, alur pendaftaran, dan kontak resmi.
3. Mitra, alumni, serta masyarakat menemukan informasi sekolah, berita, prestasi, dan kanal komunikasi.

Prioritas desain adalah **jelas, terpercaya, mudah dipindai, mudah digunakan di ponsel, dan mudah dikelola**. Efek visual tidak boleh mengalahkan keterbacaan atau kecepatan.

## 2. Identitas visual

**Konsep:** putih dominan dengan biru tua sebagai identitas kuat. Hindari warna merah. Aksen biru cerah dipakai hanya untuk hover dan interaksi.

| Peran | Nilai | Fungsi |
|---|---|---|
| Utama | `#0B2A5B` | Identitas, heading penting, tombol utama |
| Gelap | `#061A3D` | Footer, overlay, bidang kontras |
| Aksen/hover | `#1D4ED8` | Hover tautan dan elemen interaktif |
| Latar | `#FFFFFF` | Latar utama |
| Latar lembut | `#F4F7FC` | Section pembeda dan permukaan lembut |
| Teks | `#1F2937` | Teks utama |
| Teks sekunder | `#64748B` | Keterangan dan metadata |
| Border | `#E5EAF1` | Garis pemisah |

Aturan pemakaian:
- Putih menjadi latar dominan.
- Biru tua menjadi identitas utama pada logo, heading, navigasi, tombol CTA, footer, dan bagian penting.
- Biru aksen hanya untuk hover/focus/tautan aktif.
- Hindari merah, emas, warna neon, serta gradient berwarna-warni.
- Abu-abu dan biru-keabu-abuan sangat pucat hanya untuk hierarki permukaan.
- Foto yang digunakan harus berasal dari pihak sekolah atau diunggah oleh pengelola. Jangan menggunakan foto stok sekolah lain atau gambar generatif sebagai pengganti dokumentasi sekolah.

## 3. Tipografi

- **Judul:** Plus Jakarta Sans, bobot 700–800.
- **Isi dan antarmuka:** Inter, bobot utama 400–500.

| Elemen | Desktop | Mobile |
|---|---:|---:|
| H1 | 56 px | 34 px |
| H2 | 36 px | 26 px |
| H3 | 22 px | 20 px |
| Isi | 16 px | 16 px |
| Line-height isi | 1.6 | 1.6 |

Judul menggunakan line-height sekitar 1.1–1.25. Teks isi tetap terbaca dan tidak menggunakan tracking lebar. Semua ukuran heading harus responsif dan tidak membuat judul meluber pada lebar layar kecil.

## 4. Grid, ruang, dan komposisi

- Lebar konten maksimum: 1.240 px.
- Gutter halaman: 20–36 px, menyesuaikan lebar layar.
- Desktop: grid 12 kolom untuk komposisi utama.
- Tablet: gunakan 8 kolom atau dua kolom sederhana.
- Ponsel: satu kolom untuk konten utama; dua kolom hanya untuk kartu ringkas jika masih terbaca.
- Skala jarak dasar: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, dan 96 px.
- Jarak antar-section desktop umumnya 80–104 px; ponsel 56–76 px.
- Gunakan ruang kosong untuk membentuk hierarki, bukan menambah ornamen.

## 5. Bentuk dan komponen

### Header dan navigasi

- Navbar sticky, latar putih.
- Bayangan halus muncul setelah halaman digulir.
- Menu desktop menggunakan dropdown untuk kelompok Tentang Kami, Program, dan Informasi.
- Di ponsel, navigasi berubah menjadi hamburger; dropdown terbuka di dalam panel navigasi.
- CTA utama bertuliskan **SPMB** dan menggunakan biru tua.
- Item navigasi yang halamannya belum siap tidak boleh menjadi tautan mati; tandai sebagai belum aktif sampai halaman internal dibuat.

### Footer

- Latar biru gelap `#061A3D`.
- Kolom identitas, menu utama, kategori informasi, dan kontak.
- Cantumkan alamat, WhatsApp, email, Instagram, serta tautan pencarian Google Maps.
- Kontak yang belum diberikan harus tetap berupa placeholder seperti `[NOMOR WHATSAPP SEKOLAH]`, bukan nomor atau akun rekaan.

### Tombol

- Tombol utama: latar `#0B2A5B`, teks putih.
- Hover/focus menggunakan `#1D4ED8`.
- Tombol sekunder: latar putih dengan border abu-abu/biru.
- Tinggi area klik minimal 44 px.
- Label tombol berupa tindakan yang spesifik, misalnya “Daftar Sekarang”, “Lihat Jurusan”, atau “Informasi SPMB”.

### Kartu

- Latar putih, border lembut, radius 12–22 px.
- Shadow digunakan ringan dan konsisten; hindari shadow tebal di semua kartu.
- Kartu foto menggunakan rasio yang konsisten pada satu kelompok.
- Judul dan deskripsi harus memiliki hierarki yang jelas.
- Seluruh kartu tidak otomatis dibuat clickable; tautan harus terlihat dan memiliki tujuan yang jelas.

### Foto

- Gunakan hanya foto sekolah yang diunggah/diberikan oleh pihak sekolah.
- Foto gedung, peserta didik, guru, laboratorium, kegiatan, dan fasilitas harus sesuai konteks serta memiliki teks alternatif yang akurat.
- Jangan mengganti foto asli dengan foto stok sekolah lain atau gambar AI.
- Foto hero harus menjadi fokus visual; jangan menumpuk terlalu banyak floating card atau dekorasi di atasnya.

### Formulir dan kontrol

- Label selalu terlihat; placeholder bukan pengganti label.
- Berikan pesan sukses/error yang jelas.
- Jelaskan kolom wajib dan format isian.
- Hindari meminta data yang tidak dibutuhkan.
- Formulir SPMB harus menuju kanal resmi yang memang digunakan sekolah.

## 6. Navigasi dan arsitektur informasi

Struktur yang direkomendasikan:

- **Beranda**
- **Profil Sekolah**
  - Tentang Sekolah
  - Visi, Misi, dan Tujuan
  - Guru dan Tenaga Kependidikan (ditampilkan setelah data siap)
- **Program Keahlian**
  - Teknologi Laboratorium Medik (TLM)
  - Asisten Keperawatan (ASKEP)
  - Desain Komunikasi Visual (DKV)
- **Kehidupan Sekolah**
  - Fasilitas
  - Prestasi
  - Kegiatan dan Galeri
  - Ekstrakurikuler (jika informasi tersedia)
- **Informasi**
  - Berita dan Pengumuman
  - SPMB
- **Kontak**
- CTA menonjol: **Informasi SPMB**

Menu final harus tetap ringkas. Kelompok dropdown digunakan untuk menghindari terlalu banyak item sejajar di header.

## 7. Urutan homepage yang direkomendasikan

1. Hero: identitas sekolah, satu pesan utama, foto sekolah/peserta didik asli, CTA Program dan SPMB.
2. Ringkasan sekolah: pengantar dan fakta singkat yang sudah diverifikasi.
3. Keunggulan pembelajaran: praktik, karakter, kreativitas, dan kemitraan—hanya jika didukung program nyata.
4. Program keahlian: tiga kartu dengan foto dan tautan halaman detail.
5. Fasilitas: foto laboratorium, ruang kelas, dan fasilitas lain yang tersedia.
6. Kegiatan dan prestasi: konten faktual, dapat ditelusuri, dan diberi kategori.
7. Berita/pengumuman terbaru.
8. SPMB: periode, persyaratan, alur, dan CTA resmi.
9. Kontak dan peta/alamat bila data lokasi resmi sudah dipastikan.
10. Footer: identitas, alamat, kontak, media sosial, dan tautan penting.

Bagian yang belum memiliki data tidak perlu dipaksakan tampil. Jangan menampilkan statistik siswa, prestasi, akreditasi, mitra, atau tingkat keterserapan lulusan tanpa sumber sekolah yang dapat diverifikasi.

## 8. Responsivitas dan aksesibilitas

Breakpoint kerja:

- Desktop besar: ≥ 1200 px.
- Laptop/tablet lanskap: 981–1199 px.
- Tablet/ponsel besar: 761–980 px.
- Ponsel: ≤ 760 px.
- Ponsel kecil: ≤ 420 px.

Ketentuan:
- Tidak boleh ada horizontal scroll pada lebar ponsel umum.
- Menu, tombol, dan kontrol memiliki target sentuh yang nyaman.
- Fokus keyboard terlihat jelas.
- Semua gambar konten memiliki alt text; gambar dekoratif memakai alt kosong.
- Interaksi tidak bergantung hanya pada hover.
- Hormati `prefers-reduced-motion`.
- Warna bukan satu-satunya cara untuk menandakan status.

## 9. Interaksi dan motion

- Durasi transisi umum: 160–220 ms.
- Animasi digunakan untuk membantu memahami perubahan state atau memberi umpan balik.
- Hindari autoplay, parallax berat, animasi berulang, dan efek yang mengganggu pembacaan.
- Hover harus memiliki padanan focus/active untuk keyboard dan layar sentuh.
- Filter dan pencarian harus menampilkan state kosong serta tombol reset bila relevan.

## 10. Pedoman konten

- Bahasa utama: Bahasa Indonesia yang lugas, hangat, dan profesional.
- Hindari slogan berlebihan dan klaim promosi yang tidak dapat dibuktikan.
- Setiap halaman menjawab: informasi apa, untuk siapa, dan tindakan berikutnya apa.
- Tanggal, nama kegiatan, nama mitra, fasilitas, dan prestasi harus sesuai data sekolah.
- Ejaan nama program keahlian mengikuti nomenklatur resmi sekolah yang ditetapkan.

## 11. Prinsip teknis untuk implementasi

- Pertahankan GitHub Pages sebagai hosting statis dan Pages CMS sebagai editor konten selama kebutuhan masih sesuai.
- Konten berulang (program, berita, galeri, fasilitas, prestasi) disimpan sebagai data agar bisa dikelola CMS.
- Hindari duplikasi konten yang sama pada banyak file.
- Setiap halaman memiliki title, meta description, heading utama, dan tautan internal yang jelas.
- Optimalkan ukuran foto, lazy-load gambar di bawah fold, dan hindari pustaka berat bila CSS/JavaScript sederhana sudah cukup.
- CMS diperluas setelah arsitektur informasi final, agar skema kontennya tidak berulang kali berubah.

## 12. Batas tahap ini

Tahap 1 mencakup sistem warna dan tipografi, navbar sticky dengan dropdown desktop/hamburger mobile, serta footer berkolom. Tahap 2 membangun homepage sesuai urutan konten. Tahap 3 membangun halaman internal dan mengaktifkan tautan yang saat ini ditandai belum tersedia. Token CSS sudah disediakan sebagai fondasi dan alias warna lama tetap dipertahankan untuk menjaga tampilan saat ini.
