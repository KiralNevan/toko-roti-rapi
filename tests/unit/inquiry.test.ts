import { describe, expect, it } from "vitest";

import { generateInquiryCode } from "@/lib/inquiry-code";
import {
  canTransitionInquiry,
  nextInquiryStatuses,
} from "@/lib/inquiry-status";

describe("generateInquiryCode", () => {
  it("memakai format RR-YYYYMMDD-XXXX", () => {
    const code = generateInquiryCode(new Date("2026-12-03T10:00:00+07:00"));
    expect(code).toMatch(/^RR-20261203-[0-9A-HJKMNP-TV-Z]{4}$/);
  });
});

describe("canTransitionInquiry", () => {
  it("mengizinkan maju dan membatalkan", () => {
    expect(canTransitionInquiry("NEW", "CONTACTED")).toBe(true);
    expect(canTransitionInquiry("NEW", "CONFIRMED")).toBe(true);
    expect(canTransitionInquiry("QUOTED", "CANCELLED")).toBe(true);
  });

  it("menolak mundur dan transisi dari status akhir", () => {
    expect(canTransitionInquiry("CONFIRMED", "NEW")).toBe(false);
    expect(canTransitionInquiry("DONE", "CANCELLED")).toBe(false);
    expect(canTransitionInquiry("CANCELLED", "NEW")).toBe(false);
  });

  it("menolak status yang sama", () => {
    expect(canTransitionInquiry("NEW", "NEW")).toBe(false);
  });

  it("tidak menawarkan DONE sebelum CONFIRMED", () => {
    expect(nextInquiryStatuses("QUOTED")).not.toContain("DONE");
    expect(nextInquiryStatuses("CONFIRMED")).toContain("DONE");
  });
});
