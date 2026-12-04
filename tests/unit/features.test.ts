import { describe, expect, it } from "vitest";

import { resolveFeatures, inboxEnabled } from "@/lib/features";
import { publicNavigation } from "@/lib/navigation";

const base = {
  events: false,
  b2b: false,
  priceList: false,
  gallery: false,
  faq: false,
  seasonal: false,
};

describe("resolveFeatures", () => {
  it("uses config defaults", () => {
    expect(resolveFeatures(base, {}).events).toBe(false);
  });

  it("allows env overrides", () => {
    expect(resolveFeatures(base, { FEATURE_EVENTS: "true" }).events).toBe(true);
    expect(
      resolveFeatures({ ...base, events: true }, { FEATURE_EVENTS: "false" })
        .events,
    ).toBe(false);
  });

  it("enables inbox when events or b2b is active", () => {
    expect(inboxEnabled({ ...base, events: true })).toBe(true);
    expect(inboxEnabled({ ...base, b2b: true })).toBe(true);
    expect(inboxEnabled(base)).toBe(false);
  });
});

describe("publicNavigation", () => {
  it("always includes core pages", () => {
    expect(publicNavigation(base).map((item) => item.href)).toEqual([
      "/katalog",
      "/tentang",
    ]);
  });

  it("includes optional pages only when enabled", () => {
    const hrefs = publicNavigation({
      events: true,
      b2b: true,
      priceList: true,
      gallery: true,
      faq: true,
      seasonal: false,
    }).map((item) => item.href);

    expect(hrefs).toContain("/pesan-paket");
    expect(hrefs).toContain("/instansi");
    expect(hrefs).toContain("/daftar-harga");
    expect(hrefs).toContain("/galeri-acara");
    expect(hrefs).toContain("/faq");
  });
});
