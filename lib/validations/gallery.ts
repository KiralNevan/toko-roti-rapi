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

export const gallerySchema = z
  .object({
    title: z.string().trim().min(2).max(120),
    category: z.enum(["TAMPAHAN", "HANTARAN", "PARCEL"]),
    caption: optionalText(300),
    priceMin: optionalInt(0),
    priceMax: optionalInt(0),
    isSeasonal: z.boolean(),
    isActive: z.boolean(),
    sortOrder: z.coerce.number().int(),
  })
  .superRefine((data, ctx) => {
    if (data.priceMax !== undefined && data.priceMin === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["priceMin"],
        message: "Isi harga minimal jika mengisi harga maksimal.",
      });
    }

    if (
      data.priceMin !== undefined &&
      data.priceMax !== undefined &&
      data.priceMax < data.priceMin
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["priceMax"],
        message: "Harga maksimal tidak boleh lebih kecil dari harga minimal.",
      });
    }
  });

export type GalleryActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
