import { z } from "zod";

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.string().trim().max(max).optional(),
  );

export const rfqSchema = z.object({
  clientToken: z.uuid(),
  organization: z.string().trim().min(2, "Nama instansi wajib diisi.").max(120),
  picName: z.string().trim().min(2, "Nama PIC wajib diisi.").max(100),
  position: optionalText(100),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?62|0)8[1-9][0-9]{6,11}$/, "Nomor WhatsApp tidak valid."),
  email: z.union([z.literal(""), z.email("Email tidak valid."), z.undefined()]),
  needType: z.enum(["SNACK_BOX", "NASI_BOX", "TAMPAHAN", "LAINNYA"]),
  quantity: z.coerce.number().int().min(1, "Jumlah minimal 1.").max(100_000),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid."),
  budget: z.preprocess((value) => {
    if (value === "" || value === null || value === undefined) return undefined;
    return Number(value);
  }, z.number().int().min(0).max(100_000_000_000).optional()),
  notes: optionalText(1000),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export type RfqInput = z.infer<typeof rfqSchema>;

export type RfqActionState = {
  ok?: boolean;
  message?: string;
  code?: string;
  waUrl?: string;
  fieldErrors?: Record<string, string>;
};
