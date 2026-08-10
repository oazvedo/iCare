import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button, FormField, Input } from '@/shared/ui'

import { registerSchema, type RegisterFormValues } from '../model/schema'
import { useRegister } from '../model/use-register'

export function RegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  })

  const signup = useRegister(onSuccess)

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((values) => signup.mutate(values))}
      noValidate
    >
      <FormField label="Nome completo" htmlFor="name" error={errors.name?.message}>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="João Silva"
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
      </FormField>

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

      <FormField label="Senha" htmlFor="password" error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="••••••"
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      <FormField
        label="Confirmar senha"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="••••••"
          aria-invalid={Boolean(errors.confirmPassword)}
          {...register('confirmPassword')}
        />
      </FormField>

      {signup.isError && (
        <p className="text-sm font-medium text-destructive">
          {signup.error?.message || 'Não foi possível criar a conta. Tente novamente.'}
        </p>
      )}

      <Button type="submit" size="lg" block loading={signup.isPending}>
        Criar conta
      </Button>
    </form>
  )
}
