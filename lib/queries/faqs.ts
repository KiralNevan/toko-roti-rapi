import { cacheTag } from "next/cache";

import { getDb } from "@/lib/db";

export type PublicFaq = {
  id: number;
  question: string;
  answer: string;
  category: string | null;
  sortOrder: number;
};

export async function getPublicFaqs(): Promise<PublicFaq[]> {
  "use cache";
  cacheTag("faqs");

  return getDb()
    .faq.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: {
        id: true,
        question: true,
        answer: true,
        category: true,
        sortOrder: true,
      },
    })
    .catch(() => []);
}
