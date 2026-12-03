import { z } from "zod";

const optionalInt = (min = 0) =>
  z.preprocess((value) => {
    if (value === "" || value === null || value === undefined) return undefined;
    return Number(value);
  }, z.number().int().min(min).optional());

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.string().trim().max(max).optional(),
  );

export const productSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    categoryId: z.coerce.number().int().positive(),
    description: optionalText(600),
    priceMin: z.coerce.number().int().min(0),
    priceMax: optionalInt(0),
    priceNote: optionalText(120),
    unit: z.string().trim().min(1).max(20),
    minOrder: z.coerce.number().int().min(1),
    leadTimeDays: z.coerce.number().int().min(0),
    taxStatus: z.enum(["BEBAS_PPN", "PPN", "PPH", "PAJAK_DAERAH"]),
    orderType: z.enum(["READY", "PO"]),
    isAvailable: z.boolean(),
    isFeatured: z.boolean(),
    sortOrder: z.coerce.number().int(),
  })
  .refine(
    (data) => data.priceMax === undefined || data.priceMax >= data.priceMin,
    {
      message:
        "Harga maksimal harus lebih besar atau sama dengan harga minimal.",
      path: ["priceMax"],
    },
  );

export type ProductInput = z.infer<typeof productSchema>;

export type ProductActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
