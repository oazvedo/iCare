import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button, FormField, Input } from '@/shared/ui'

import { loginSchema, type LoginFormValues } from '../model/schema'
import { useLogin } from '../model/use-login'

export function LoginForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const login = useLogin(onSuccess)

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((values) => login.mutate(values))}
      noValidate
    >
      <FormField label="E-mail" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="voce@email.com"
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField
        label="Senha"
        htmlFor="password"
        error={errors.password?.message}
        hint="No modo demo, qualquer senha com 6+ caracteres funciona."
      >
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••"
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      {login.isError && (
        <p className="text-sm font-medium text-destructive">
          Não foi possível entrar. Confira seus dados e tente novamente.
        </p>
      )}

      <Button type="submit" size="lg" block loading={login.isPending}>
        Entrar
      </Button>
    </form>
  )
}
