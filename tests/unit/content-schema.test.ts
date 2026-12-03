import { describe, expect, it } from "vitest";

import { faqSchema } from "@/lib/validations/faq";
import { gallerySchema } from "@/lib/validations/gallery";

const validGallery = {
  title: "Tampahan Getuk Komplit",
  category: "TAMPAHAN",
  caption: "Getuk, wajik, lapis, dan jajan pasar.",
  priceMin: 125_000,
  priceMax: 415_000,
  isSeasonal: false,
  isActive: true,
  sortOrder: 0,
};

describe("gallerySchema", () => {
  it("menerima item galeri valid", () => {
    expect(gallerySchema.safeParse(validGallery).success).toBe(true);
  });

  it("menolak harga maksimal lebih kecil dari minimal", () => {
    const result = gallerySchema.safeParse({
      ...validGallery,
      priceMin: 400_000,
      priceMax: 100_000,
    });
    expect(result.success).toBe(false);
  });

  it("menolak harga maksimal tanpa harga minimal", () => {
    const result = gallerySchema.safeParse({
      ...validGallery,
      priceMin: undefined,
      priceMax: 100_000,
    });
    expect(result.success).toBe(false);
  });
});

describe("faqSchema", () => {
  it("menerima FAQ valid", () => {
    const result = faqSchema.safeParse({
      question: "Berapa minimal pesanan snack box?",
      answer: "Minimal 20 dus untuk paket standar.",
      category: "Pemesanan",
      sortOrder: 1,
      isActive: true,
    });
    expect(result.success).toBe(true);
  });

  it("menolak jawaban kosong", () => {
    const result = faqSchema.safeParse({
      question: "Berapa minimal pesanan?",
      answer: "",
      category: "",
      sortOrder: 1,
      isActive: true,
    });
    expect(result.success).toBe(false);
  });
});
