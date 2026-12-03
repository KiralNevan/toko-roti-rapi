import { randomUUID } from "node:crypto";

import { CalendarCheck, MessageCircle, PackageCheck } from "lucide-react";
import { connection } from "next/server";

import { PageIntro } from "@/components/layout/page-intro";
import { PackageSimulator } from "@/components/simulator/package-simulator";
import { jakartaDateString } from "@/lib/date";
import { getActivePackages } from "@/lib/queries/public-packages";

export const metadata = {
  title: "Paket Acara",
  description:
    "Simulasi snack box dan nasi box untuk acara keluarga, kantor, dan instansi di Semarang.",
  alternates: { canonical: "/pesan-paket" },
};

export const instant = false;

const steps = [
  {
    icon: PackageCheck,
    title: "Pilih paket",
    text: "Tentukan jenis, tier, jumlah, dan preferensi isian.",
  },
  {
    icon: CalendarCheck,
    title: "Cek tanggal",
    text: "Sistem memeriksa H-, cut-off, dan sisa kapasitas tanggal.",
  },
  {
    icon: MessageCircle,
    title: "Kirim ke WhatsApp",
    text: "Pesanan tercatat dengan kode, lalu diteruskan ke admin.",
  },
];

export default async function PesanPaketPage({
  searchParams,
}: {
  searchParams: Promise<{ paket?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const requestedId = Number(params.paket);
  const packages = await getActivePackages();

  return (
    <>
      <PageIntro
        eyebrow="Paket acara"
        title="Susun snack box dan nasi box sesuai acara Anda."
        description="Pilih paket, isi detail acara, dan lihat estimasi biaya. Pesanan yang masuk masih berupa permintaan — admin akan mengonfirmasi ketersediaan, isian final, dan pembayaran."
      />

      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10 lg:py-14">
        <div className="grid gap-3 sm:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="border-border bg-surface border p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="border-border text-gold-deep flex size-8 items-center justify-center border">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-cocoa font-display text-lg">
                    {index + 1}. {step.title}
                  </p>
                </div>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <PackageSimulator
            packages={packages}
            today={jakartaDateString()}
            clientToken={randomUUID()}
            initialPackageId={
              Number.isInteger(requestedId) && requestedId > 0
                ? requestedId
                : undefined
            }
          />
        </div>

        <section className="border-border bg-sand/40 mt-10 border p-5 md:p-6">
          <h2 className="text-cocoa font-display text-lg">
            Yang perlu diketahui
          </h2>
          <ul className="text-muted-foreground mt-3 grid gap-2 text-sm leading-relaxed md:grid-cols-2">
            <li>
              Kapasitas dan ketersediaan bersifat indikatif. Konfirmasi admin
              tetap diperlukan sebelum pesanan dianggap pasti.
            </li>
            <li>
              Harga di halaman ini adalah estimasi dari paket aktif. Ongkir,
              penyesuaian isian, dan pajak dikonfirmasi admin.
            </li>
            <li>
              Isian dapat menyesuaikan ketersediaan bahan. Sampaikan preferensi
              dan catatan alergi pada kolom catatan.
            </li>
            <li>
              Untuk kebutuhan instansi atau pengadaan, gunakan{" "}
              <a
                href="/instansi"
                className="text-link font-medium underline underline-offset-2"
              >
                halaman layanan instansi
              </a>
              .
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
