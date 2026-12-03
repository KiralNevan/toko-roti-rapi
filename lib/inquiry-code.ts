import { randomInt } from "node:crypto";

import { jakartaDateString } from "@/lib/date";

const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

export function generateInquiryCode(now = new Date()): string {
  const date = jakartaDateString(now).replaceAll("-", "");
  const suffix = Array.from({ length: 4 }, () =>
    CROCKFORD.charAt(randomInt(0, CROCKFORD.length)),
  ).join("");
  return `RR-${date}-${suffix}`;
}
