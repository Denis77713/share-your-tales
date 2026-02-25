import { z } from 'zod'

export const FormSchema = z.object({
  email: z.string().min(6, 'Минимум 6 символов'),
  password: z.string().min(6, 'Минимум 6 символов'),
})

export type FormData = z.infer<typeof FormSchema>
