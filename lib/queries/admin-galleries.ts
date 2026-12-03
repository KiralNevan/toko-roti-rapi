import { getDb } from "@/lib/db";

export async function getAdminGalleries() {
  return getDb().gallery.findMany({
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getGalleryForEdit(id: number) {
  return getDb().gallery.findUnique({ where: { id } });
}
