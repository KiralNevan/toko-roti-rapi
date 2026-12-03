# Plan 15 — FAQ Publik

**FR:** FR-15
**Prioritas:** P1
**Status:** In progress - 4/7 selesai, 2 sebagian; lihat TODO.md bagian 4.5
**Depends on:** 00 Foundation, 08 CMS Admin

## 1. Tujuan

Menjawab pertanyaan berulang sebelum pelanggan menghubungi admin: MOQ, H-, pengiriman, pembayaran, isian paket, dan perubahan pesanan. FAQ yang baik mengurangi chat berulang dan meningkatkan kepercayaan.

## 2. Lingkup

**Termasuk**

- Halaman `/faq` dengan akordeon per kategori.
- Konten dari CMS.
- Kategori: Pemesanan, Pembayaran, Pengiriman, Produk, Instansi.
- Schema `FAQPage`.
- Tautan kontekstual ke simulator, katalog, dan WhatsApp.
- Pencarian sederhana (opsional P1).

**Tidak termasuk**

- Chatbot.
- Basis pengetahuan internal.
- Voting "membantu/tidak".

## 3. Kriteria Penerimaan

- Pertanyaan dan jawaban tampil dari CMS.
- Akordeon dapat dibuka dengan keyboard dan pembaca layar.
- Hanya item aktif yang tampil.
- Halaman memiliki metadata dan schema FAQ.
- Jawaban tidak bertentangan dengan PRD/settings.
- Tautan ke WhatsApp menyertakan konteks halaman.
- Tidak ada jawaban yang menjanjikan ketersediaan tanpa konfirmasi.

## 4. Aturan Bisnis

| Kategori | Contoh pertanyaan |
| :--- | :--- |
| Pemesanan | Berapa minimal pesanan? Berapa lama sebelumnya harus pesan? |
| Pembayaran | Metode apa yang diterima? Apakah perlu DP? |
| Pengiriman | Apakah bisa antar? Berapa ongkir? Apakah gratis ongkir? |
| Produk | Apakah mengandung pengawet? Apakah halal? Berapa lama tahan? |
| Instansi | Apakah menerima pembelian instansi? Apakah bisa terbitkan faktur? |

**Aturan konten**

- Jawaban harus singkat (maksimal ±120 kata).
- Gunakan angka final dari settings/PRD; jangan mengarang.
- Jika belum pasti, tulis "Hubungi admin untuk konfirmasi".
- Jangan menyalin bahasa hukum ke FAQ.
- Perbarui FAQ dari pertanyaan yang benar-benar masuk ke inbox.

## 5. Data & API

- Model `Faq`: `question`, `answer`, `category`, `sortOrder`, `isActive`.
- Query `getFaqs()` dengan cache tag `faqs`.
- Admin CRUD di plan 08.
- Schema `FAQPage` hanya untuk item yang tampil.

```ts
type FaqDTO = {
  id: number;
  question: string;
  answer: string;
  category: string | null;
  sortOrder: number;
};
```

## 6. UI

- Header halaman + deskripsi singkat.
- Filter kategori (chip) atau kelompok per heading.
- Akordeon: satu item terbuka pada satu waktu.
- Ikon plus/minus; animasi 150 ms; hormati `prefers-reduced-motion`.
- Di akhir halaman: "Belum menemukan jawaban?" + tombol WhatsApp.
- Tautan internal kontekstual: "Lihat paket" atau "Buka katalog".
- Jangan memakai akordeon untuk konten yang harus selalu terlihat (mis. disclaimer).

## 7. Pekerjaan

- [ ] Kumpulkan 15–20 pertanyaan dari admin/WA.
- [ ] Finalisasi jawaban bersama pemilik.
- [ ] Buat halaman dan akordeon.
- [ ] Integrasikan CMS.
- [ ] Tambahkan schema FAQPage.
- [ ] Tambahkan metadata.
- [ ] Tambahkan filter kategori.
- [ ] Tambahkan CTA WhatsApp.
- [ ] Uji aksesibilitas.
- [ ] Jadwalkan review konten setiap kuartal.

## 8. Pengujian

- Unit: filter item aktif, urutan.
- Integrasi: ubah FAQ di CMS → halaman berubah.
- E2E: buka/tutup akordeon dengan keyboard.
- Manual: schema valid di Rich Results Test.
- Konten: tidak ada jawaban yang bertentangan dengan settings.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| FAQ basi | Tanggal review + pemilik konten |
| Jawaban terlalu panjang | Batas 120 kata; tautan ke detail |
| Schema tidak valid | Uji Rich Results |
| FAQ menyaingi halaman instansi | FAQ ringkas; detail di `/instansi` |
| Konten sensitif | Hindari janji harga/garansi |

**Pertanyaan:** siapa yang bertanggung jawab memperbarui FAQ? Apakah perlu tampilan "terakhir diperbarui"?

## 10. Definition of Done

- 15+ FAQ final tampil.
- Akordeon aksesibel.
- Schema valid.
- Konten disetujui pemilik.
- Review kuartalan terjadwal.
