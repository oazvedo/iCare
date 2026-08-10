import { z } from 'zod'

export const registerSchema = z
  .object({
    name: z.string().min(1, 'Informe seu nome').max(120, 'Nome muito longo'),
    email: z.string().min(1, 'Informe seu e-mail').email('E-mail inválido'),
    password: z.string().min(6, 'A senha deve ter ao menos 6 caracteres').max(72),
    confirmPassword: z.string().min(6).max(72),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não conferem',
    path: ['confirmPassword'],
  })

export type RegisterFormValues = z.infer<typeof registerSchema>
