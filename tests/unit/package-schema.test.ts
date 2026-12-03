import { describe, expect, it } from "vitest";

import { packageSchema } from "@/lib/validations/package";

const validPackage = {
  name: "Paket Snack Box Standar",
  type: "SNACK_BOX",
  tier: "Standar",
  basePrice: 10_000,
  includesPackaging: true,
  packagingPrice: undefined,
  includesDrink: true,
  drinkPrice: undefined,
  minOrder: 20,
  maxOrderQuantity: undefined,
  leadTimeDays: 2,
  compositionNote: "Isian menyesuaikan ketersediaan.",
  isActive: true,
  sortOrder: 0,
};

describe("packageSchema", () => {
  it("menerima paket valid", () => {
    const result = packageSchema.safeParse(validPackage);
    expect(result.success).toBe(true);
  });

  it("menolak kemasan terpisah tanpa harga", () => {
    const result = packageSchema.safeParse({
      ...validPackage,
      includesPackaging: false,
      packagingPrice: undefined,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some((issue) => issue.path[0] === "packagingPrice"),
      ).toBe(true);
    }
  });

  it("menolak maksimum lebih kecil dari minimum", () => {
    const result = packageSchema.safeParse({
      ...validPackage,
      minOrder: 20,
      maxOrderQuantity: 10,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some(
          (issue) => issue.path[0] === "maxOrderQuantity",
        ),
      ).toBe(true);
    }
  });
});
