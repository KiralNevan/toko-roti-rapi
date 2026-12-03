"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";
import type { PublicGalleryItem } from "@/lib/queries/galleries";
import { cn } from "@/lib/utils";

const categoryLabels: Record<string, string> = {
  TAMPAHAN: "Tampahan",
  HANTARAN: "Hantaran",
  PARCEL: "Parcel",
};

function priceLabel(item: PublicGalleryItem) {
  if (item.priceMin !== null && item.priceMax !== null) {
    return `${formatRupiah(item.priceMin)} – ${formatRupiah(item.priceMax)}`;
  }
  if (item.priceMin !== null) return `Mulai ${formatRupiah(item.priceMin)}`;
  if (item.priceMax !== null) return `Sampai ${formatRupiah(item.priceMax)}`;
  return "Hubungi admin untuk harga";
}

export function GalleryGrid({
  items,
  whatsapp,
}: {
  items: PublicGalleryItem[];
  whatsapp: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected === null) return;

    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") {
        setSelected((current) =>
          current === null ? null : (current + 1) % items.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === null ? null : (current - 1 + items.length) % items.length,
        );
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, items.length]);

  const active = selected !== null ? items[selected] : null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(index)}
            className="group border-border bg-surface focus-visible:ring-focus overflow-hidden rounded-lg border text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
          >
            <div className="relative">
              <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                width={640}
                height={480}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="bg-surface/90 text-cocoa absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold">
                {categoryLabels[item.category] ?? item.category}
              </span>
              {item.isSeasonal ? (
                <span className="bg-accent text-ink absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-semibold">
                  Musiman
                </span>
              ) : null}
            </div>
            <div className="p-4">
              <h3 className="text-cocoa font-display text-xl font-semibold">
                {item.title}
              </h3>
              {item.caption ? (
                <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                  {item.caption}
                </p>
              ) : null}
              <p className="text-cocoa mt-3 text-sm font-bold">
                {priceLabel(item)}
              </p>
            </div>
          </button>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="bg-ink/70 fixed inset-0 z-[70] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="bg-surface relative w-full max-w-4xl overflow-hidden rounded-lg shadow-md">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setSelected(null)}
              className="bg-surface/90 text-cocoa absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full shadow-sm"
              aria-label="Tutup"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="grid md:grid-cols-[1.2fr_1fr]">
              <Image
                src={active.imageUrl}
                alt={active.imageAlt ?? active.title}
                width={1200}
                height={900}
                className="max-h-[70dvh] w-full object-cover"
              />
              <div className="flex flex-col p-5 md:p-6">
                <p className="text-gold-deep text-xs font-semibold tracking-[0.18em] uppercase">
                  {categoryLabels[active.category] ?? active.category}
                </p>
                <h2 className="text-cocoa font-display mt-2 text-2xl font-semibold">
                  {active.title}
                </h2>
                {active.caption ? (
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {active.caption}
                  </p>
                ) : null}
                <p className="text-cocoa mt-4 text-lg font-bold">
                  {priceLabel(active)}
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Isi final dikonfirmasi admin sesuai ketersediaan.
                </p>

                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                      `Halo, saya tertarik dengan ${active.title} (${categoryLabels[active.category] ?? active.category}). Boleh info isi dan harganya?`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "wa" })}
                  >
                    Tanya Paket Ini via WhatsApp
                  </a>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelected(
                          (selected! - 1 + items.length) % items.length,
                        )
                      }
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "icon" }),
                        "flex-1",
                      )}
                      aria-label="Item sebelumnya"
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelected((selected! + 1) % items.length)
                      }
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "icon" }),
                        "flex-1",
                      )}
                      aria-label="Item berikutnya"
                    >
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
