import { describe, expect, it } from "vitest";

import { brand } from "@/config/brand";
import { DEFAULT_SETTINGS } from "@/lib/settings";

describe("DEFAULT_SETTINGS", () => {
  it("uses brand defaults", () => {
    expect(DEFAULT_SETTINGS.contact.whatsapp).toBe(
      brand.defaults.contact.whatsapp,
    );
    expect(DEFAULT_SETTINGS.legal.address).toBe(brand.defaults.legal.address);
  });
});
