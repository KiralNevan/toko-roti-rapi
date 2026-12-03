# Plan 09 — Inbox & Log Inquiry

**FR:** FR-09
**Prioritas:** P0
**Status:** In progress - inbox, status, catatan, audit, dan CSV selesai; uji beban 100+ pending
**Depends on:** 03 Rekap WhatsApp, 06 Halaman Instansi & RFQ

## 1. Tujuan

Memberi admin satu tempat untuk melihat, menindaklanjuti, dan mencatat status setiap permintaan yang masuk dari website — baik simulasi paket maupun RFQ instansi.

## 2. Lingkup

**Termasuk**

- Daftar inquiry dengan pencarian dan filter status/tipe/tanggal.
- Detail inquiry: data pemesan, paket, jumlah, tanggal acara, estimasi, catatan.
- Perubahan status dengan aturan transisi.
- Catatan internal admin.
- Ekspor CSV berdasarkan rentang tanggal.
- Notifikasi email untuk inquiry baru (dari plan 03/06).
- Indikator inquiry lama yang belum ditindaklanjuti.
- Tautan WhatsApp cepat ke pemesan.

**Tidak termasuk**

- Balasan WhatsApp otomatis.
- Penugasan ke beberapa admin (P2).
- Pipeline penjualan lanjutan.
- Lampiran file.

## 3. Kriteria Penerimaan

- Inquiry baru muncul di urutan teratas.
- Filter status dan tipe bekerja serta dapat dikombinasikan.
- Detail menampilkan seluruh data yang dikirim pengguna.
- Status hanya dapat berpindah sesuai aturan.
- Perubahan status dan catatan tercatat dengan waktu dan admin.
- Ekspor CSV mengikuti filter aktif dan tidak membocorkan data ke pengguna tanpa hak.
- Admin dapat membuka chat WhatsApp pemesan dengan satu klik.
- Halaman dapat digunakan di HP.

## 4. Aturan Bisnis

**Status**

```text
NEW → CONTACTED → QUOTED → CONFIRMED → DONE
  ↘        ↘         ↘          ↘
              CANCELLED
```

- `CANCELLED` dapat dari status mana pun kecuali `DONE`.
- `DONE` hanya dari `CONFIRMED`.
- Kembali ke status sebelumnya tidak diizinkan tanpa hak `OWNER` (atau catat alasan).
- Setiap transisi menyimpan `adminNotes` bila diisi.

**Kapasitas**

- Inquiry dengan status `NEW`, `CONTACTED`, `QUOTED`, `CONFIRMED`, `DONE` dihitung sebagai pemakaian kapasitas tanggal.
- `CANCELLED` membebaskan kapasitas.
- Admin melihat peringatan bila konfirmasi akan melewati kuota (seharusnya tidak terjadi karena dicek saat submit, tetapi bisa berubah karena perubahan kuota).

**Retensi**

- Data lebih dari 12 bulan dihapus/anonymize oleh cron (plan 11).

## 5. Data & API

**Query**

```ts
getInquiries({
  status?: InquiryStatus;
  type?: InquiryType;
  q?: string;              // nama, organisasi, kode
  from?: string;
  to?: string;
  page?: number;
}): Promise<{ items: InquiryListItem[]; total: number }>;
```

- Urutkan `createdAt desc`.
- Pencarian memakai `ILIKE` pada `code`, `customerName`, `organization`, `phone`.
- Pagination 25 per halaman.

**Action**

```ts
updateInquiryStatus({ id, status, note?, reason? })
updateInquiryNotes({ id, notes })
exportInquiries({ from, to, status? }) // route handler CSV
```

- Validasi transisi di server.
- `requireAdmin()`.
- Audit log untuk perubahan status.

**DTO**

```ts
type InquiryDetailDTO = {
  id: number;
  code: string;
  type: "CUSTOM_BOX" | "RFQ" | "HANTARAN";
  status: InquiryStatus;
  customerName: string;
  organization: string | null;
  phone: string;
  email: string | null;
  eventDate: string | null;
  eventTime: string | null;
  method: "PICKUP" | "DELIVERY" | null;
  address: string | null;
  quantity: number | null;
  estimatedTotal: number | null;
  details: unknown;
  adminNotes: string | null;
  consentAt: string;
  createdAt: string;
};
```

## 6. UI

**Daftar**

- Header: jumlah baru, tombol ekspor.
- Filter bar: status, tipe, rentang tanggal, pencarian.
- Baris: kode, nama/instansi, tipe, jumlah, tanggal acara, estimasi, status, waktu masuk.
- Badge status dengan warna + teks.
- Baris baru diberi penanda halus (bukan hanya warna).

**Detail**

- Panel/drawer di desktop, halaman penuh di mobile.
- Blok: Kontak, Pesanan, Catatan, Riwayat status.
- Tombol aksi: "Hubungi via WhatsApp", "Ubah Status", "Simpan Catatan".
- Tampilkan disclaimer bahwa estimasi bukan penawaran final.
- Konfirmasi sebelum membatalkan.

**Ekspor**

- CSV dengan kolom: kode, tipe, status, nama, instansi, telepon, email, tanggal acara, jumlah, estimasi, dibuat.
- Jangan sertakan catatan internal kecuali dipilih.
- Beri nama file dengan tanggal.

## 7. Pekerjaan

- [ ] Finalisasi state machine dan hak akses.
- [ ] Buat query daftar/detail + DTO.
- [ ] Buat halaman daftar dengan filter dan pagination.
- [ ] Buat halaman detail dan form status.
- [ ] Buat aksi WhatsApp cepat.
- [ ] Buat ekspor CSV.
- [ ] Buat audit log perubahan status.
- [ ] Tambahkan notifikasi/penanda inquiry lama.
- [ ] Uji dengan data 100+ inquiry.
- [ ] Audit akses dan retensi.

## 8. Pengujian

**Unit**

- Validasi transisi status (semua kombinasi).
- Format CSV dan escape koma/kutip.
- Perhitungan kapasitas setelah cancel.

**Integrasi**

- Inquiry baru muncul.
- Cancel membebaskan kapasitas.
- Konfirmasi melebihi kuota memberi peringatan.
- Admin tanpa hak tidak bisa mengubah status `OWNER`.
- Ekspor menghormati filter.

**E2E**

- Submit RFQ → muncul di inbox → ubah ke `CONTACTED` → catatan tersimpan.
- Filter status → hasil sesuai.
- Ekspor → file terunduh.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Admin lupa menindaklanjuti | Penanda umur inquiry + daftar "perlu tindakan" |
| Status tidak konsisten | State machine di server |
| Data pribadi tersebar | Akses role, ekspor dicatat |
| CSV injection | Escape sel yang diawali `=`, `+`, `-`, `@` |
| Inquiry duplikat | `clientToken` + pencarian kode |

**Pertanyaan:** berapa lama inquiry `NEW` boleh menggantung sebelum otomatis `CANCELLED`? Rekomendasi: 3×24 jam untuk paket acara, 7 hari untuk RFQ.

## 10. Definition of Done

- Admin dapat mengelola seluruh siklus inquiry.
- State machine diuji.
- Ekspor aman.
- Kapasitas konsisten dengan plan 02.
- Audit log dan akses terverifikasi.
