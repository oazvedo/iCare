import { Link, useNavigate } from 'react-router-dom'

import { paths } from '@/app/router/paths'
import { RegisterForm } from '@/features/auth/register/ui/register-form'
import { Card, CardContent, Logo } from '@/shared/ui'

export function SignupPage() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-sm space-y-6 py-6 animate-fade-in-up">
      <div className="flex flex-col items-center gap-3 text-center">
        <Logo />
        <div>
          <h1 className="text-xl font-bold tracking-tight">Criar conta</h1>
          <p className="text-sm text-muted-foreground">
            Cadastre-se para acompanhar seus pedidos e finalizar compras.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-5">
          <RegisterForm onSuccess={() => navigate(paths.home, { replace: true })} />
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Já tem conta?{' '}
        <Link to={paths.login} className="font-semibold text-primary hover:underline">
          Entrar aqui
        </Link>
      </p>
    </div>
  )
}
