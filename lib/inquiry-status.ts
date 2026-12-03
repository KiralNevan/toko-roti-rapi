import type { InquiryStatus, InquiryType } from "@/generated/prisma/client";

const FORWARD_ORDER: InquiryStatus[] = [
  "NEW",
  "CONTACTED",
  "QUOTED",
  "CONFIRMED",
  "DONE",
];

export function canTransitionInquiry(
  from: InquiryStatus,
  to: InquiryStatus,
): boolean {
  if (from === to) return false;
  if (to === "CANCELLED") return from !== "DONE" && from !== "CANCELLED";
  if (to === "DONE") return from === "CONFIRMED";
  if (from === "CANCELLED" || from === "DONE") return false;
  return FORWARD_ORDER.indexOf(to) > FORWARD_ORDER.indexOf(from);
}

export function nextInquiryStatuses(from: InquiryStatus): InquiryStatus[] {
  return [...FORWARD_ORDER, "CANCELLED" as const].filter(
    (status) => status !== from && canTransitionInquiry(from, status),
  );
}

export function isStaleInquiry(input: {
  status: InquiryStatus;
  createdAt: Date;
  now?: Date;
}): boolean {
  if (input.status !== "NEW" && input.status !== "CONTACTED") return false;
  const now = input.now ?? new Date();
  const days = (now.getTime() - input.createdAt.getTime()) / 86_400_000;
  return days >= 3;
}

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  NEW: "Baru",
  CONTACTED: "Dihubungi",
  QUOTED: "Ditawar",
  CONFIRMED: "Dikonfirmasi",
  DONE: "Selesai",
  CANCELLED: "Dibatalkan",
};

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  CUSTOM_BOX: "Paket acara",
  RFQ: "RFQ instansi",
  HANTARAN: "Hantaran",
};

export const INQUIRY_STATUS_VARIANTS: Record<
  InquiryStatus,
  "default" | "ready" | "po" | "soldout"
> = {
  NEW: "po",
  CONTACTED: "default",
  QUOTED: "default",
  CONFIRMED: "ready",
  DONE: "ready",
  CANCELLED: "soldout",
};
