import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from 'antd'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/context/LanguageContext'
import { getUser, registerUser } from '@/features/auth/services/auth'
import { createSignUpSchema, type SignUpValues } from '@/features/auth/schema/authSchema'

export function SignUp() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(createSignUpSchema(t.auth)),
  })

  // Don't navigate during render — useEffect instead
  useEffect(() => {
    if (getUser()) {
      navigate('/', { replace: true })
    }
  }, [navigate])

  const onSubmit = async (data: SignUpValues) => {
    setServerError(null)

    try {
      const { confirmPassword: _, ...payload } = data
      await registerUser(payload)
      navigate('/login')
    } catch (error) {
      if (error instanceof Error && error.message === 'EMAIL_EXISTS') {
        setServerError(t.auth.emailExists)
        return
      }
      setServerError(t.auth.signUpError)
    }
  }

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-16">
      <div className="text-center">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          {t.brand.name}
        </Link>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">
          {t.auth.signUpTitle}
        </h1>
        <p className="mt-2 text-sm text-neutral-600">{t.auth.signUpSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="signup-name" className="text-sm font-medium">
            {t.auth.name}
          </label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="signup-name"
                size="large"
                placeholder={t.auth.namePlaceholder}
                status={errors.name ? 'error' : undefined}
              />
            )}
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="signup-email" className="text-sm font-medium">
            {t.auth.email}
          </label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="signup-email"
                size="large"
                type="email"
                placeholder={t.auth.emailPlaceholder}
                status={errors.email ? 'error' : undefined}
              />
            )}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="signup-password" className="text-sm font-medium">
            {t.auth.password}
          </label>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                id="signup-password"
                size="large"
                placeholder={t.auth.passwordPlaceholder}
                status={errors.password ? 'error' : undefined}
              />
            )}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="signup-confirm-password" className="text-sm font-medium">
            {t.auth.confirmPassword}
          </label>
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                id="signup-confirm-password"
                size="large"
                placeholder={t.auth.confirmPasswordPlaceholder}
                status={errors.confirmPassword ? 'error' : undefined}
              />
            )}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {serverError && <p className="text-sm text-red-500">{serverError}</p>}

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={isSubmitting}
          className="!bg-brand hover:!bg-brand/90"
        >
          {isSubmitting ? t.auth.signUpLoading : t.auth.signUpButton}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-neutral-600">
        {t.auth.hasAccount}{' '}
        <Link
          to="/login"
          className="font-medium text-brand underline underline-offset-4"
        >
          {t.auth.loginButton}
        </Link>
      </p>
    </section>
  )
}
