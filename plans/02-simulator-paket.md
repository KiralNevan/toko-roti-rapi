# Plan 02 — Simulator Paket Acara

**FR:** FR-02
**Prioritas:** P0
**Status:** In progress - simulator, kapasitas, dan inquiry selesai; keputusan bisnis dan uji perangkat pending
**Depends on:** 00 Foundation, 08 CMS Admin, 12 Kalender Kapasitas

## 1. Tujuan

Memungkinkan calon pemesan menyusun paket *snack box* atau *nasi box* berdasarkan tier, preferensi isian, jumlah, dan tanggal acara; melihat estimasi biaya; serta mengetahui sejak awal apakah tanggal tersebut memenuhi aturan operasional toko.

Simulator adalah alat kualifikasi, bukan janji ketersediaan.

## 2. Lingkup

**Termasuk**

- Halaman `/pesan-paket` dengan alur tiga langkah.
- Pemilihan jenis paket dan tier aktif dari CMS.
- Preferensi isian: manis, gurih, seimbang; dengan/tanpa air sesuai tier.
- Input jumlah dus, tanggal, jam, metode ambil/kirim, alamat.
- Estimasi total real-time dan rekap di desktop/mobile.
- Validasi MOQ, H-, cut-off, tanggal tutup, dan kapasitas.
- URL state untuk pilihan non-sensitif.
- Disclaimer isian final.

**Tidak termasuk**

- Penyimpanan draft inquiry sebelum submit.
- Pembayaran/DP.
- Pemilihan item per item.
- Perhitungan ongkir otomatis.

## 3. Kriteria Penerimaan

- Pengguna dapat menyelesaikan alur tanpa dead-end.
- Estimasi berubah konsisten saat tier/jumlah berubah; tidak ada pembulatan aneh.
- Tanggal sebelum H- ditolak dengan pesan yang menyebut H-.
- Tanggal tutup atau kapasitas penuh ditolak sebelum submit.
- Jumlah di bawah MOQ ditolak dengan pesan yang menyebut MOQ.
- Total di server sama dengan total di klien untuk input yang sama.
- Pengguna dapat mengubah pilihan tanpa kehilangan data.
- Form dapat digunakan dengan keyboard dan pembaca layar.
- Pilihan non-sensitif bertahan saat halaman di-refresh (query param).

## 4. Aturan Bisnis

| Aturan | Sumber | Perilaku |
| :--- | :--- | :--- |
| MOQ | `PackageTemplate.minOrder` | Tolak qty < MOQ; tampilkan "Minimal 20 dus" |
| H- | `leadTimeDays` | Tanggal minimum = hari ini + H- |
| Cut-off | `ProductionCalendar.cutOffAt` | Tolak jika sekarang melewati cut-off |
| Tanggal tutup | `isClosed` | Tolak, tawarkan tanggal lain |
| Kapasitas | `maxBoxes` − inquiry aktif | Tolak jika melebihi sisa |
| Maks per pesanan | `maxOrderQuantity` | Tolak jika melebihi |
| Harga | `basePrice` + add-on | Hitung integer; server menghitung ulang |
| Kemasan | `includesPackaging`/`packagingPrice` | Tampilkan "sudah termasuk dus" atau tambahan |
| Air | `includesDrink`/`drinkPrice` | Tampilkan sebagai bagian tier atau add-on |
| Isian | `compositionNote` | Tampilkan disclaimer "menyesuaikan ketersediaan" |

**Nilai final MOQ, H-, harga tier, dan kapasitas wajib dikonfirmasi pemilik.** Gunakan `TODO_CONFIRM` di seed dan jangan publikasikan sebelum disetujui. Referensi sementara dari daftar harga resmi 23/01/2026: snack box **Rp8.300–Rp19.400** (dengan/tanpa minum), nasi box **Rp25.000–Rp38.000** (Bela Pengadaan).

## 5. Data & API

**Data yang dikirim ke klien**

```ts
type PackageOption = {
  id: number;
  type: "SNACK_BOX" | "NASI_BOX";
  tier: string;
  name: string;
  basePrice: number;
  includesPackaging: boolean;
  packagingPrice: number | null;
  includesDrink: boolean;
  drinkPrice: number | null;
  minOrder: number;
  maxOrderQuantity: number | null;
  leadTimeDays: number;
  compositionNote: string | null;
};
```

**Fungsi murni**

```ts
// lib/pricing.ts
export function estimatePackage(input: EstimateInput): {
  unitPrice: number;
  subtotal: number;
  packagingTotal: number;
  drinkTotal: number;
  total: number;
};
```

**Ketersediaan**

