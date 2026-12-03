import { getDb } from "@/lib/db";

export async function getAdminPackages() {
  return getDb().packageTemplate.findMany({
    orderBy: [{ type: "asc" }, { sortOrder: "asc" }, { tier: "asc" }],
  });
}

export async function getPackageForEdit(id: number) {
  return getDb().packageTemplate.findUnique({ where: { id } });
}
