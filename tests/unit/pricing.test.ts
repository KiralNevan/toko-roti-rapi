import { describe, expect, it } from "vitest";

import { estimatePackage } from "@/lib/pricing";

const base = {
  basePrice: 10_000,
  quantity: 100,
  includesPackaging: true,
  packagingPrice: null,
  includesDrink: true,
  drinkPrice: null,
  withDrink: false,
};

describe("estimatePackage", () => {
  it("menghitung subtotal tanpa add-on", () => {
    const result = estimatePackage(base);
    expect(result.subtotal).toBe(1_000_000);
    expect(result.total).toBe(1_000_000);
    expect(result.unitPrice).toBe(10_000);
  });

  it("menambahkan kemasan dan air minum per dus", () => {
    const result = estimatePackage({
      ...base,
      includesPackaging: false,
      packagingPrice: 1_500,
      includesDrink: false,
      drinkPrice: 2_000,
      withDrink: true,
    });
    expect(result.packagingTotal).toBe(150_000);
    expect(result.drinkTotal).toBe(200_000);
    expect(result.total).toBe(1_350_000);
    expect(result.unitPrice).toBe(13_500);
  });

  it("tidak menagih air bila tidak dipilih", () => {
    const result = estimatePackage({
      ...base,
      includesDrink: false,
      drinkPrice: 2_000,
      withDrink: false,
    });
    expect(result.drinkTotal).toBe(0);
  });

  it("membulatkan jumlah minimum satu dan tidak menghasilkan desimal", () => {
    const result = estimatePackage({ ...base, quantity: 0 });
    expect(result.subtotal).toBe(10_000);
    expect(Number.isInteger(result.total)).toBe(true);
  });
});
