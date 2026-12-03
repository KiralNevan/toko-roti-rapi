import { cacheTag } from "next/cache";

import { getDb } from "@/lib/db";

export type PackageOption = {
  id: number;
  type: "SNACK_BOX" | "NASI_BOX" | "TAMPAHAN";
  tier: string;
  name: string;
  basePrice: number;
  includesPackaging: boolean;
  packagingPrice: number | null;
  includesDrink: boolean;
  drinkPrice: number | null;
  minOrder: number;
  maxOrderQuantity: number | null;
  leadTimeDays: number;
  compositionNote: string | null;
};

export async function getActivePackages(): Promise<PackageOption[]> {
  "use cache";
  cacheTag("packages");

  try {
    const packages = await getDb().packageTemplate.findMany({
      where: { isActive: true },
      orderBy: [{ type: "asc" }, { sortOrder: "asc" }, { tier: "asc" }],
      select: {
        id: true,
        type: true,
        tier: true,
        name: true,
        basePrice: true,
        includesPackaging: true,
        packagingPrice: true,
        includesDrink: true,
        drinkPrice: true,
        minOrder: true,
        maxOrderQuantity: true,
        leadTimeDays: true,
        compositionNote: true,
      },
    });
    return packages;
  } catch {
    return [];
  }
}
