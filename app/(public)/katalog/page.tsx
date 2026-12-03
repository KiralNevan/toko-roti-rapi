import Link from "next/link";

import { CatalogEmpty } from "@/components/catalog/catalog-empty";
import { CategoryChips } from "@/components/catalog/category-chips";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getPublicCategories, getPublicProducts } from "@/lib/queries/products";
import { getSettings } from "@/lib/settings";

export const metadata = {
  title: "Katalog",
  description:
    "Katalog roti klasik, jajan pasar, kletikan, frozen food, snack box, tampahan, hantaran, dan parcel Toko Roti Rapi Semarang.",
  alternates: { canonical: "/katalog" },
};

type SearchParams = {
  kategori?: string;
  q?: string;
};

export default async function KatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const category =
    typeof params.kategori === "string" ? params.kategori : undefined;
  const q = typeof params.q === "string" ? params.q : "";

  const [settings, categories, products] = await Promise.all([
    getSettings(),
    getPublicCategories(),
    getPublicProducts({ category, q }),
  ]);

  const activeCategory = categories.find((item) => item.slug === category);
  const hasFilter = Boolean(category || q);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Katalog
      </p>
      <h1 className="text-cocoa mt-3 max-w-2xl text-4xl leading-tight font-semibold md:text-5xl">
        Roti, jajan pasar, dan camilan khas Kauman.
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
        Dibuat segar setiap pagi tanpa pengawet. Stok harian terbatas; harga dan
        ketersediaan final dikonfirmasi admin.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <form
          method="get"
          action="/katalog"
          className="flex flex-col gap-2 sm:flex-row"
        >
          {category ? (
            <input type="hidden" name="kategori" value={category} />
          ) : null}
          <Input
            name="q"
            defaultValue={q}
            placeholder="Cari roti, jajan pasar, atau camilan…"
            aria-label="Cari produk"
            className="sm:max-w-md"
          />
          <Button type="submit" variant="secondary">
            Cari
          </Button>
          {hasFilter ? (
            <Link
              href="/katalog"
              className="text-muted-foreground hover:text-cocoa inline-flex min-h-11 items-center px-2 text-sm"
            >
              Hapus filter
            </Link>
          ) : null}
        </form>

        <CategoryChips categories={categories} active={category} q={q} />
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-muted-foreground text-sm">
          {products.length} produk
          {activeCategory ? ` di ${activeCategory.name}` : ""}
          {q ? ` untuk “${q}”` : ""}
        </p>
        {activeCategory?.isSeasonal ? (
          <span className="text-gold-deep text-xs font-semibold tracking-wide uppercase">
            Kategori musiman
          </span>
        ) : null}
      </div>

      <div className="mt-4">
        {products.length > 0 ? (
          <ProductGrid
            products={products}
            grabFoodUrl={settings.links.grabFood}
            whatsapp={settings.contact.whatsapp}
          />
        ) : (
          <CatalogEmpty
            whatsapp={settings.contact.whatsapp}
            hasFilter={hasFilter}
          />
        )}
      </div>

      <p className="text-muted-foreground mt-8 text-xs">
        Untuk pesanan besar atau paket acara, gunakan{" "}
        <Link
          href="/pesan-paket"
          className="text-link font-semibold hover:underline"
        >
          simulator paket
        </Link>
        . Harga GrabFood dapat berbeda dari harga toko.
      </p>
    </div>
  );
}
