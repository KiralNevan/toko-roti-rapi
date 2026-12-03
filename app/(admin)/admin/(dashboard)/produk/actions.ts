"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

import { logAudit } from "@/lib/audit";
import { requireAdminSession } from "@/lib/auth-guard";
import { getDb } from "@/lib/db";
import { slugify } from "@/lib/slug";
import {
  productSchema,
  type ProductActionState,
} from "@/lib/validations/product";

function toFieldErrors(
  issues: { path: PropertyKey[]; message: string }[],
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function saveProduct(
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const session = await requireAdminSession();
  const idValue = formData.get("id");
  const id = idValue ? Number(idValue) : null;

  const raw = {
    name: String(formData.get("name") ?? ""),
    categoryId: formData.get("categoryId"),
    description: formData.get("description") ?? "",
    priceMin: formData.get("priceMin"),
    priceMax: formData.get("priceMax"),
    priceNote: formData.get("priceNote") ?? "",
    unit: String(formData.get("unit") ?? "pcs"),
    minOrder: formData.get("minOrder"),
    leadTimeDays: formData.get("leadTimeDays"),
    taxStatus: String(formData.get("taxStatus") ?? "BEBAS_PPN"),
    orderType: String(formData.get("orderType") ?? "READY"),
    isAvailable: formData.get("isAvailable") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    sortOrder: formData.get("sortOrder") ?? 0,
  };

  const parsed = productSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      message: "Periksa kembali data produk.",
      fieldErrors: toFieldErrors(parsed.error.issues),
    };
  }

  const data = parsed.data;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const imageAlt = String(formData.get("imageAlt") ?? "").trim() || data.name;

  if (
    imageUrl &&
    !imageUrl.startsWith("/") &&
    !imageUrl.startsWith("https://")
  ) {
    return { message: "URL gambar tidak valid." };
  }

  const db = getDb();

  const productData = {
    name: data.name,
    categoryId: data.categoryId,
    description: data.description ?? null,
    priceMin: data.priceMin,
    priceMax: data.priceMax ?? null,
    priceNote: data.priceNote ?? null,
    unit: data.unit,
    minOrder: data.minOrder,
    leadTimeDays: data.leadTimeDays,
    taxStatus: data.taxStatus,
    orderType: data.orderType,
    isAvailable: data.isAvailable,
    isFeatured: data.isFeatured,
    sortOrder: data.sortOrder,
  };

  try {
    if (id) {
      const existing = await db.product.findUnique({ where: { id } });
      if (!existing) {
        return { message: "Produk tidak ditemukan." };
      }

      await db.product.update({
        where: { id },
        data: {
          ...productData,
          images: imageUrl
            ? {
                deleteMany: {},
                create: [{ url: imageUrl, altText: imageAlt, sortOrder: 0 }],
              }
            : undefined,
        },
      });

      await logAudit({
        userId: Number(session.user.id),
        entity: "Product",
        entityId: String(id),
        action: "UPDATE",
        diff: {
          name: data.name,
          priceMin: data.priceMin,
          priceMax: data.priceMax ?? null,
          isAvailable: data.isAvailable,
        },
      });
    } else {
      const base = slugify(data.name) || "produk";
      let slug = base;
      let suffix = 2;
      while (await db.product.findUnique({ where: { slug } })) {
        slug = `${base}-${suffix}`;
        suffix += 1;
      }

      const created = await db.product.create({
        data: {
          ...productData,
          slug,
          images: imageUrl
            ? {
                create: [{ url: imageUrl, altText: imageAlt, sortOrder: 0 }],
              }
            : undefined,
        },
      });

      await logAudit({
        userId: Number(session.user.id),
        entity: "Product",
        entityId: String(created.id),
        action: "CREATE",
        diff: { name: data.name, slug, priceMin: data.priceMin },
      });
    }
  } catch {
    return {
      message: "Produk gagal disimpan. Coba lagi atau hubungi developer.",
    };
  }

  revalidateTag("products", "max");
  revalidateTag("home", "max");
  redirect(`/admin/produk?saved=${id ? "diperbarui" : "dibuat"}`);
}

export async function deleteProduct(formData: FormData) {
  const session = await requireAdminSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;

  const db = getDb();
  const product = await db.product.findUnique({ where: { id } });
  if (!product) return;

  await db.product.delete({ where: { id } });
  await logAudit({
    userId: Number(session.user.id),
    entity: "Product",
    entityId: String(id),
    action: "DELETE",
    diff: { name: product.name, slug: product.slug },
  });

  revalidateTag("products", "max");
  revalidateTag("home", "max");
  redirect("/admin/produk?saved=dihapus");
}

export async function toggleProductAvailability(formData: FormData) {
  const session = await requireAdminSession();
  const id = Number(formData.get("id"));
  const next = formData.get("next") === "true";
  if (!Number.isFinite(id)) return;

  const db = getDb();
  const product = await db.product.update({
    where: { id },
    data: { isAvailable: next },
  });

  await logAudit({
    userId: Number(session.user.id),
    entity: "Product",
    entityId: String(id),
    action: "TOGGLE_AVAILABILITY",
    diff: { name: product.name, isAvailable: next },
  });

  revalidateTag("products", "max");
  revalidateTag("home", "max");
  redirect("/admin/produk");
}
