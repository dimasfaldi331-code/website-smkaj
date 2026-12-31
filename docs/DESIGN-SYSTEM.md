# Design System & UI/UX Blueprint — SMK Analis Kesehatan Jember

**Versi:** 1.0  
**Status:** Fondasi desain untuk tahap redesign website  
**Arah desain:** Modern Vocational School — *Clinical Precision, Creative Growth*

Dokumen ini menjadi acuan visual dan pengalaman pengguna untuk homepage, halaman internal, komponen UI, serta pengembangan Pages CMS. Referensi visual boleh menginspirasi pola dan kualitas pengalaman, tetapi identitas, konten, foto, dan struktur informasi tetap milik SMK Analis Kesehatan Jember.

## 1. Tujuan pengalaman pengguna

Website harus membantu pengunjung melakukan tiga hal utama dengan cepat:

1. Calon peserta didik dan orang tua memahami identitas sekolah, program keahlian, fasilitas, dan kegiatan.
2. Calon peserta didik menemukan informasi SPMB, persyaratan, alur pendaftaran, dan kontak resmi.
3. Mitra, alumni, serta masyarakat menemukan informasi sekolah, berita, prestasi, dan kanal komunikasi.

Prioritas desain adalah **jelas, terpercaya, mudah dipindai, mudah digunakan di ponsel, dan mudah dikelola**. Efek visual tidak boleh mengalahkan keterbacaan atau kecepatan.

## 2. Identitas visual

### Konsep

**Clean White + Deep Navy** menjadi identitas visual utama SMAKES. Arah ini mengambil prinsip minimalisme dari referensi yang disukai: latar putih yang dominan, satu warna identitas yang kuat, tipografi tegas, serta komposisi yang rapi. Warna merah pada referensi tidak diikuti; identitas SMAKES menggunakan biru tua/navy.

Karakter yang ingin ditampilkan adalah profesional, bersih, terpercaya, modern, dan tetap ramah bagi calon peserta didik. Bidang kesehatan dan DKV diperkenalkan melalui fotografi, konten, dan ilustrasi yang relevan—bukan dengan menambah banyak warna aksen.

### Prinsip proporsi warna

- Sekitar **75–80% putih** untuk latar utama, ruang kosong, dan permukaan halaman.
- Sekitar **15–20% navy** untuk identitas, heading, navigasi, tombol utama, tautan penting, dan bidang penekanan.
- Abu-abu netral dan biru-keabu-abuan sangat pucat untuk teks sekunder, border, serta latar pembeda section.
- Tidak menggunakan emas atau warna aksen cerah sebagai identitas utama. Warna foto asli sekolah tetap menjadi sumber variasi visual alami.

Proporsi ini adalah pedoman komposisi, bukan aturan matematis setiap halaman.

### Palet warna

| Token | Nilai | Fungsi |
|---|---|---|
| Navy 950 | `#0B1F3A` | Warna identitas utama, tombol, heading penting |
| Navy 900 | `#102B4F` | Variasi navy untuk bidang gelap dan hover |
| Navy 800 | `#183B5B` | Variasi navy sekunder |
| Navy 700 | `#244B6B` | Tautan dan aksen interaktif |
| Neutral 50 | `#F7F9FC` | Latar section yang sangat lembut |
| Neutral 100 | `#EDF2F7` | Latar kartu atau bidang pembeda |
| Text | `#14243A` | Teks utama |
| Muted | `#687789` | Teks sekunder |
| Border | `#E3E9F0` | Garis dan pemisah |
| White | `#FFFFFF` | Latar dominan dan permukaan utama |

### Aturan pemakaian

- Putih menjadi warna latar default; gunakan bidang navy secara terarah untuk header/footer, CTA, atau section khusus.
- Navy digunakan konsisten untuk logo/identitas, heading, tombol utama, navigasi aktif, dan tautan penting.
- Hindari gradient warna-warni, banyak warna tombol, aksen emas, atau kartu dengan warna berbeda-beda.
- Gunakan abu-abu netral untuk membedakan section tanpa membuat halaman terlihat belang.
- Foto asli sekolah menjadi elemen visual utama. Jangan menambahkan ornamen hanya untuk memenuhi ruang.
- Pastikan kontras teks dan tombol tetap nyaman dibaca.

## 3. Tipografi

Font yang sudah digunakan proyek dipertahankan agar perubahan tetap konsisten dan tidak menambah ketergantungan baru:

- **Manrope:** heading, judul hero, judul kartu, angka atau label yang perlu penekanan.
- **DM Sans:** paragraf, navigasi, formulir, tombol, metadata, dan teks antarmuka.

Skala tipografi desktop:

| Peran | Ukuran acuan | Berat | Penggunaan |
|---|---:|---:|---|
| Display/Hero | 42–70 px, responsif | 700–800 | Satu pesan utama halaman |
| H1 halaman | 36–56 px | 700–800 | Judul halaman internal |
| H2 section | 32–48 px | 700–800 | Judul bagian |
| H3 | 20–24 px | 650–700 | Judul kartu/subbagian |
| Body | 16 px | 400–500 | Paragraf utama |
| Small | 14 px | 400–500 | Metadata dan keterangan |
| Label | 12 px | 600–700 | Kategori dan label pendek |

Aturan:
- Paragraf utama menggunakan line-height sekitar 1.65–1.8.
- Heading menggunakan line-height sekitar 1.1–1.25.
- Hindari paragraf panjang dengan lebar penuh; batasi lebar bacaan sekitar 60–75 karakter.
- Jangan menggunakan huruf kapital dan letter-spacing lebar untuk paragraf biasa.
- Pada ponsel, pertahankan body text minimal sekitar 15–16 px.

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

- Header sticky dengan tinggi sekitar 76–84 px di desktop.
- Logo dan nama sekolah terlihat jelas.
- Navigasi desktop ringkas; kelompok halaman menggunakan dropdown bila diperlukan.
- CTA utama adalah **Informasi SPMB** atau **Daftar SPMB**, sesuai periode penerimaan.
- Pada ponsel, navigasi berubah menjadi menu yang mudah dijangkau dan tidak menutupi konten secara membingungkan.

### Tombol

- Tombol utama: latar navy/biru, teks putih, kontras jelas.
- Tombol sekunder: latar putih/transparan dengan border.
- Tinggi area klik minimal 44 px.
- Label tombol berupa tindakan yang spesifik, misalnya “Lihat Program TLM”, “Baca Informasi SPMB”, atau “Hubungi Sekolah”.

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

Tahap 1 menetapkan bahasa desain dan standar UX. Perubahan layout homepage, pembangunan halaman internal, fitur pencarian/filter, serta perluasan Pages CMS dilakukan pada tahap implementasi berikutnya. Token CSS sudah disediakan sebagai fondasi dan alias warna lama tetap dipertahankan untuk menjaga tampilan saat ini.
