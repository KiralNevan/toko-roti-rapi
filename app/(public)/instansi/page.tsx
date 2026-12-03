import { PageIntro } from "@/components/layout/page-intro";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Layanan Instansi",
  description:
    "Konsumsi rapat, seminar, wisuda, dan pengadaan kantor dari CV. Toko Rapi, Semarang.",
  alternates: { canonical: "/instansi" },
};

export default function InstansiPage() {
  return (
    <PageIntro
      eyebrow="Layanan instansi"
      title="Konsumsi rapat, seminar, dan pengadaan kantor."
      description="CV. Toko Rapi melayani pesanan konsumsi untuk kantor, kampus, dan instansi. Halaman lengkap berisi legalitas, status pajak, jangkauan pengiriman, dan formulir penawaran sedang disiapkan."
    >
      <a
        href="https://wa.me/6285100604013?text=Halo%2C%20saya%20ingin%20meminta%20penawaran%20untuk%20instansi."
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants()}
      >
        Minta Penawaran
      </a>
    </PageIntro>
  );
}
