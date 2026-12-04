import Link from "next/link";

import { cn } from "@/lib/utils";

const filters = [
  { slug: undefined, label: "Semua" },
  { slug: "tampahan", label: "Tampahan" },
  { slug: "hantaran", label: "Hantaran" },
  { slug: "parcel", label: "Parcel" },
] as const;

export function GalleryFilter({ active }: { active?: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Filter galeri">
      {filters.map((filter) => {
        const href = filter.slug
          ? `/galeri-acara?kategori=${filter.slug}`
          : "/galeri-acara";
        const isActive = active === filter.slug;
        return (
          <Link
            key={filter.label}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center border px-4 font-sans text-[10px] font-medium tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              isActive
                ? "cut-corners border-cocoa bg-cocoa text-cream"
                : "border-control-border bg-surface text-cocoa hover:border-cocoa",
            )}
          >
            {filter.label}
          </Link>
        );
      })}
    </div>
  );
}
