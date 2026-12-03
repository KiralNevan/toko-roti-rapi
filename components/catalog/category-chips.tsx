import Link from "next/link";

import { cn } from "@/lib/utils";
import type { PublicCategory } from "@/lib/queries/products";

function buildHref(category: string | undefined, q: string) {
  const params = new URLSearchParams();
  if (category) params.set("kategori", category);
  if (q) params.set("q", q);
  const query = params.toString();
  return `/katalog${query ? `?${query}` : ""}`;
}

export function CategoryChips({
  categories,
  active,
  q,
}: {
  categories: PublicCategory[];
  active?: string;
  q: string;
}) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1"
      aria-label="Filter kategori"
    >
      <Link
        href={buildHref(undefined, q)}
        aria-current={!active ? "page" : undefined}
        className={cn(
          "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors",
          !active
            ? "border-cocoa bg-cocoa text-cream"
            : "border-border bg-surface text-cocoa hover:bg-sand",
        )}
      >
        Semua
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={buildHref(category.slug, q)}
          aria-current={active === category.slug ? "page" : undefined}
          className={cn(
            "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors",
            active === category.slug
              ? "border-cocoa bg-cocoa text-cream"
              : "border-border bg-surface text-cocoa hover:bg-sand",
          )}
        >
          {category.name}
          {category.isSeasonal ? (
            <span className="ml-1.5 text-[10px] tracking-wide uppercase opacity-70">
              musiman
            </span>
          ) : null}
        </Link>
      ))}
    </div>
  );
}
