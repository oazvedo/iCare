import { z } from 'zod'

export const checkoutSchema = z.object({
  zipCode: z
    .string()
    .min(1, 'Informe o CEP')
    .regex(/^\d{5}-?\d{3}$/, 'CEP inválido (00000-000)'),
  street: z.string().min(3, 'Informe a rua'),
  number: z.string().min(1, 'Informe o número'),
  complement: z.string().optional(),
  district: z.string().min(2, 'Informe o bairro'),
  city: z.string().min(2, 'Informe a cidade'),
  state: z.string().length(2, 'UF com 2 letras'),
  paymentMethod: z.enum(['pix', 'credito', 'debito', 'dinheiro']),
  prescriptionFileName: z.string().optional(),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
