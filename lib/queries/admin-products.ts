import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";

export async function getCategoryOptions() {
  return getDb().category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true, slug: true },
  });
}

export async function getAdminProducts(filters: {
  q?: string;
  category?: string;
  status?: string;
}) {
  const where: Prisma.ProductWhereInput = {};

  if (filters.q) {
    where.name = { contains: filters.q, mode: "insensitive" };
  }

  if (filters.category) {
    where.category = { slug: filters.category };
  }

  if (filters.status === "tersedia") {
    where.isAvailable = true;
    where.orderType = "READY";
  } else if (filters.status === "po") {
    where.isAvailable = true;
    where.orderType = "PO";
  } else if (filters.status === "habis") {
    where.isAvailable = false;
  }

  return getDb().product.findMany({
    where,
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getProductForEdit(id: number) {
  return getDb().product.findUnique({
    where: { id },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
}
