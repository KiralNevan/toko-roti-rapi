# Plan 10 — Pengaturan Situs

**FR:** FR-10
**Prioritas:** P1
**Status:** In progress — 6/7 selesai, 1 sebagian; lihat `TODO.md` §6.3
**Depends on:** 00 Foundation

## 1. Tujuan

Memungkinkan pemilik/admin mengubah nomor WhatsApp, tautan eksternal, jam buka, dan status musiman tanpa mengubah kode atau menunggu developer.

## 2. Lingkup

**Termasuk**

- Halaman `/admin/pengaturan` dengan bagian:
  - Kontak & WhatsApp.
  - Jam operasional.
  - Tautan eksternal (GrabFood, Bela Pengadaan, Instagram, TikTok, Maps).
  - Mode musiman.
  - Kapasitas default.
  - Legal & cakupan pengiriman.
  - Pembayaran.
- Validasi tipe dan format.
- Audit log perubahan.
- Revalidate tag setelah simpan.
- Tombol "Pratinjau" untuk melihat dampak.

**Tidak termasuk**

- Editor halaman bebas.
- Pengaturan per outlet (belum multi-outlet).
- A/B testing.

## 3. Kriteria Penerimaan

- Perubahan nomor WhatsApp langsung dipakai oleh semua tautan setelah disimpan.
- URL invalid ditolak dengan pesan jelas.
- Jam buka tervalidasi format `HH:mm` dan urutan buka/tutup.
- Mode musiman dapat diaktifkan/nonaktifkan dengan satu toggle.
- Perubahan tercatat di audit log.
- Pengaturan tidak dapat diubah oleh pengguna tanpa role.
- Tidak ada nilai rahasia (API key) yang dapat diedit dari UI.

## 4. Aturan Bisnis

| Setting | Validasi |
| :--- | :--- |
| `contact.whatsapp` | Digit, diawali `62`, 10–15 digit |
| `contact.phone` | Digit/`+`/spasi, 8–15 digit |
| `contact.email` | Email valid |
| `links.*` | `https://` atau path internal; tolak `javascript:` |
| `hours.*` | `HH:mm`; `open < close` kecuali overnight |
| `seasonalMode` | Boolean + label musim |
| `capacity.defaultMaxBoxes` | Integer ≥ 0 |
| `legal.*` | Teks terstruktur, bukan HTML bebas |
| `payments` | Array enum yang diizinkan |

**Mode musiman**

- `seasonalMode=true` menampilkan banner, mengaktifkan kategori musiman, dan dapat menampilkan cut-off pre-order.
- Jangan menghapus data saat mode dimatikan.

## 5. Data & API

- Model `SiteSetting` key-value dengan nilai JSON.
- Skema Zod per key; jangan menyimpan objek tanpa validasi.
- Helper `getSettings()` mengembalikan objek bertipe dengan default aman.
- Cache tag `settings`.
- Action `updateSettings({ section, values })`.
- Audit log mencatat key dan diff.

**Contoh tipe**

```ts
type SiteSettings = {
  contact: { whatsapp: string; phone: string; email: string };
  hours: OpeningHours;
  links: {
    grabFood: string;
    belaPengadaan: string;
    instagram: string;
    tiktok: string;
    maps: string;
  };
  seasonal: { active: boolean; label: string; note: string };
  capacity: { defaultMaxBoxes: number | null };
  legal: { entity: string; taxStatus: string; address: string };
  payments: ("CASH" | "DEBIT" | "QRIS")[];
};
```

## 6. UI

- Navigasi tab/kartu per bagian; jangan satu form raksasa.
- Setiap bagian punya tombol simpan sendiri.
- Tampilkan contoh hasil di sebelah input (mis. preview tautan WA).
- Input jam memakai select/stepper, bukan teks bebas.
- Toggle mode musiman dengan konfirmasi dan ringkasan dampak.
- Tampilkan "Terakhir diubah oleh … pada …".
- Jangan menampilkan JSON mentah.

## 7. Pekerjaan

- [ ] Definisikan seluruh key dan skema Zod.
- [ ] Buat helper `getSettings` + default.
- [ ] Buat halaman pengaturan per bagian.
- [ ] Buat action `updateSettings` + audit.
- [ ] Integrasikan revalidate ke halaman terkait.
- [ ] Tambahkan preview tautan/jam.
- [ ] Tambahkan validasi URL dan nomor.
- [ ] Uji perubahan end-to-end.
- [ ] Dokumentasikan di panduan admin.

## 8. Pengujian

- Unit: validasi URL, nomor, jam, mode musiman.
- Integrasi: simpan → halaman publik berubah; invalid → ditolak.
- Audit: diff tercatat.
- Akses: `ADMIN` tidak dapat mengubah setting `OWNER` (bila dipisah).
- Manual: staf mengubah nomor WA dalam <1 menit.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Salah ketik nomor | Preview + validasi |
| Tautan `javascript:` | Whitelist protokol |
| Mode musiman lupa dimatikan | Pengingat tanggal + banner admin |
| Setting tidak konsisten | Satu skema, satu helper |
| Data sensitif di settings | Jangan pernah menyimpan secret di sini |

**Pertanyaan:** apakah nomor WA retail dan instansi perlu dipisah sekarang? Rekomendasi: siapkan dua key, tetapi tampilkan satu nomor sampai volume menuntut pemisahan.

## 10. Definition of Done

- Semua setting MVP dapat diubah dari UI.
- Validasi dan audit berfungsi.
- Halaman publik ter-revalidate.
- Panduan admin diperbarui.
