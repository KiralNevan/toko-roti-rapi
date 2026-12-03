import { z } from "zod";

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.string().trim().max(max).optional(),
  );

export const faqSchema = z.object({
  question: z.string().trim().min(3).max(200),
  answer: z.string().trim().min(3).max(2000),
  category: optionalText(50),
  sortOrder: z.coerce.number().int(),
  isActive: z.boolean(),
});

export type FaqActionState = {
  message?: string;
  fieldErrors?: Record<string, string>;
};