```ts
// lib/queries/availability.ts
export async function getAvailability(date: string): Promise<{
  available: boolean;
  remaining: number | null;
  reason?: "CLOSED" | "FULL" | "CUT_OFF" | "LEAD_TIME";
}>;
```

- `getAvailability` dipakai untuk indikator awal, tetapi server action tetap memvalidasi ulang.
- Jangan mengirim daftar inquiry ke klien.

**Server action**

- `createInquiry` (lihat plan 03) menerima `packageId`, `quantity`, `eventDate`, `eventTime`, `method`, `address`, preferensi, dan `clientToken`.
- Server memuat paket aktif, memvalidasi ulang semua aturan, dan menghitung total.

## 6. UI

**Langkah**

1. **Paket** — pilih jenis (snack/nasi), tier card dengan harga, isi, dan badge.
2. **Detail Acara** — jumlah, tanggal, jam, metode, alamat (jika antar), preferensi.
3. **Konfirmasi** — nama, WhatsApp, catatan, consent, ringkasan, tombol kirim.

**Komponen**

| Komponen | Catatan |
| :--- | :--- |
| `SimulatorStepper` | Tiga langkah, dapat kembali |
| `TierCard` | Harga, isi ringkas, radio aksesibel |
| `PreferenceField` | Radio manis/gurih/seimbang |
| `QuantityField` | Stepper + input; `inputMode="numeric"` |
| `DateField` | Tampilkan tanggal minimum dan alasan blokir |
| `SummaryCard` | Sticky desktop; total + rincian |
| `MobileSummaryBar` | Sticky bottom; total + lanjut |
| `CapacityNotice` | Sisa kapasitas atau peringatan |

**Perilaku**

- Estimasi memakai `aria-live="polite"`.
- Jangan menampilkan sisa kapasitas yang presisi bila berisiko membingungkan; cukup "tersedia" / "hampir penuh".
- Jika tanggal tidak tersedia, tawarkan dua tanggal terdekat atau WhatsApp.
- Jangan memblokir langkah berikutnya hanya karena validasi yang belum relevan.

## 7. Pekerjaan

- [ ] Konfirmasi aturan bisnis dan nilai tier.
- [ ] Tambahkan field harga add-on ke skema/model bila belum ada.
- [ ] Implementasikan `estimatePackage` + unit test.
- [ ] Implementasikan `getAvailability`.
- [ ] Buat komponen stepper dan field.
- [ ] Implementasikan URL state + Suspense.
- [ ] Integrasikan `createInquiry`.
- [ ] Tambahkan ringkasan dan disclaimer.
- [ ] Tambahkan loading/error state.
- [ ] Audit aksesibilitas dan mobile.
- [ ] E2E happy path dan jalur gagal.

## 8. Pengujian

**Unit**

- MOQ: qty 19/20 untuk MOQ 20.
- H-: tanggal tepat di batas dan satu hari sebelumnya.
- Kapasitas: sisa 10, pesan 10/11.
- Cut-off: sebelum/sesudah.
- Harga: tier 10.000 × 100 = 1.000.000; add-on kemasan/air.
- Pembulatan: tidak ada nilai negatif atau desimal.

**Integrasi**

- Submit bersamaan untuk tanggal yang sama tidak melampaui kapasitas.
- Paket nonaktif tidak bisa dipesan meski ID valid.
- Total klien yang dimanipulasi diabaikan.

**E2E**

- Alur lengkap → inquiry tersimpan → URL WA.
- Tanggal penuh → pesan error, tidak ada inquiry.
- Kembali ke langkah sebelumnya → data tetap.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Kapasitas dianggap reservasi pasti | Disclaimer + konfirmasi admin |
| Inquiry baru menghabiskan kuota padahal belum bayar | Hitung hanya status aktif; admin dapat membatalkan |
| Harga add-on belum ada | Konfirmasi; sediakan flag include |
| Tanggal acara lewat tengah malam | Batasi jam 06.00–21.00 dan validasi |
| Pengguna bingung tier | Tampilkan contoh isi dan "paling sering dipesan" |

**Pertanyaan:** apakah inquiry `NEW` langsung mengurangi kuota, atau hanya `CONFIRMED`? Rekomendasi: hitung `NEW`–`DONE` untuk mencegah overbooking, dengan expiry otomatis setelah 3×24 jam bila tidak ditindaklanjuti.

## 10. Definition of Done

- Kriteria penerimaan terpenuhi.
- Unit/integrasi/E2E lulus.
- Aturan MOQ/H-/kapasitas diuji pada batas.
- Tidak ada nilai bisnis placeholder di production.
- Disclaimer tampil dan disetujui pemilik.
- Plan dan dokumen diperbarui bila aturan berubah.
