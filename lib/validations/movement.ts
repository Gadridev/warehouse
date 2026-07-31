import { z } from "zod";

export const movementSchema = z.object({
  productId: z.string().min(1, "Le produit est obligatoire"),
  type: z.enum(["IN", "OUT"], { message: "Le type doit être Entrée ou Sortie" }),
  quantity: z.coerce.number().int().positive("La quantité doit être supérieure à 0"),
  note: z.string().optional(),
});