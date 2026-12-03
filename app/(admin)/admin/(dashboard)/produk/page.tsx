import { ImagePlus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRupiah } from "@/lib/format";
import {
  getAdminProducts,
  getCategoryOptions,
} from "@/lib/queries/admin-products";
import { cn } from "@/lib/utils";

import { toggleProductAvailability } from "./actions";

export const metadata = { title: "Produk" };

export const instant = false;

type SearchParams = {
  q?: string;
  kategori?: string;
  status?: string;
  saved?: string;
};

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const kategori = typeof params.kategori === "string" ? params.kategori : "";
  const status = typeof params.status === "string" ? params.status : "";
  const saved = typeof params.saved === "string" ? params.saved : "";

  const [products, categories] = await Promise.all([
    getAdminProducts({ q, category: kategori, status }),
    getCategoryOptions(),
  ]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
            Katalog
          </p>
          <h1 className="text-cocoa mt-2 text-3xl font-semibold">Produk</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            Kelola produk, harga, status, dan foto. Produk yang tampil di
            website adalah produk aktif yang memiliki foto.
          </p>
        </div>
        <Link href="/admin/produk/baru" className={buttonVariants()}>
          <Plus className="size-4" aria-hidden="true" />
          Tambah Produk
        </Link>
      </div>

      {saved ? (
        <p className="bg-success/10 text-success mt-5 rounded-md px-4 py-3 text-sm font-medium">
          Produk berhasil {saved}.
        </p>
      ) : null}

      <form
        method="get"
        className="border-border bg-surface mt-6 grid gap-3 rounded-lg border p-4 sm:grid-cols-[1fr_180px_160px_auto]"
      >
        <Input
          name="q"
          defaultValue={q}
          placeholder="Cari nama produk…"
          aria-label="Cari produk"
        />
        <select
          name="kategori"
          defaultValue={kategori}
          aria-label="Filter kategori"
          className="border-border bg-surface text-foreground h-11 rounded-md border px-3 text-sm"
        >
          <option value="">Semua kategori</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
        <select
          name="status"
          defaultValue={status}
          aria-label="Filter status"
          className="border-border bg-surface text-foreground h-11 rounded-md border px-3 text-sm"
        >
          <option value="">Semua status</option>
          <option value="tersedia">Tersedia</option>
          <option value="po">Pre-order</option>
          <option value="habis">Habis</option>
        </select>
        <button
          type="submit"
          className={buttonVariants({ variant: "secondary" })}
        >
          Filter
        </button>
      </form>

      <div className="border-border bg-surface mt-5 overflow-hidden rounded-lg border">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface-muted/70 text-muted-foreground text-xs tracking-wide uppercase">
              <tr>
                <th className="px-4 py-3 font-semibold">Produk</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Harga</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-muted-foreground px-4 py-12 text-center"
                  >
                    Belum ada produk yang cocok. Tambah produk atau ubah filter.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="align-middle">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.images[0] ? (
                          <Image
                            src={product.images[0].url}
                            alt={product.images[0].altText}
                            width={56}
                            height={56}
                            className="size-14 rounded-md object-cover"
                            unoptimized
                          />
                        ) : (
                          <span className="bg-surface-muted text-muted-foreground flex size-14 items-center justify-center rounded-md">
                            <ImagePlus className="size-5" aria-hidden="true" />
                          </span>
                        )}
                        <div>
                          <p className="text-cocoa font-semibold">
                            {product.name}
                            {product.isFeatured ? (
                              <Badge
                                variant="seasonal"
                                className="ml-2 align-middle text-[10px]"
                              >
                                Unggulan
                              </Badge>
                            ) : null}
                          </p>
                          <p className="text-muted-foreground font-mono text-[11px]">
                            /{product.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="text-muted-foreground px-4 py-3">
                      {product.category.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {product.priceMax
                        ? `${formatRupiah(product.priceMin)} – ${formatRupiah(product.priceMax)}`
                        : `Mulai ${formatRupiah(product.priceMin)}`}
                      <span className="text-muted-foreground block text-xs">
                        per {product.unit}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {!product.isAvailable ? (
                        <Badge variant="soldout">Habis</Badge>
                      ) : product.orderType === "PO" ? (
                        <Badge variant="po">Pre-Order</Badge>
                      ) : (
                        <Badge variant="ready">Tersedia</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center justify-end gap-1">
                        <Link
                          href={`/admin/produk/${product.id}`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                          )}
                        >
                          Edit
                        </Link>
                        <form action={toggleProductAvailability}>
                          <input type="hidden" name="id" value={product.id} />
                          <input
                            type="hidden"
                            name="next"
                            value={(!product.isAvailable).toString()}
                          />
                          <button
                            type="submit"
                            className={cn(
                              buttonVariants({ variant: "ghost", size: "sm" }),
                            )}
                          >
                            {product.isAvailable
                              ? "Tandai habis"
                              : "Tandai tersedia"}
                          </button>
                        </form>
                        <DeleteProductButton
                          id={product.id}
                          name={product.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-muted-foreground mt-3 text-xs">
        {products.length} produk ditampilkan.
      </p>
    </div>
  );
}
