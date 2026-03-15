import { GenderType } from '@shared/api/graphql/generated'
import z from 'zod'

export const userSchema = z.object({
  birthDate: z.string().optional(),
  avatarUrl: z.string().optional(),
  country: z.string().optional(),
  email: z.string().optional(),
  firstName: z.string().optional(),
  gender: z.enum([GenderType.Female, GenderType.Male]).optional(),
  lastName: z.string().optional(),
  middleName: z.string().optional(),
  phone: z.string().optional(),
})

export type userFormData = z.infer<typeof userSchema>
