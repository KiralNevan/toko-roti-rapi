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

export const packageSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    type: z.enum(["SNACK_BOX", "NASI_BOX", "TAMPAHAN"]),
    tier: z.string().trim().min(1).max(50),
    basePrice: z.coerce.number().int().min(0),
    includesPackaging: z.boolean(),
    packagingPrice: optionalInt(0),
    includesDrink: z.boolean(),
    drinkPrice: optionalInt(0),
    minOrder: z.coerce.number().int().min(1),
    maxOrderQuantity: optionalInt(1),
    leadTimeDays: z.coerce.number().int().min(0),
    compositionNote: optionalText(500),
    isActive: z.boolean(),
    sortOrder: z.coerce.number().int(),
  })
  .superRefine((data, ctx) => {
    if (!data.includesPackaging && data.packagingPrice === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["packagingPrice"],
        message: "Isi harga kemasan, atau centang 'sudah termasuk kemasan'.",
      });
    }

    if (!data.includesDrink && data.drinkPrice === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["drinkPrice"],
        message: "Isi harga minuman, atau centang 'sudah termasuk minuman'.",
      });
    }

    if (
      data.maxOrderQuantity !== undefined &&
      data.maxOrderQuantity < data.minOrder
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["maxOrderQuantity"],
        message: "Maksimum pesanan tidak boleh lebih kecil dari minimum order.",
      });
    }
  });

export type PackageInput = z.infer<typeof packageSchema>;

export type PackageActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
