# Plan 12 — Kalender Kapasitas & Mode Musiman

**FR:** FR-12
**Prioritas:** P0
**Status:** In progress - kalender, kuota, cut-off, dan banner selesai; uji konkurensi beban pending
**Depends on:** 08 CMS Admin

## 1. Tujuan

Membatasi pesanan sesuai kapasitas dapur per tanggal, menutup tanggal yang tidak tersedia, dan mengaktifkan mode musiman (mis. Parcel Lebaran) tanpa mengubah kode.

## 2. Lingkup

**Termasuk**

- Halaman `/admin/kalender` untuk mengatur kuota per tanggal.
- Kapasitas default dari settings.
- Tanggal tutup dan cut-off.
- Mode musiman: banner, kategori, dan batas pre-order.
- Pembacaan kapasitas oleh simulator.
- Peringatan kapasitas di dashboard admin.

**Tidak termasuk**

- Penjadwalan produksi per karyawan.
- Integrasi kalender eksternal.
- Kapasitas per jenis paket (satu kuota per tanggal untuk MVP).

## 3. Kriteria Penerimaan

- Admin dapat menetapkan `maxBoxes` untuk satu tanggal.
- Admin dapat menutup tanggal dan menambah catatan.
- Simulator menolak tanggal tutup atau penuh.
- Sisa kapasitas dihitung dari inquiry aktif, bukan angka manual.
- Kapasitas default berlaku bila tanggal belum diatur.
- Mode musiman dapat diaktifkan/dimatikan dan tampil di halaman publik.
- Perubahan langsung terlihat setelah revalidate.
- Tidak ada tanggal ganda.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Kuota | `maxBoxes` integer ≥ 0; 0 = tutup |
| Default | `settings.capacity.defaultMaxBoxes`; null = belum diatur (tampilkan peringatan admin) |
| Pemakaian | Sum `quantity` inquiry status `NEW`–`DONE` |
| Pembatalan | `CANCELLED` membebaskan kuota |
| Cut-off | Waktu absolut; setelah lewat, tanggal tidak bisa dipesan |
| Zona waktu | `Asia/Jakarta` |
| Mode musiman | Toggle + label + catatan + tanggal mulai/selesai opsional |
| Perubahan kuota | Boleh turun di bawah pemakaian; tampilkan peringatan, jangan hapus inquiry |

**Keputusan penting:** inquiry `NEW` dihitung sebagai pemakaian untuk mencegah overbooking. Jika admin ingin memberi kelonggaran, ia dapat membatalkan inquiry lama atau menaikkan kuota.

## 5. Data & API

**Model `ProductionCalendar`**

- `date` unik, `maxBoxes`, `isClosed`, `cutOffAt`, `notes`.

**Settings**

- `capacity.defaultMaxBoxes`.
- `seasonal.active`, `seasonal.label`, `seasonal.note`, `seasonal.startDate`, `seasonal.endDate`.

**Query**

```ts
getCapacity(date: string): Promise<{
  date: string;
  maxBoxes: number | null;
  usedBoxes: number;
  remaining: number | null;
  isClosed: boolean;
  cutOffAt: string | null;
  source: "calendar" | "default" | "unset";
}>;
```

**Action**

```ts
upsertCalendarDate({ date, maxBoxes, isClosed, cutOffAt, notes })
deleteCalendarDate({ date })
setSeasonalMode({ active, label, note, startDate?, endDate? })
```

- Validasi tanggal tidak di masa lalu (kecuali koreksi dengan izin owner).
- Audit log untuk setiap perubahan.

## 6. UI

**Kalender admin**

- Tampilan bulan dengan indikator: penuh, hampir penuh, tutup, belum diatur.
- Klik tanggal → panel edit: kuota, tutup, cut-off, catatan.
- Aksi cepat: "Terapkan ke semua Sabtu/Minggu" (P1).
- Ringkasan: total kuota bulan, terpakai, sisa.
- Peringatan bila kuota < pemakaian.

**Mode musiman**

- Kartu di pengaturan: toggle, label, catatan, rentang tanggal.
- Preview banner di halaman publik.
- Pengingat otomatis untuk mematikan setelah tanggal selesai (P1).

**Simulator**

- Tampilkan "Tersedia" / "Hampir penuh" / "Penuh" tanpa angka presisi yang membingungkan.
- Jika penuh, tampilkan dua tanggal terdekat yang tersedia.

## 7. Pekerjaan

- [ ] Finalisasi model dan settings.
- [ ] Buat query kapasitas + agregasi.
- [ ] Buat halaman kalender bulanan.
- [ ] Buat form edit tanggal.
- [ ] Buat mode musiman dan banner.
- [ ] Integrasikan ke simulator dan plan 02.
- [ ] Tambahkan peringatan dashboard.
- [ ] Tambahkan audit log.
- [ ] Uji konkurensi dan perubahan kuota.
- [ ] Dokumentasikan prosedur operasional.

## 8. Pengujian

**Unit**

- Kapasitas 100, terpakai 90, pesan 10/11.
- Tanggal tutup.
- Cut-off sebelum/sesudah.
- Default vs override.
- Pembatalan membebaskan kuota.

**Integrasi**

- Dua submit bersamaan tidak melewati kuota.
- Kuota diturunkan di bawah pemakaian → peringatan, data tetap.
- Mode musiman tampil/hilang.

**E2E**

- Admin atur kuota → simulator menolak saat penuh.
- Admin tutup tanggal → tanggal tidak bisa dipilih.
- Aktifkan mode → banner muncul.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Kuota dianggap angka pasti produksi | Konfirmasi admin + disclaimer |
| Inquiry menggantung menghabiskan kuota | Auto-cancel setelah 3×24 jam (plan 09) |
| Admin lupa mengatur kuota | Default + peringatan dashboard |
| Perubahan kuota saat ada pesanan | Jangan hapus data; tampilkan konflik |
| Zona waktu | Selalu WIB |

**Pertanyaan:** apakah kapasitas perlu dibedakan per jenis paket (snack vs nasi)? Untuk MVP, satu kuota per tanggal lebih sederhana.

## 10. Definition of Done

- Admin dapat mengelola kapasitas dan tanggal tutup.
- Simulator menghormati kapasitas.
- Mode musiman berfungsi.
- Konkurensi diuji.
- Prosedur operasional tertulis.
