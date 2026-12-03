import Link from "next/link";

import { PageIntro } from "@/components/layout/page-intro";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Katalog" };

export default function KatalogPage() {
  return (
    <PageIntro
      eyebrow="Katalog"
      title="Roti, jajan pasar, dan camilan khas Kauman."
      description="Halaman katalog lengkap sedang disiapkan. Sementara itu, silakan hubungi admin untuk ketersediaan dan harga terbaru."
    >
      <div className="flex flex-wrap gap-3">
        <a
          href="https://wa.me/6285100604013?text=Halo%2C%20saya%20ingin%20melihat%20katalog%20Toko%20Roti%20Rapi."
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants()}
        >
          Tanya Katalog via WhatsApp
        </a>
        <Link
          href="/pesan-paket"
          className={buttonVariants({ variant: "secondary" })}
        >
          Pesan Paket Acara
        </Link>
      </div>
    </PageIntro>
  );
}
