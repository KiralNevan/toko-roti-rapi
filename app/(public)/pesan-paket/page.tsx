import Link from "next/link";

import { PageIntro } from "@/components/layout/page-intro";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Paket Acara",
  description:
    "Simulasi snack box dan nasi box untuk acara keluarga, kantor, dan instansi di Semarang.",
  alternates: { canonical: "/pesan-paket" },
};

export default function PesanPaketPage() {
  return (
    <PageIntro
      eyebrow="Paket acara"
      title="Susun snack box dan nasi box sesuai acara Anda."
      description="Simulator paket sedang disiapkan. Sementara itu, admin dapat membantu menghitung kebutuhan, menyesuaikan isian, dan memeriksa ketersediaan tanggal acara."
    >
      <div className="flex flex-wrap gap-3">
        <a
          href="https://wa.me/6285100604013?text=Halo%2C%20saya%20ingin%20pesan%20paket%20acara.%20Boleh%20dibantu%3F"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants()}
        >
          Konsultasi Paket via WhatsApp
        </a>
        <Link
          href="/galeri-acara"
          className={buttonVariants({ variant: "secondary" })}
        >
          Lihat Contoh Tampahan
        </Link>
      </div>
    </PageIntro>
  );
}
