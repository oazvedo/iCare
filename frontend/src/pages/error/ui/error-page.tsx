import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { Button, EmptyState, Logo } from '@/shared/ui'

/** Fronteira de erro das rotas: evita a tela branca de stack trace. */
export function ErrorPage() {
  const error = useRouteError()

  const description = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Erro inesperado.'

  return (
    <div className="container flex min-h-dvh flex-col items-center justify-center gap-6 py-10">
      <Logo />
      <EmptyState
        icon={TriangleAlert}
        title="Algo saiu do lugar"
        description={description}
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.location.reload()}>
              Tentar de novo
            </Button>
            <Button asChild>
              <Link to={paths.home}>Ir para o início</Link>
            </Button>
          </div>
        }
      />
    </div>
  )
}
