import { z } from "zod";

export const inquirySchema = z
  .object({
    clientToken: z.uuid(),
    packageId: z.coerce.number().int().positive(),
    quantity: z.coerce.number().int().min(1).max(10_000),
    eventDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid.")
      .refine((value) => {
        const date = new Date(`${value}T00:00:00.000Z`);
        return (
          !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
        );
      }, "Tanggal tidak valid."),
    eventTime: z
      .string()
      .regex(/^\d{2}:\d{2}$/, "Jam tidak valid.")
      .refine(
        (value) => value >= "06:00" && value <= "21:00",
        "Jam harus antara 06.00 dan 21.00.",
      ),
    method: z.enum(["PICKUP", "DELIVERY"]),
    address: z.string().trim().max(300).optional(),
    customerName: z.string().trim().min(2).max(100),
    phone: z
      .string()
      .trim()
      .regex(/^(\+?62|0)8[1-9][0-9]{6,11}$/, "Nomor WhatsApp tidak valid."),
    preference: z.enum(["MANIS", "GURIH", "SEIMBANG"]),
    withDrink: z.boolean(),
    notes: z.string().trim().max(500).optional(),
    consent: z.literal(true),
    website: z.string().max(0).optional(),
  })
  .refine(
    (data) =>
      data.method !== "DELIVERY" ||
      (data.address !== undefined && data.address.length >= 5),
    {
      message: "Alamat wajib diisi untuk pengiriman.",
      path: ["address"],
    },
  );

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryActionState = {
  ok?: boolean;
  message?: string;
  code?: string;
  waUrl?: string;
  fieldErrors?: Record<string, string>;
};
