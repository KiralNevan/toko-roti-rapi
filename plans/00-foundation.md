# Plan 00 — Foundation & Scaffold

**FR:** — (prasyarat semua fitur)
**Prioritas:** P0
**Status:** In progress — 12/17 selesai, 2 sebagian; lihat `TODO.md` §3
**Depends on:** —

## 1. Tujuan

Menyiapkan repositori yang dapat dijalankan, diuji, dan di-deploy, dengan autentikasi admin, koneksi database, design token, serta pipeline CI. Setelah plan ini selesai, fitur lain dapat dikerjakan tanpa mengulang setup.

## 2. Lingkup

**Termasuk**

- Scaffold Next.js 16 App Router + TypeScript strict.
- Tailwind CSS 4, shadcn/ui, Lucide, token dari `design.md`.
- ESLint, Prettier, `pnpm` scripts.
- Prisma + PostgreSQL (Neon), skema awal dari `backend.md`.
- Auth.js v5 credentials, halaman login/logout, layout admin terproteksi.
- Layout publik (header, footer, skip link) dan halaman kosong.
- Validasi environment dengan Zod.
- `/api/health`.
- Vitest + Testing Library + Playwright.
- GitHub Actions: lint, typecheck, test, build.
- Deploy staging.

**Tidak termasuk**

- Konten produk final.
- Simulator, RFQ, PDF.
- Integrasi email/Redis/Blob (disiapkan sebagai env, dipakai di plan lain).

## 3. Kriteria Penerimaan

- `pnpm install && pnpm dev` berjalan tanpa error.
- `pnpm build` sukses.
- `/` menampilkan shell publik dengan token warna/font yang benar.
- `/admin` mengarah ke login bila belum ada session; setelah login menampilkan dashboard kosong.
- `/api/health` mengembalikan `{ ok: true }` dan memverifikasi koneksi database.
- Migrasi awal berhasil; seed membuat satu user admin dan settings default.
- CI hijau pada PR.
- Staging dapat diakses dan login berfungsi.

## 4. Aturan

- Semua environment divalidasi saat boot; aplikasi gagal cepat bila variabel wajib tidak ada.
- Jangan menaruh secret di client bundle.
- Jangan mengaktifkan `ignoreBuildErrors`.
- Gunakan `pnpm`; jangan mencampur lockfile.
- Password admin awal minimal 12 karakter; ganti setelah login pertama.

## 5. Data & API

- Skema Prisma lengkap sesuai `backend.md` (boleh dibuat sekaligus, migrasi bertahap).
- Seed:
  - 8 kategori: Roti, Basahan, Kletikan, Frozen Food, Snack Box & Nasi Box, Tampahan, Hantaran, Parcel.
  - Settings default: jam buka, nomor WA, tautan GrabFood/Bela/Maps, `seasonalMode=false`.
  - Satu user `OWNER` dari env `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD`.
- Route: `/api/health`, `/api/auth/[...nextauth]`.

## 6. UI

- `app/layout.tsx`: font, metadata dasar, skip link.
- `components/layout/site-header.tsx`: logo teks, nav, CTA WhatsApp.
- `components/layout/site-footer.tsx`: kontak, tautan, privasi.
- `app/(admin)/admin/layout.tsx`: sidebar, header, proteksi session.
- Halaman placeholder: `/`, `/katalog`, `/pesan-paket`, `/galeri-acara`, `/instansi`, `/tentang`, `/faq`, `/kebijakan-privasi`.
- `not-found.tsx`, `error.tsx`, `loading.tsx`.

## 7. Pekerjaan

- [ ] Inisialisasi repo dan `pnpm`.
- [ ] Scaffold Next.js + TypeScript strict.
- [ ] Pasang Tailwind 4 dan token `design.md`.
- [ ] Inisialisasi shadcn/ui; tambahkan Button, Input, Label, Card, Badge, Dialog, Accordion.
- [ ] Konfigurasi ESLint, Prettier, `lint-staged` (opsional).
- [ ] Buat `lib/env.ts` dengan validasi Zod.
- [ ] Inisialisasi Prisma; tulis skema; migrasi awal.
- [ ] Buat `lib/db.ts` singleton.
- [ ] Konfigurasi Auth.js; halaman login; proteksi `/admin`.
- [ ] Buat layout publik dan admin.
- [ ] Buat `/api/health`.
- [ ] Seed kategori, settings, admin.
- [ ] Konfigurasi Vitest, Testing Library, Playwright.
- [ ] Buat GitHub Actions.
- [ ] Deploy staging; uji login dan health.
- [ ] Tulis `README` singkat cara menjalankan.

## 8. Pengujian

- Unit: `env.ts` menolak variabel kosong; `format.ts` dasar.
- Integrasi: health check database; login valid/invalid; akses `/admin` tanpa session.
- E2E: login → dashboard → logout.
- Manual: token warna/font tampil; layout di 360/768/1280 px.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Versi Next.js/Tailwind berubah | Kunci versi di `package.json`; catat di PR |
| Body limit upload | Upload lewat route handler, bukan server action (plan 08) |
| Neon cold start | Gunakan pooled `DATABASE_URL`; pantau latency |
| Secret bocor | `.env.local` di `.gitignore`; review sebelum commit |

## 10. Definition of Done

- Semua kriteria penerimaan terpenuhi.
- CI hijau dan staging aktif.
- Tidak ada `TODO` kritis tanpa tiket.
- Dokumen `AGENTS.md` dan `architecture.md` sesuai dengan implementasi.
