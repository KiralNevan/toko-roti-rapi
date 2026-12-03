import { PageIntro } from "@/components/layout/page-intro";

export const metadata = { title: "Tentang Kami" };

export default function TentangPage() {
  return (
    <PageIntro
      eyebrow="Tentang kami"
      title="Tiga generasi, satu resep yang dijaga sejak 1958."
      description="Kisah lengkap Toko Roti Rapi, proses produksi, dan komitmen tanpa pengawet sedang disiapkan. Sementara itu, silakan mampir ke Jl. Kauman No. 66, Semarang."
    />
  );
}
