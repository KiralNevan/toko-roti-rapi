# Plan 16 — Beranda & Tentang Kami

**FR:** — (mendukung FR-01, FR-05, FR-07, FR-14)
**Prioritas:** P0
**Status:** In progress - 1/8 selesai, 6 sebagian; lihat TODO.md bagian 4.7
**Depends on:** 01 Katalog, 05 Galeri, 07 Operasional, 10 Pengaturan, 14 SEO

## 1. Tujuan

Menyampaikan cerita "Sejak 1958" dalam satu halaman yang hangat dan meyakinkan, lalu mengarahkan pengunjung ke tiga jalur utama: pesan paket acara, beli eceran via GrabFood, atau layanan instansi. Halaman Tentang memperkuat kepercayaan melalui kisah, proses, dan lokasi.

## 2. Lingkup

**Beranda**

- Hero dengan foto utama, eyebrow "Sejak 1958", H1, paragraf singkat, dua CTA.
- Trust bar: Sejak 1958, Tanpa Pengawet, Halal, CV. Toko Rapi.
- Produk unggulan (4–6 kartu dari katalog).
- Teaser simulator 3 langkah.
- Strip galeri tampahan/hantaran.
- Band B2G dengan tautan `/instansi`.
- Testimoni terkurasi (2–3).
- Lokasi, jam buka, peta statis.
- Footer lengkap.

**Tentang**

- Kisah tiga generasi dengan timeline.
- Nilai dan proses produksi.
- Foto suasana toko/produk.
- Lokasi, jam, kontak.

**Tidak termasuk**

- Video profil.
- Blog/sejarah panjang.
- Testimoni yang dikelola dari CMS (MVP statis, disetujui pemilik).

## 3. Kriteria Penerimaan

- Pengunjung memahami siapa, di mana, dan sejak kapan dalam <10 detik.
- Ada satu CTA utama yang jelas di atas fold.
- Tidak ada klaim (halal, tanpa pengawet, rating) tanpa persetujuan.
- Testimoni menampilkan nama/konteks yang diizinkan.
- LCP <2,5 detik pada 4G; hero tidak memakai video/iframe.
- Semua tautan internal mengarah ke halaman yang ada.
- Halaman Tentang memuat NAP yang sama dengan settings.
- Tampilan baik di 360/768/1280 px.

## 4. Aturan Bisnis

| Elemen | Aturan |
| :--- | :--- |
| Hero | Satu pesan utama; jangan menumpuk tiga headline |
| CTA | "Pesan Paket Acara" (utama), "Pesan via GrabFood" (sekunder) |
| Trust bar | Hanya klaim yang dapat dibuktikan |
| Testimoni | Kutipan asli, disetujui; jangan mengarang |
| Foto | Asli toko; bukan stok |
| Band B2G | Nada formal; tautan ke `/instansi` |
| Lokasi | Peta statis + tautan Maps; jangan iframe di atas fold |
| Jam | Dari settings; sertakan disclaimer |

## 5. Data & API

- `getHomeData()`: produk unggulan, galeri terbaru, settings (jam, kontak, tautan).
- Testimoni: konstanta di `lib/content/testimonials.ts` untuk MVP; beri komentar `APPROVED_BY_OWNER`.
- Tidak ada API baru.
- Cache tag: `home`, `products`, `galleries`, `settings`.

## 6. UI

**Struktur Beranda**

1. Header transparan di atas hero, berubah solid saat scroll (opsional).
2. Hero dua kolom di desktop (teks + foto), satu kolom di mobile.
3. Trust bar dengan empat item berikon.
4. Produk unggulan dengan heading dan tautan "Lihat semua".
5. Simulator teaser: tiga langkah bernomor + CTA.
6. Galeri strip: empat foto, tautan ke galeri.
7. B2G band dengan latar `cocoa` dan teks krem.
8. Testimoni: dua kartu kutipan, tanpa bintang palsu.
9. Lokasi: peta statis, alamat, jam, tombol rute.
10. Footer.

**Tentang**

- Hero kecil + foto suasana.
- Timeline vertikal 1958 → generasi kedua → generasi ketiga → hari ini.
- Nilai: tanpa pengawet, bahan segar, resep keluarga.
- Proses: produksi pagi, sortir, kemas.
- Lokasi dan kontak.

**Catatan visual**

- Gunakan foto asli; jangan memakai ilustrasi yang bersaing dengan produk.
- Jangan memakai carousel otomatis untuk produk unggulan.
- Pastikan teks di atas foto memiliki kontras cukup (overlay).

## 7. Pekerjaan

- [ ] Kumpulkan dan pilih foto hero/produk/toko.
- [ ] Finalisasi copy hero dan cerita tiga generasi.
- [ ] Verifikasi klaim trust bar.
- [ ] Kumpulkan testimoni yang disetujui.
- [ ] Buat komponen hero, trust bar, teaser, band B2G, testimoni.
- [ ] Susun halaman Beranda dan Tentang.
- [ ] Integrasikan data unggulan/galeri/settings.
- [ ] Tambahkan metadata dan schema.
- [ ] Optimalkan gambar hero.
- [ ] Uji performa dan aksesibilitas.

## 8. Pengujian

- Unit: `getHomeData` hanya mengembalikan produk unggulan aktif.
- E2E: CTA beranda → simulator; CTA GrabFood → tautan benar; band B2G → `/instansi`.
- Manual: LCP, 360 px, keyboard.
- Konten: tidak ada klaim tanpa persetujuan.
- SEO: metadata dan schema valid.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Hero foto besar | Kompresi + `priority` hanya hero |
| Klaim halal belum diverifikasi | Tunda sampai sertifikat ada |
| Testimoni tidak autentik | Gunakan kutipan asli + izin |
| Cerita sejarah tidak akurat | Wawancara pemilik; catat sumber |
| Terlalu banyak CTA | Satu utama, satu sekunder |

**Pertanyaan:** apakah ada foto arsip sejak 1958? Apakah pemilik bersedia diwawancarai untuk timeline? Siapa yang menyetujui testimoni?

## 10. Definition of Done

- Beranda dan Tentang tampil lengkap dengan konten final.
- Klaim dan testimoni disetujui.
- LCP dan aksesibilitas lulus.
- Tautan internal berfungsi.
- Metadata dan schema benar.
