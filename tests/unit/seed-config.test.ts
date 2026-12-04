import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { brand } from "@/config/brand";
import { tokoRotiRapiBrand } from "@/config/examples/toko-roti-rapi";
import { brandConfigSchema } from "@/config/types";
import {
  demoCategories,
  demoFaqs,
  demoGalleries,
  demoPackages,
  demoProducts,
} from "@/prisma/seed-demo";

describe("seed configuration", () => {
  it("uses neutral brand defaults for the base seed", () => {
    expect(brand.name).toBe("UMKM Demo");
    expect(brand.defaults.contact.email).toBe("halo@example.com");
    expect(brand.defaults.contact.whatsapp).toBe("6280000000000");
    expect(brand.defaults.legal.entity).toContain("ganti di config");
  });

  it("keeps bakery data out of the base seed", () => {
    const source = readFileSync(
      path.join(process.cwd(), "prisma", "seed.ts"),
      "utf8",
    );

    expect(source).toContain("brand.defaults");
    expect(source).not.toMatch(
      /rotirapi|rapi_bakery|AdminRapi1958|Basahan|Kletikan/i,
    );
    expect(source).not.toContain("prisma.category");
  });

  it("validates the Toko Roti Rapi reference config", () => {
    expect(brandConfigSchema.safeParse(tokoRotiRapiBrand).success).toBe(true);
    expect(tokoRotiRapiBrand.name).toBe("Toko Roti Rapi");
    expect(tokoRotiRapiBrand.establishedYear).toBe(1958);
    expect(tokoRotiRapiBrand.schemaType).toBe("Bakery");
  });

  it("creates the expected generic demo catalog", () => {
    expect(demoCategories.map((category) => category.slug)).toEqual([
      "produk",
      "kemasan",
      "acara",
      "musiman",
    ]);
    expect(demoProducts).toHaveLength(4);

    for (const product of demoProducts) {
      expect(Number.isInteger(product.priceMin)).toBe(true);
      expect(
        product.priceMax === null || Number.isInteger(product.priceMax),
      ).toBe(true);
      expect(product.imageUrl).toMatch(/^\/brand\/hero\/hero-[1-3]\.webp$/);
    }

    expect(demoPackages.map((item) => item.type)).toEqual([
      "SNACK_BOX",
      "NASI_BOX",
    ]);
    expect(demoPackages.every((item) => item.tier === "Contoh")).toBe(true);
    expect(demoGalleries).toHaveLength(2);
    expect(demoFaqs).toHaveLength(2);

    for (const item of demoGalleries) {
      expect(item.imageUrl).toMatch(/^\/brand\/hero\/hero-[1-3]\.webp$/);
    }
  });
});
