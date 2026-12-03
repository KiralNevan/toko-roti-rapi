import { Plus } from "lucide-react";

import { getPublicFaqs, type PublicFaq } from "@/lib/queries/faqs";
import { getSettings } from "@/lib/settings";

export const metadata = {
  title: "FAQ",
  description:
    "Pertanyaan umum tentang pemesanan, pengiriman, pembayaran, dan paket Toko Roti Rapi Semarang.",
  alternates: { canonical: "/faq" },
};

function groupFaqs(faqs: PublicFaq[]) {
  const groups = new Map<string, PublicFaq[]>();
  for (const faq of faqs) {
    const key = faq.category?.trim() || "Umum";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(faq);
  }
  return [...groups.entries()];
}

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getPublicFaqs(), getSettings()]);
  const groups = groupFaqs(faqs);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Bantuan
      </p>
      <h1 className="text-cocoa mt-3 text-4xl leading-tight font-semibold md:text-5xl">
        Pertanyaan yang sering diajukan.
      </h1>
      <p className="text-muted-foreground mt-4 text-base leading-relaxed md:text-lg">
        Belum menemukan jawaban? Hubungi admin melalui WhatsApp.
      </p>

      {faqs.length === 0 ? (
        <div className="border-border bg-surface mt-8 rounded-lg border px-5 py-12 text-center">
          <p className="text-cocoa font-display text-xl font-semibold">
            FAQ sedang disiapkan.
          </p>
          <p className="text-muted-foreground mt-2 text-sm">
            Sementara itu, silakan hubungi admin untuk pertanyaan Anda.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.map(([category, items]) => (
            <section key={category}>
              <h2 className="text-cocoa text-xs font-semibold tracking-[0.18em] uppercase">
                {category}
              </h2>
              <div className="border-border bg-surface mt-3 divide-y rounded-lg border">
                {items.map((faq) => (
                  <details key={faq.id} className="group px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                      <span className="text-cocoa text-base font-semibold">
                        {faq.question}
                      </span>
                      <Plus
                        className="text-gold-deep mt-0.5 size-5 shrink-0 transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <div className="border-border bg-surface-muted/60 mt-10 rounded-lg border p-5">
        <p className="text-cocoa font-semibold">Masih ada pertanyaan?</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Admin akan membantu menjawab dan mengecek ketersediaan.
        </p>
        <a
          href={`https://wa.me/${settings.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link mt-3 inline-block text-sm font-semibold hover:underline"
        >
          Hubungi admin via WhatsApp
        </a>
      </div>
    </div>
  );
}
