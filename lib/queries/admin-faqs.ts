import { getDb } from "@/lib/db";

export async function getAdminFaqs() {
  return getDb().faq.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
}

export async function getFaqForEdit(id: number) {
  return getDb().faq.findUnique({ where: { id } });
}
