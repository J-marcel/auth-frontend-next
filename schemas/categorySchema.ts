import { z } from "zod"

export const CreateBrandSchema = z.object({
    name: z.string().min(3, "Le nom de la marque doit comporter au moins 3 caractères"),
    image: z.string().optional(),
    description: z.string().optional(),
})

export const UpdateBrandSchema = z.object({
    name: z.string().min(3, "Le nom de la marque doit comporter au moins 3 caractères").optional(),
    image: z.string().optional(),
    description: z.string().optional(),
})

export type CreateBrandInput = z.infer<typeof CreateBrandSchema>
export type UpdateBrandInput = z.infer<typeof UpdateBrandSchema>