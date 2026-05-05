import { z } from "zod"

export const RegisterSchema = z.object({
  name: z
    .string()
    .min(3, "Le nom d'utilisateur doit comporter au moins 3 caractères"),
  email: z.string().email("L'adresse e-mail n'est pas valide"),
  password: z
    .string()
    .min(6, "Le mot de passe doit comporter au moins 6 caractères"),
})

export const LoginSchema = z.object({
  email: z.string().email("L'adresse e-mail n'est pas valide"),
  password: z
    .string()
    .min(6, "Le mot de passe doit comporter au moins 6 caractères"),
})

export const UpdateSchema = z.object({
  name: z
    .string()
    .min(3, "Le nom d'utilisateur doit comporter au moins 3 caractères")
    .optional(),
  email: z.string().email("L'adresse e-mail n'est pas valide").optional(),
})

export const RegisterFormInputSchema = RegisterSchema.pick({
  name: true,
  email: true,
  password: true,
})

export type RegisterFormData = z.infer<typeof RegisterSchema>
export type RegisterFormInput = z.infer<typeof RegisterFormInputSchema>
export type LoginFormData = z.infer<typeof LoginSchema>
export type UpdateFormData = z.infer<typeof UpdateSchema>
