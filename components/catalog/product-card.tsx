import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";
import type { PublicProduct } from "@/lib/queries/products";
import { cn } from "@/lib/utils";

function statusOf(product: PublicProduct) {
  if (!product.isAvailable) {
    return { label: "Habis", variant: "soldout" as const };
  }
  if (product.orderType === "PO") {
    return { label: "Pre-Order", variant: "po" as const };
  }
  return { label: "Tersedia", variant: "ready" as const };
}

export function ProductCard({
  product,
  grabFoodUrl,
  whatsapp,
}: {
  product: PublicProduct;
  grabFoodUrl: string;
  whatsapp: string;
}) {
  const status = statusOf(product);
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Halo, saya ingin bertanya tentang ${product.name}.`,
  )}`;

  const readyWithGrab = product.isAvailable && product.orderType === "READY";
  const cta =
    readyWithGrab && grabFoodUrl
      ? {
          label: "Pesan via GrabFood",
          href: grabFoodUrl,
          variant: "primary" as const,
          external: true,
        }
      : {
          label: product.isAvailable ? "Tanya via WhatsApp" : "Tanya stok",
          href: waHref,
          variant: product.isAvailable
            ? ("wa" as const)
            : ("secondary" as const),
          external: true,
        };

  return (
    <article className="group border-border bg-surface flex h-full flex-col overflow-hidden rounded-lg border shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        {product.image ? (
          <Image
            src={product.image.url}
            alt={product.image.altText}
            width={640}
            height={480}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="aspect-[4/3] w-full object-cover"
          />
        ) : (
          <div className="bg-surface-muted aspect-[4/3] w-full" />
        )}
        <div className="absolute top-3 left-3">
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-muted-foreground text-[11px] font-semibold tracking-[0.16em] uppercase">
          {product.category.name}
        </p>
        <h3 className="text-cocoa font-display mt-1 text-xl leading-tight font-semibold">
          {product.name}
        </h3>
        {product.description ? (
          <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-relaxed">
            {product.description}
          </p>
        ) : null}

        <div className="mt-auto pt-4">
          <p className="text-cocoa text-base font-bold">
            {product.priceMax
              ? `${formatRupiah(product.priceMin)} – ${formatRupiah(product.priceMax)}`
              : `Mulai ${formatRupiah(product.priceMin)}`}
          </p>
          <p className="text-muted-foreground text-xs">
            per {product.unit}
            {product.priceNote ? ` · ${product.priceNote}` : ""}
          </p>

          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: cta.variant, size: "sm" }),
              "mt-3 w-full",
            )}
          >
            {cta.label}
            {cta.variant === "wa" ? (
              <MessageCircle className="size-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-4" aria-hidden="true" />
            )}
          </a>

          {readyWithGrab && grabFoodUrl ? (
            <p className="text-muted-foreground mt-2 text-[11px]">
              Harga dan ketersediaan di GrabFood dapat berbeda.
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
