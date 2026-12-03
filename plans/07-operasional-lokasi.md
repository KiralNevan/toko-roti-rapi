# Plan 07 — Informasi Operasional & Lokasi

**FR:** FR-07
**Prioritas:** P0
**Status:** In progress - 3/7 selesai, 3 sebagian; lihat TODO.md bagian 4.4
**Depends on:** 00 Foundation, 10 Pengaturan Situs

## 1. Tujuan

Menampilkan jam buka, status buka/tutup, lokasi, kontak, dan metode pembayaran secara akurat dan konsisten. Pelanggan tidak perlu bertanya "buka sampai jam berapa?" atau "bisa QRIS?".

## 2. Lingkup

**Termasuk**

- Jam buka per hari dari settings.
- Indikator "Buka sekarang" / "Tutup" berdasarkan `Asia/Jakarta`.
- Disclaimer jam dapat berubah.
- Alamat, telepon, WhatsApp, email.
- Peta statis yang membuka Google Maps saat diklik.
- Metode pembayaran yang diterima.
- Konsistensi NAP di seluruh halaman.

**Tidak termasuk**

- Jam buka per hari libur nasional (P2; dapat memakai `closedDates` di kalender).
- Peta interaktif di dalam halaman.
- Integrasi Google Business Profile API.

## 3. Kriteria Penerimaan

- Status buka/tutup berubah otomatis pada batas jam.
- Perhitungan tidak bergantung pada timezone server pengguna.
- Jam yang ditampilkan sama dengan settings, bukan hardcode.
- Jika jam belum dikonfirmasi, tampilkan disclaimer dan jangan tampilkan status yang menyesatkan.
- Peta tidak memperlambat LCP; gambar statis dimuat lazy.
- Alamat dan nomor telepon identik di header, footer, halaman tentang, dan schema.
- Metode pembayaran hanya yang benar-benar tersedia.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Timezone | Selalu `Asia/Jakarta` (UTC+7, tanpa DST) |
| Jam tutup | Jika `close < open`, dianggap melewati tengah malam (tidak dipakai saat ini) |
| Hari tutup | `closed=true` untuk hari tersebut |
| Batas | Buka pada `open`, tutup pada `close` (inklusif buka, eksklusif tutup) |
| Disclaimer | "Jam operasional dapat berubah. Konfirmasi via WhatsApp." |
| Peta | Gambar statis + tautan; bukan iframe di atas fold |
| Pembayaran | Tunai, Debit, QRIS/NFC — hanya jika dikonfirmasi |

**Data jam yang perlu dikonfirmasi:** bio Instagram menyebut 06.30–14.30; draft awal PRD menyebut 06.30–15.00 (Senin–Sabtu) dan 06.30–10.00 (Minggu). Jangan publikasikan sebelum ada keputusan.

## 5. Data & API

**Settings**

```ts
type OpeningHours = {
  monday: DayHours;
  tuesday: DayHours;
  // ...
  sunday: DayHours;
};

type DayHours = { open: string | null; close: string | null; closed: boolean };
```

- Key: `hours`.
- Dibaca di server, dikirim ke client sebagai data statis.
- Status dihitung di server untuk render awal; client memperbarui setiap menit.

**Fungsi murni**

```ts
// lib/dates.ts
export function getOpenStatus(hours: OpeningHours, now: Date): {
  isOpen: boolean;
  closesAt?: string;
  opensAt?: string;
  label: string;
};
```

- Gunakan `Intl.DateTimeFormat` dengan `timeZone: "Asia/Jakarta"` atau `date-fns-tz`.
- Jangan memakai `getHours()` lokal.

## 6. UI

| Komponen | Catatan |
| :--- | :--- |
| `OpenStatusBadge` | Titik + teks "Buka sekarang · tutup 14.30" |
| `HoursTable` | Tujuh hari; hari ini disorot |
| `LocationCard` | Alamat, peta statis, tombol "Buka di Maps" |
| `PaymentMethods` | Ikon + label, bukan hanya logo |
| `ContactLinks` | Telepon, WhatsApp, email |

- Letakkan status buka di header (desktop) dan di halaman tentang/lokasi.
- Jangan menaruh jam lengkap di footer jika membuat footer penuh; cukup "Buka hari ini 06.30–14.30".
- Peta statis berukuran rasio 16:9, `loading="lazy"`, tautan ke Google Maps.
- Gunakan `tel:` dan `mailto:` yang benar.

## 7. Pekerjaan

- [ ] Konfirmasi jam buka final dan hari libur.
- [ ] Tambahkan settings `hours`, `paymentMethods`, `address`, `contact`.
- [ ] Implementasikan `getOpenStatus` + unit test.
- [ ] Buat komponen status, tabel jam, peta, pembayaran.
- [ ] Integrasikan ke header/footer/tentang.
- [ ] Tambahkan metadata dan schema `LocalBusiness`.
- [ ] Uji perubahan settings → revalidate.
- [ ] Audit aksesibilitas (status tidak hanya warna).

## 8. Pengujian

**Unit**

- 06.29 → tutup; 06.30 → buka; 14.29 → buka; 14.30 → tutup.
- Hari tutup → selalu tutup.
- Minggu dengan jam berbeda.
- Pergantian tanggal di WIB saat server UTC masih hari sebelumnya.
- `null` jam → status "Jam belum tersedia", bukan error.

**Integrasi**

- Ubah settings → halaman publik berubah setelah revalidate.
- NAP konsisten di schema dan halaman.

**Manual**

- Uji di perangkat dengan timezone berbeda.
- Uji dengan JavaScript dimatikan (status dari server tetap masuk akal).

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Jam berubah tanpa update | CMS + disclaimer |
| Server timezone UTC | Selalu konversi eksplisit |
| Peta berat | Gambar statis |
| Klaim pembayaran salah | Konfirmasi; jangan tampilkan QRIS bila belum ada |
| NAP tidak konsisten | Satu settings, dipakai semua halaman |

**Pertanyaan:** apakah toko buka pada hari libur nasional? Apakah jam Minggu benar 06.30–10.00?

## 10. Definition of Done

- Jam final disetujui dan dimasukkan ke settings.
- Status buka diuji pada batas jam.
- Peta tidak memengaruhi LCP.
- NAP konsisten.
- Disclaimer tampil.
