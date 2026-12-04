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

const seedSource = readFileSync(
  path.join(process.cwd(), "prisma", "seed.ts"),
  "utf8",
);

const demoSeedSource = readFileSync(
  path.join(process.cwd(), "prisma", "seed-demo.ts"),
  "utf8",
);

describe("seed configuration", () => {
  it("builds base settings from the active brand defaults", () => {
    expect(seedSource).toContain("brand.defaults");
    expect(seedSource).toContain("...brand.defaults");
    expect(seedSource).toContain("siteSetting.upsert");
  });

  it("does not seed catalog or bakery data in the base seed", () => {
    expect(seedSource).not.toMatch(
      /rotirapi|rapi_bakery|AdminRapi1958|Basahan|Kletikan/i,
    );
    expect(seedSource).not.toMatch(
      /prisma\.(category|product|package|gallery|faq)\./,
    );
  });

  it("keeps demo catalog content in the separate demo seed", () => {
    expect(demoSeedSource).toContain("demoCategories");
    expect(demoSeedSource).toContain("demoProducts");
    expect(demoSeedSource).toContain("demoPackages");
    expect(demoSeedSource).toContain("demoGalleries");
    expect(demoSeedSource).toContain("demoFaqs");
  });

  it("validates the example instance config", () => {
    expect(brandConfigSchema.safeParse(tokoRotiRapiBrand).success).toBe(true);
  });

  it("exposes the active brand defaults to the seed", () => {
    expect(brand.defaults.contact.email).toBeTruthy();
    expect(brand.defaults.contact.whatsapp).toMatch(/^\d+$/);
    expect(brand.defaults.legal.entity.length).toBeGreaterThan(0);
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
