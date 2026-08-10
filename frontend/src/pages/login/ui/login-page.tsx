import { Link, useLocation, useNavigate } from 'react-router-dom'

import { paths } from '@/app/router/paths'
import { LoginForm } from '@/features/auth/login/ui/login-form'
import { Card, CardContent, Logo } from '@/shared/ui'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? paths.home

  return (
    <div className="mx-auto max-w-sm space-y-6 py-6 animate-fade-in-up">
      <div className="flex flex-col items-center gap-3 text-center">
        <Logo />
        <div>
          <h1 className="text-xl font-bold tracking-tight">Bem-vindo de volta</h1>
          <p className="text-sm text-muted-foreground">
            Entre para acompanhar seus pedidos e finalizar a compra.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-5">
          <LoginForm onSuccess={() => navigate(from, { replace: true })} />
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Ainda não tem conta?{' '}
        <Link to={paths.signup} className="font-semibold text-primary hover:underline">
          Criar cadastro
        </Link>
      </p>
    </div>
  )
}
