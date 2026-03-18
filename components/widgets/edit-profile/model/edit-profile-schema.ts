import { GenderType } from '@shared/api/graphql/generated'
import z from 'zod'

const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/

export const userSchema = z.object({
  birthDate: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true
        return dateRegex.test(val)
      },
      {
        message:
          'Дата должна быть в формате ДД.ММ.ГГГГ (например, 12.12.2024)',
      },
    ),
  avatarUrl: z.string().optional(),
  country: z.string().optional(),
  email: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true
        return z.string().email().safeParse(val).success
      },
      { message: 'Некорректный email' },
    ),
  firstName: z.string().optional(),
  gender: z.enum([GenderType.Female, GenderType.Male]).optional(),
  lastName: z.string().optional(),
  middleName: z.string().optional(),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true
        const digits = val.replace(/\D/g, '')
        return digits.length === 10
      },
      { message: 'Должно быть ровно 10 цифр' },
    ),
})

export type userFormData = z.infer<typeof userSchema>
