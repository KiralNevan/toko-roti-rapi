import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ProductForm,
  type ProductFormValues,
} from "@/components/admin/product-form";
import {
  getCategoryOptions,
  getProductForEdit,
} from "@/lib/queries/admin-products";

export const metadata = { title: "Edit Produk" };

export const instant = false;

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) notFound();

  const [product, categories] = await Promise.all([
    getProductForEdit(id),
    getCategoryOptions(),
  ]);

  if (!product) notFound();

  const values: ProductFormValues = {
    id: product.id,
    name: product.name,
    categoryId: product.categoryId,
    description: product.description,
    priceMin: product.priceMin,
    priceMax: product.priceMax,
    priceNote: product.priceNote,
    unit: product.unit,
    minOrder: product.minOrder,
    leadTimeDays: product.leadTimeDays,
    taxStatus: product.taxStatus,
    orderType: product.orderType,
    isAvailable: product.isAvailable,
    isFeatured: product.isFeatured,
    sortOrder: product.sortOrder,
    imageUrl: product.images[0]?.url ?? null,
    imageAlt: product.images[0]?.altText ?? null,
  };

  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Katalog
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">Edit Produk</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        Perbarui harga, status, atau foto produk. Perubahan langsung
        dipublikasikan setelah disimpan.
      </p>

      <div className="mt-8">
        <ProductForm categories={categories} product={values} />
      </div>

      <Link
        href="/admin/produk"
        className="text-muted-foreground hover:text-cocoa mt-6 inline-block text-sm"
      >
        ← Kembali ke daftar produk
      </Link>
    </div>
  );
}
