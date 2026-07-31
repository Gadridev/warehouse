import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  sku: z.string().min(2, "Le SKU doit contenir au moins 2 caractères"),
  description: z.string().optional(),
  category: z.string().min(1, "La catégorie est obligatoire"), // ObjectId كـ string
  price: z.coerce.number().min(0, "Le prix ne peut pas être négatif"),
  quantity: z.coerce.number().int().min(0, "La quantité ne peut pas être négative"),
});

export type ProductInput = z.infer<typeof productSchema>;