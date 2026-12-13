import { Link, useNavigate } from "react-router-dom";
import { Button, Input, message } from "antd";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLanguage } from "@/context/LanguageContext";
import { getRole, getUser, loginUser, saveSession } from "@/features/auth/services/auth";
import { createLoginSchema, type LoginValues } from "@/features/auth/schema/authSchema";
import { useEffect } from "react";

export function Login() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(createLoginSchema(t.auth)),
  });

  const redirectByRole = () => {
    const userRole = getRole();

    const routes: Record<string, string> = {
      ADMIN: "/admin",
      USER: "/",
    };

    navigate( userRole ? routes[userRole] : "/", {
      replace: true,
    });
  };

  useEffect(() => {
    const isLoggedIn = getUser();
    if (isLoggedIn) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onSubmit = async (data: LoginValues) => {
    try {
      const response = await loginUser(data);
      saveSession(response);
      redirectByRole();
    } catch {
      message.error(t.auth.loginError);
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-16">
      <div className="text-center">
        <Link to="/" className="text-2xl font-bold  tracking-tight">
          {t.brand.name}
        </Link>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">
          {t.auth.loginTitle}
        </h1>
        <p className="mt-2 text-sm text-neutral-600">{t.auth.loginSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="text-sm font-medium">
            {t.auth.email}
          </label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="login-email"
                size="large"
                type="email"
                placeholder={t.auth.emailPlaceholder}
                status={errors.email ? "error" : undefined}
              />
            )}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="text-sm font-medium">
              {t.auth.password}
            </label>
            <span className="text-xs text-neutral-500">
              {t.auth.forgotPassword}
            </span>
          </div>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                id="login-password"
                size="large"
                placeholder={t.auth.passwordPlaceholder}
                status={errors.password ? "error" : undefined}
              />
            )}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={isSubmitting}
          className="!bg-brand hover:!bg-brand/90"
        >
          {t.auth.loginButton}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-neutral-600">
        {t.auth.noAccount}{" "}
        <Link
          to="/signup"
          className="font-medium text-brand underline underline-offset-4"
        >
          {t.auth.signUp}
        </Link>
      </p>
    </section>
  );
}
