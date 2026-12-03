import { describe, expect, it } from "vitest";

import {
  contactSchema,
  hoursSchema,
  linksSchema,
  paymentsSchema,
} from "@/lib/validations/settings";

const day = { open: "06:30", close: "14:30", closed: false };

describe("settings validation", () => {
  it("menerima kontak valid", () => {
    const result = contactSchema.safeParse({
      whatsapp: "6285100604013",
      phone: "0243540560",
      email: "rapi_bakery@yahoo.co.id",
    });
    expect(result.success).toBe(true);
  });

  it("menolak WhatsApp tanpa kode 62", () => {
    const result = contactSchema.safeParse({
      whatsapp: "085100604013",
      phone: "0243540560",
      email: "rapi_bakery@yahoo.co.id",
    });
    expect(result.success).toBe(false);
  });

  it("menolak jam tutup sebelum jam buka", () => {
    const result = hoursSchema.safeParse({
      monday: { open: "14:00", close: "08:00", closed: false },
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
      confirmed: true,
    });
    expect(result.success).toBe(false);
  });

  it("menolak daftar pembayaran kosong", () => {
    expect(paymentsSchema.safeParse([]).success).toBe(false);
  });

  it("menolak URL eksternal tidak valid", () => {
    const result = linksSchema.safeParse({
      grabFood: "bukan-url",
      belaPengadaan: "",
      instagram: "",
      tiktok: "",
      maps: "",
    });
    expect(result.success).toBe(false);
  });
});
