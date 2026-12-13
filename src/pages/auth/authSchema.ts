import { z } from 'zod'
import type { Messages } from '@/assets/i18n/en'

type AuthMessages = Messages['auth']

const PASSWORD_STRENGTH_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/

function strongPasswordSchema(t: AuthMessages) {
  return z
    .string()
    .min(1, t.passwordRequired)
    .min(6, t.passwordMin)
    .regex(PASSWORD_STRENGTH_REGEX, t.passwordStrength)
}

export function createLoginSchema(t: AuthMessages) {
  return z.object({
    email: z
      .string()
      .min(1, t.emailRequired)
      .pipe(z.email(t.emailInvalid)),
    // Login only checks that a password was entered (existing accounts may be older)
    password: z.string().min(1, t.passwordRequired),
  })
}

export function createSignUpSchema(t: AuthMessages) {
  return z
    .object({
      name: z.string().min(2, t.nameRequired),
      email: z
        .string()
        .min(1, t.emailRequired)
        .pipe(z.email(t.emailInvalid)),
      password: strongPasswordSchema(t),
      confirmPassword: z.string().min(1, t.confirmPasswordRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t.passwordsMismatch,
      path: ['confirmPassword'],
    })
}

export type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>
export type SignUpValues = z.infer<ReturnType<typeof createSignUpSchema>>
