import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  description: z.string().optional(),
});

export type CategoryInput = z.infer<typeof categorySchema>;