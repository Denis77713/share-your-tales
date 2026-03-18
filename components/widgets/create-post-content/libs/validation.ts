import { z } from 'zod'

export const createPostSchema = z.object({
  title: z.string().min(5, 'Минимум 5 символа'),
  text: z.string().min(40, 'Минимум 40 символа'),
})

export type createPostFormData = z.infer<typeof createPostSchema>
