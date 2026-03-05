import { z } from 'zod'

export const SignUpSchema = z
  .object({
    email: z.string().email('Некорректный email'),
    password: z
      .string()
      .min(6, 'Пароль должен содержать минимум 6 символов')
      .regex(
        /[A-Z]/,
        'Пароль должен содержать хотя бы одну заглавную букву',
      )
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        'Пароль должен содержать хотя бы один спецсимвол (!@#$%^&*)',
      ),
    confirmPassword: z.string().min(1, 'Подтвердите пароль'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

export type SignUpFormData = z.infer<typeof SignUpSchema>

export const SignInSchema = z.object({
  email: z.string().email('Некорректный email'),
  password: z
    .string()
    .min(6, 'Пароль должен содержать минимум 6 символов')
    .regex(
      /[A-Z]/,
      'Пароль должен содержать хотя бы одну заглавную букву',
    )
    .regex(
      /[!@#$%^&*(),.?":{}|<>]/,
      'Пароль должен содержать хотя бы один спецсимвол (!@#$%^&*)',
    ),
})

export type SignInFormData = z.infer<typeof SignInSchema>
