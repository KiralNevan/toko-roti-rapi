import { getDb } from "@/lib/db";

export async function getAdminCategories() {
  return getDb().category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { products: true } },
    },
  });
}
