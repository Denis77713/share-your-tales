import { z } from 'zod'

export const createPostSchema = z.object({
  title: z.string(),
  text: z.string(),
})

export type createPostFormData = z.infer<typeof createPostSchema>
