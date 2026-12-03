import { z } from "zod";

const time = z.string().regex(/^\d{2}:\d{2}$/, "Gunakan format HH:MM.");

const daySchema = z
  .object({
    open: time,
    close: time,
    closed: z.boolean(),
  })
  .refine((data) => data.closed || data.open < data.close, {
    message: "Jam tutup harus setelah jam buka.",
    path: ["close"],
  });

export const hoursSchema = z.object({
  monday: daySchema,
  tuesday: daySchema,
  wednesday: daySchema,
  thursday: daySchema,
  friday: daySchema,
  saturday: daySchema,
  sunday: daySchema,
  confirmed: z.boolean(),
});

export const contactSchema = z.object({
  whatsapp: z
    .string()
    .trim()
    .regex(/^62\d{8,14}$/, "Gunakan format 62… tanpa spasi."),
  phone: z.string().trim().min(5).max(30),
  email: z.union([z.literal(""), z.email("Email tidak valid.")]),
});

const optionalUrl = z.union([z.literal(""), z.url("URL tidak valid.")]);

export const linksSchema = z.object({
  grabFood: optionalUrl,
  belaPengadaan: optionalUrl,
  instagram: optionalUrl,
  tiktok: optionalUrl,
  maps: optionalUrl,
});

export const seasonalSchema = z.object({
  active: z.boolean(),
  label: z.string().trim().min(1).max(60),
  note: z.string().trim().max(200),
});

const optionalInt = z.preprocess((value) => {
  if (value === "" || value === null || value === undefined) return undefined;
  return Number(value);
}, z.number().int().min(0).optional());

export const capacitySchema = z.object({
  defaultMaxBoxes: optionalInt,
  confirmed: z.boolean(),
});

export const legalSchema = z.object({
  entity: z.string().trim().min(2).max(100),
  taxStatus: z.string().trim().max(50),
  address: z.string().trim().min(5).max(200),
});

export const paymentsSchema = z
  .array(z.enum(["CASH", "DEBIT", "QRIS"]))
  .min(1, "Pilih minimal satu metode pembayaran.");

export type SettingsActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
