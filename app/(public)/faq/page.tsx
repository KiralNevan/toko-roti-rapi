import { PageIntro } from "@/components/layout/page-intro";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <PageIntro
      eyebrow="FAQ"
      title="Pertanyaan yang sering diajukan."
      description="Halaman FAQ sedang disiapkan. Untuk pertanyaan tentang minimal pesanan, waktu pemesanan, pengiriman, dan pembayaran, silakan hubungi admin."
    />
  );
}
