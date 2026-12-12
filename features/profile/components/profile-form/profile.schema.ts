import z from "zod";

export const ProfileSchema = z.object({
  name: z.string(),
  email: z.string(),
});

export type ProfileValues = z.infer<typeof ProfileSchema>;
