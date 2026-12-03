import Link from "next/link";

import { ProductForm } from "@/components/admin/product-form";
import { getCategoryOptions } from "@/lib/queries/admin-products";

export const metadata = { title: "Tambah Produk" };

export const instant = false;

export default async function NewProductPage() {
  const categories = await getCategoryOptions();

  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Katalog
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">Tambah Produk</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        Isi data produk, harga, dan foto. Produk akan tampil di katalog setelah
        disimpan.
      </p>

      {categories.length === 0 ? (
        <p className="bg-danger/10 text-danger mt-6 rounded-md px-4 py-3 text-sm">
          Belum ada kategori aktif. Jalankan seed atau aktifkan kategori
          terlebih dahulu.
        </p>
      ) : (
        <div className="mt-8">
          <ProductForm categories={categories} />
        </div>
      )}

      <Link
        href="/admin/produk"
        className="text-muted-foreground hover:text-cocoa mt-6 inline-block text-sm"
      >
        ← Kembali ke daftar produk
      </Link>
    </div>
  );
}
