import type {
  InquiryStatus,
  InquiryType,
  Prisma,
} from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

export type InquiryListItem = {
  id: number;
  code: string;
  type: InquiryType;
  status: InquiryStatus;
  customerName: string;
  organization: string | null;
  phone: string;
  eventDate: Date | null;
  quantity: number | null;
  estimatedTotal: number | null;
  createdAt: Date;
};

export type InquiryFilters = {
  status?: InquiryStatus;
  type?: InquiryType;
  q?: string;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
};

export const INQUIRY_PAGE_SIZE = 25;

function buildWhere(filters: InquiryFilters): Prisma.InquiryWhereInput {
  const where: Prisma.InquiryWhereInput = {};

  if (filters.status) where.status = filters.status;
  if (filters.type) where.type = filters.type;
  if (filters.q?.trim()) {
    const q = filters.q.trim();
    where.OR = [
      { code: { contains: q, mode: "insensitive" } },
      { customerName: { contains: q, mode: "insensitive" } },
      { organization: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
    ];
  }
  if (filters.from || filters.to) {
    where.eventDate = {
      ...(filters.from
        ? { gte: new Date(`${filters.from}T00:00:00.000Z`) }
        : {}),
      ...(filters.to ? { lte: new Date(`${filters.to}T00:00:00.000Z`) } : {}),
    };
  }

  return where;
}

export async function getInquiries(filters: InquiryFilters): Promise<{
  items: InquiryListItem[];
  total: number;
  page: number;
  pageCount: number;
}> {
  const db = getDb();
  const pageSize = filters.pageSize ?? INQUIRY_PAGE_SIZE;
  const where = buildWhere(filters);
  const page = Math.max(1, Math.floor(filters.page ?? 1));

  const [items, total] = await Promise.all([
    db.inquiry.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        code: true,
        type: true,
        status: true,
        customerName: true,
        organization: true,
        phone: true,
        eventDate: true,
        quantity: true,
        estimatedTotal: true,
        createdAt: true,
      },
    }),
    db.inquiry.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getInquiryById(id: number) {
  return getDb().inquiry.findUnique({ where: { id } });
}

export async function getInquiryAudit(entityId: string) {
  return getDb().auditLog.findMany({
    where: { entity: "Inquiry", entityId },
    orderBy: { createdAt: "desc" },
    take: 30,
  });
}

export async function getInquirySummary() {
  const db = getDb();
  const [newCount, activeCount, rfqCount, total] = await Promise.all([
    db.inquiry.count({ where: { status: "NEW" } }),
    db.inquiry.count({
      where: { status: { in: ["NEW", "CONTACTED", "QUOTED", "CONFIRMED"] } },
    }),
    db.inquiry.count({ where: { type: "RFQ" } }),
    db.inquiry.count(),
  ]);
  return { newCount, activeCount, rfqCount, total };
}

export async function getInquiriesForExport(
  filters: InquiryFilters,
  limit = 5000,
) {
  return getDb().inquiry.findMany({
    where: buildWhere(filters),
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      code: true,
      type: true,
      status: true,
      customerName: true,
      organization: true,
      phone: true,
      email: true,
      eventDate: true,
      quantity: true,
      estimatedTotal: true,
      createdAt: true,
    },
  });
}
