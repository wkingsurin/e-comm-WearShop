import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Неверный формат почты"),
  password: z.string().min(8, "Пароль должен содержать не менее 8 символов"),
});

export type signInSchema = z.infer<typeof signInSchema>;
