import z from "zod";

export const stepTwoSchema = z.object({
  email: z.string().email(),
  code: z
    .string()
    .length(6, "Код должен быть 6 значиным")
    .regex(/^\d+$/, "Допустимы только цифры"),
});

export type stepTwoValues = z.infer<typeof stepTwoSchema>;
