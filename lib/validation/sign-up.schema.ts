import { z } from "zod";

export const signUpSchema = z
  .object({
    email: z.string().email("Неверный формат почты"),
    password: z.string().min(8, "Пароль должен содержать не менее 8 символов"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Пароль не верный",
  });

export type signUpSchema = z.infer<typeof signUpSchema>;
