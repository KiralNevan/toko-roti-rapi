# Plan 14 — SEO Lokal & Structured Data

**FR:** FR-14
**Prioritas:** P1
**Status:** In progress - 5/9 selesai, 2 sebagian; lihat TODO.md bagian 4.6
**Depends on:** 01 Katalog, 05 Galeri, 06 Instansi, 15 FAQ

## 1. Tujuan

Membuat Toko Roti Rapi mudah ditemukan untuk pencarian lokal seperti "toko roti legendaris Semarang", "snack box Kauman", dan "jajan pasar tanpa pengawet Semarang", serta memastikan informasi bisnis konsisten di seluruh web.

## 2. Lingkup

**Termasuk**

- Metadata unik per halaman: title, description, canonical, Open Graph.
- Structured data `Bakery`/`LocalBusiness`, `FAQPage`, dan `BreadcrumbList`.
- Sitemap XML dan `robots.txt`.
- Konsistensi NAP (nama, alamat, telepon) di website dan Google Business Profile.
- Gambar OG default dan per halaman utama.
- Redirect/tautan dari kanal lama bila diperlukan.
- Verifikasi Google Search Console.

**Tidak termasuk**

- Blog/artikel SEO.
- Iklan berbayar.
- Multi-bahasa/hreflang.
- Schema `Product` dengan harga dinamis (bisa ditambahkan bila harga stabil).

## 3. Kriteria Penerimaan

- Setiap halaman publik memiliki title dan description yang unik dan relevan.
- Canonical menunjuk URL yang benar (tanpa query filter).
- `sitemap.xml` memuat halaman publik dan kategori aktif; tidak memuat `/admin`.
- `robots.txt` melarang `/admin` dan `/api`.
- Structured data valid menurut Rich Results Test.
- NAP identik di header, footer, halaman tentang, schema, dan Google Business Profile.
- Open Graph tampil benar saat dibagikan di WhatsApp/Facebook.
- Tidak ada halaman duplikat akibat parameter filter.
- Search Console menerima sitemap.

## 4. Aturan Bisnis

| Halaman | Title | Description |
| :--- | :--- | :--- |
| `/` | Toko Roti Rapi Semarang — Sejak 1958 | Roti klasik, jajan pasar, snack box, dan hantaran... |
| `/katalog` | Katalog Roti & Jajan Pasar — Toko Roti Rapi | Lihat kisaran harga roti, basahan, kletikan... |
| `/pesan-paket` | Pesan Snack Box & Nasi Box Semarang | Simulasikan paket acara sesuai budget... |
| `/galeri-acara` | Tampahan, Hantaran & Parsel — Toko Roti Rapi | Contoh tampahan dan hantaran untuk acara... |
| `/instansi` | Pengadaan Konsumsi Instansi — CV. Toko Rapi | Vendor berbadan hukum untuk rapat, seminar... |
| `/tentang` | Tentang Toko Roti Rapi — Legenda Kauman | Kisah tiga generasi sejak 1958... |
| `/faq` | FAQ Pesanan & Pengiriman — Toko Roti Rapi | Jawaban MOQ, H-, pengiriman... |

**Aturan**

- Jangan menargetkan kata kunci yang tidak relevan atau berlebihan.
- Jangan menampilkan rating agregat tanpa data yang disetujui.
- Harga yang di-markup harus berupa teks, bukan gambar.
- Gunakan satu URL kanonik untuk katalog tanpa filter.
- NAP mengikuti settings, bukan hardcode.

## 5. Data & API

- `lib/seo.ts`: `buildMetadata()`, `buildLocalBusinessJsonLd()`, `buildFaqJsonLd()`.
- `app/sitemap.ts`: daftar URL statis + kategori aktif.
- `app/robots.ts`: aturan crawl.
- `app/opengraph-image.tsx` atau gambar statis 1200×630.
- Schema `Bakery`:
  - `name`, `image`, `address`, `telephone`, `openingHoursSpecification`, `priceRange`, `url`, `sameAs`.
- Jangan memasukkan `aggregateRating` tanpa data valid.

## 6. UI

- Judul halaman jelas dan mengandung nama brand.
- Breadcrumb visual di halaman dalam (opsional) + schema.
- Footer memuat NAP dan tautan sosial.
- Halaman 404 membantu, bukan hanya "Not Found".
- Jangan menyembunyikan teks SEO dengan warna sama seperti latar.

## 7. Pekerjaan

- [ ] Finalisasi domain dan NAP.
- [ ] Buat helper metadata.
- [ ] Tambahkan metadata per halaman.
- [ ] Buat JSON-LD `Bakery` dan `FAQPage`.
- [ ] Buat sitemap dan robots.
- [ ] Buat OG image default.
- [ ] Verifikasi Search Console.
- [ ] Perbarui tautan di Google Business Profile, Instagram, TikTok, Linktree.
- [ ] Uji Rich Results.
- [ ] Audit duplikasi/canonical.

## 8. Pengujian

- Unit: `buildMetadata` menghasilkan canonical benar.
- Integrasi: sitemap hanya berisi halaman aktif.
- Manual: Rich Results Test untuk Home, FAQ, Instansi.
- Manual: share preview di WhatsApp.
- Search Console: sitemap diterima, tidak ada error coverage kritis.
- Audit: NAP konsisten di 5 lokasi.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Klaim rating tidak valid | Jangan tampilkan tanpa verifikasi |
| Halaman filter duplikat | Canonical ke `/katalog` |
| Data bisnis berubah | Settings + review berkala |
| Domain belum diputuskan | Tunda metadata final sampai domain fix |
| Google Business Profile tidak dikelola | Tunjuk PIC dan jadwalkan pembaruan |

**Pertanyaan:** siapa yang memiliki akses Google Business Profile? Apakah alamat email domain sudah tersedia?

## 10. Definition of Done

- Metadata, schema, sitemap, dan robots benar.
- Rich Results lulus.
- NAP konsisten.
- Search Console aktif.
- Tautan kanal lama diperbarui.
