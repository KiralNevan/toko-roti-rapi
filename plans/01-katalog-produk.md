# Plan 01 — Katalog Produk

**FR:** FR-01
**Prioritas:** P0
**Status:** In progress — 5/9 selesai, 4 sebagian; lihat `TODO.md` §4.1
**Depends on:** 00 Foundation, 08 CMS Admin

## 1. Tujuan

Menyediakan satu halaman katalog yang menampilkan seluruh produk dalam delapan kategori toko, dapat difilter dan dicari, dengan harga berupa teks dan status ketersediaan yang jelas. Halaman ini menggantikan daftar harga berbasis gambar di Google Sites.

## 2. Lingkup

**Termasuk**

- Halaman `/katalog` dengan pencarian dan filter kategori.
- Kartu produk: foto, nama, deskripsi singkat, kisaran harga, status, CTA.
- Filter kombinasi kategori + kata kunci; dapat dibagikan lewat URL.
- Empty state, loading skeleton, dan error state.
- Data dari CMS; kategori musiman hanya tampil bila aktif.
- Tombol GrabFood untuk produk siap dan tombol WhatsApp untuk produk PO.

**Tidak termasuk**

- Halaman detail produk (P2; dapat ditambahkan nanti untuk SEO).
- Keranjang atau checkout.
- Filter harga/urutkan lanjutan (P2).
- Ulasan produk.

## 3. Kriteria Penerimaan

- Pengguna dapat memilih kategori dan melihat hanya produk kategori tersebut.
- Pencarian nama produk tidak peka huruf besar/kecil dan toleran salah ketik ringan.
- Filter dapat dikombinasikan dan tetap tersimpan di URL.
- Produk tidak aktif, kategori nonaktif, dan kategori musiman yang dimatikan tidak muncul.
- Harga tampil sebagai teks: "Mulai Rp5.000" atau "Rp25.000–Rp38.000".
- Produk tanpa foto tidak tampil di publik.
- Halaman tetap dapat digunakan pada 360 px dan dengan keyboard.
- Tidak ada query N+1; waktu muat data <200 ms di lokal.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Status produk | `READY` + `isAvailable` → "Tersedia"; `PO` → "Pre-Order"; `!isAvailable` → "Habis" |
| Harga | `priceMax` null → "Mulai Rp{priceMin}"; selain itu rentang |
| Satuan | Tampilkan `unit` (pcs, dus, box) di dekat harga |
| Kategori musiman | Tampil hanya jika `isSeasonal && isActive`; label "Musiman" |
| Urutan | `isFeatured` desc, `sortOrder` asc, `name` asc |
| Produk habis | Tetap tampil dengan badge Habis dan CTA WhatsApp, bukan GrabFood |
| Produk PO | CTA "Tanya via WhatsApp"; sertakan nama produk di pesan |
| GrabFood | Hanya untuk produk `READY` dan tersedia; tampilkan catatan harga dapat berbeda |

## 5. Data & API

**Query**

```ts
// lib/queries/products.ts
getCategories(): Promise<CategoryDTO[]>
getProducts({ categorySlug, q, limit }): Promise<ProductCardDTO[]>
```

- `getCategories` memfilter `isActive` dan menyembunyikan musiman yang mati.
- `getProducts` memakai `where` dinamis:
  - `category: { slug, isActive: true }`
  - `isAvailable` tidak difilter agar produk habis tetap tampil
  - `name ILIKE %q%` (pg_trgm untuk performa)
- Batasi `limit` 100; katalog saat ini ±100 SKU.
- Cache tag: `products`, `categories`.

**Tidak ada API publik baru.** Halaman adalah Server Component yang membaca `searchParams`.

## 6. UI

| Komponen | Fungsi |
| :--- | :--- |
| `CategoryChips` | Filter kategori, horizontal scroll di mobile, state aktif |
| `SearchInput` | Input pencarian dengan debounce 300 ms, tombol bersihkan |
| `ProductCard` | Foto 4:3, badge, nama, deskripsi 2 baris, harga, CTA |
| `ProductGrid` | Grid 2/3/4 kolom |
| `CatalogEmpty` | Saran hapus filter + WhatsApp |
| `CatalogSkeleton` | Skeleton kartu sesuai grid |

**Catatan UX**

- Search dan chip mengubah URL dengan `router.replace(..., { scroll: false })`.
- Jangan reload halaman penuh saat filter berubah.
- Tampilkan jumlah hasil: "24 produk".
- Di mobile, chip dapat digulir horizontal tanpa scrollbar terlihat.
- Gambar memakai `sizes="(max-width: 768px) 50vw, 25vw"`.

## 7. Pekerjaan

- [ ] Finalisasi kategori dan slug bersama pemilik.
- [ ] Buat query `getCategories` dan `getProducts` + tipe DTO.
- [ ] Buat komponen `CategoryChips`, `SearchInput`, `ProductCard`, `ProductGrid`.
- [ ] Implementasikan halaman `/katalog` dengan `searchParams`.
- [ ] Tambahkan metadata halaman dan canonical.
- [ ] Tambahkan empty/loading/error state.
- [ ] Tambahkan test unit untuk logika filter dan format harga.
- [ ] Tambahkan test E2E filter + pencarian.
- [ ] Audit aksesibilitas dan responsivitas.
- [ ] Ukur performa dengan data 100 produk.

## 8. Pengujian

- Unit: `formatPriceRange`, status produk, filter kategori musiman.
- Integrasi: query hanya mengembalikan produk aktif; pencarian case-insensitive.
- E2E:
  - Buka `/katalog` → pilih "Roti" → hanya produk roti tampil.
  - Cari "sobek" → hasil sesuai.
  - Kombinasi filter + search di URL dapat dibuka ulang.
  - Produk habis menampilkan CTA WhatsApp, bukan GrabFood.
- Manual: 360 px, keyboard Tab, pembaca layar dasar.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Nama kategori berbeda antar staf | Kunci slug di CMS; tampilkan nama sesuai menu toko |
| Harga sering berubah | CMS + revalidate tag; jangan hardcode |
| Pencarian salah ketik | pg_trgm + pesan "tidak ditemukan" dengan saran |
| Foto produk belum lengkap | Sediakan sesi foto; jangan publikasikan tanpa foto |

**Pertanyaan:** apakah produk habis sebaiknya disembunyikan atau tetap tampil? Rekomendasi: tetap tampil dengan badge, agar pelanggan tahu dan bisa bertanya.

## 10. Definition of Done

- Kriteria penerimaan terpenuhi.
- Lint, typecheck, unit, dan E2E lulus.
- Halaman diuji di 360/768/1280 px.
- Metadata dan canonical benar.
- Tidak ada hex arbitrer atau `any`.
- Plan diperbarui bila ada keputusan baru.
