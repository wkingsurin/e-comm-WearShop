import z from "zod";

export const stepOneSchema = z.object({
  email: z.string().min(1, "Почта обязательна").email("Неверный формат почты"),
});

export type stepOneValues = z.infer<typeof stepOneSchema>;
