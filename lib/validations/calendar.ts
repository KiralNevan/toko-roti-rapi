import { z } from "zod";

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.string().trim().max(max).optional(),
  );

export const calendarDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid."),
  maxBoxes: z.coerce
    .number()
    .int()
    .min(0, "Kuota tidak boleh negatif.")
    .max(100_000),
  isClosed: z.boolean(),
  cutOffAt: z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Waktu cut-off tidak valid.")
      .refine((value) => {
        const parsed = new Date(`${value}:00+07:00`);
        return (
          !Number.isNaN(parsed.getTime()) &&
          parsed.toISOString().slice(0, 10) === value.slice(0, 10)
        );
      }, "Waktu cut-off tidak valid.")
      .optional(),
  ),
  notes: optionalText(300),
});

export type CalendarDateInput = z.infer<typeof calendarDateSchema>;

export type CalendarActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
