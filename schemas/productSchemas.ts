import { z } from "zod"

export const CreateProductSchema = z.object({
  name: z
    .string()
    .min(3, "Le nom du produit doit comporter au moins 3 caractères"),
  description: z.string().optional(),
  price: z.number(),
  image: z.string().optional(),
  categoryId: z.number(),
})

export const UpdateProductSchema = z.object({
  name: z
    .string()
    .min(3, "Le nom du produit doit comporter au moins 3 caractères")
    .optional(),
  description: z.string().optional(),
  price: z.number().optional(),
  image: z.string().optional(),
  categoryId: z.number().optional(),
})

export type CreateProductInput = z.infer<typeof CreateProductSchema>
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>