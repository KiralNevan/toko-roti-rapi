# Plan 05 — Galeri Tampahan, Hantaran & Parsel

**FR:** FR-05
**Prioritas:** P0
**Status:** In progress - 5/7 selesai, 2 sebagian; lihat TODO.md bagian 4.3
**Depends on:** 00 Foundation, 08 CMS Admin

## 1. Tujuan

Menampilkan portofolio visual acara — tampahan, hantaran/seserahan, dan parsel musiman — dengan konteks isi, kisaran harga, dan jalur cepat ke WhatsApp. Menggantikan tautan Google Drive yang tersebar di Linktree.

## 2. Lingkup

**Termasuk**

- Halaman `/galeri-acara` dengan filter tiga kategori.
- Grid foto seragam, judul, caption, kisaran harga.
- Lightbox dengan navigasi keyboard.
- Tombol "Tanya Paket Ini via WhatsApp" yang menyertakan nama paket.
- Badge musiman (mis. Parcel Lebaran) yang dikendalikan CMS.
- Empty/loading state.

**Tidak termasuk**

- Video.
- Komentar atau likes.
- Halaman detail per paket.
- Pemilihan isi hantaran secara interaktif.

## 3. Kriteria Penerimaan

- Filter kategori menampilkan hasil yang benar dan dapat dibagikan lewat URL.
- Lightbox dapat dibuka dengan keyboard, ditutup dengan `Esc`, dan mengembalikan fokus.
- Setiap foto memiliki `alt` deskriptif.
- Harga tampil sebagai teks, bukan bagian dari gambar.
- Tombol WhatsApp menyertakan nama paket yang diklik.
- Item nonaktif tidak tampil.
- Gambar di-lazy-load dan tidak menyebabkan layout shift.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Kategori | `TAMPAHAN`, `HANTARAN`, `PARCEL` |
| Musiman | Tampil hanya jika `isActive` dan mode musiman sesuai |
| Harga | `priceMin`–`priceMax`; null → "Hubungi admin" |
| Urutan | `sortOrder` lalu `createdAt` desc |
| WhatsApp | Pesan: "Halo, saya tertarik dengan {judul} ({kategori}). Boleh info isi dan harganya?" |
| Foto | Wajib ada; tanpa foto item tidak tampil |

## 5. Data & API

- Model `Gallery` (lihat `backend.md`).
- Query `getGalleries({ category })` dengan cache tag `galleries`.
- Admin CRUD di plan 08.
- Tidak ada API publik baru.

```ts
type GalleryItemDTO = {
  id: number;
  title: string;
  category: "TAMPAHAN" | "HANTARAN" | "PARCEL";
  imageUrl: string;
  alt: string;
  caption: string | null;
  priceMin: number | null;
  priceMax: number | null;
  isSeasonal: boolean;
};
```

## 6. UI

| Komponen | Fungsi |
| :--- | :--- |
| `GalleryFilter` | Chip "Semua/Tampahan/Hantaran/Parcel" |
| `GalleryGrid` | Grid 1/2/3 kolom; rasio 4:3 |
| `GalleryCard` | Foto, badge, judul, harga, CTA |
| `GalleryLightbox` | Dialog, panah, tutup, caption |
| `GalleryEmpty` | CTA WhatsApp |

**Catatan**

- Gunakan grid seragam, bukan masonry, agar mudah dipindai.
- Jangan memuat seluruh gambar resolusi penuh di grid; gunakan thumbnail.
- Lightbox memuat versi lebih besar saat dibuka.
- Badge musiman memakai warna emas dengan teks `ink`.
- CTA WhatsApp di kartu dan di lightbox.

## 7. Pekerjaan

- [ ] Finalisasi kategori dan contoh konten.
- [ ] Buat query dan DTO.
- [ ] Buat grid, kartu, filter, lightbox.
- [ ] Implementasikan filter via query param.
- [ ] Integrasikan tautan WhatsApp dengan nama paket.
- [ ] Tambahkan metadata halaman.
- [ ] Tambahkan empty/loading state.
- [ ] Audit aksesibilitas lightbox.
- [ ] Uji dengan 30+ gambar.

## 8. Pengujian

- Unit: filter kategori, format harga, URL WhatsApp.
- Integrasi: item nonaktif tidak muncul.
- E2E: buka galeri → filter → buka lightbox → tekan Esc → fokus kembali.
- Manual: gambar lambat, 360 px, keyboard.
- Aksesibilitas: `aria-label` tombol, dialog `role="dialog"`, fokus terperangkap.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Foto contoh tidak mewakili isi | Caption jelas + disclaimer isi dapat menyesuaikan |
| File Drive lama masih beredar | Arahkan tautan lama ke halaman baru |
| Lightbox berat | Lazy-load + ukuran gambar terbatas |
| Harga hantaran bervariasi | Tampilkan "mulai dari" |

**Pertanyaan:** apakah klien mengizinkan foto acara pelanggan ditampilkan? Perlu persetujuan tertulis untuk foto yang menampilkan orang.

## 10. Definition of Done

- Kriteria penerimaan terpenuhi.
- Filter dan lightbox diuji keyboard.
- Semua gambar memiliki alt.
- WhatsApp CTA menyertakan nama paket.
- Tidak ada item tanpa foto/harga yang membingungkan.
