import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { Button, EmptyState } from '@/shared/ui'

export function NotFoundPage() {
  return (
    <div className="py-10">
      <EmptyState
        icon={Compass}
        title="Página não encontrada"
        description="O endereço acessado não existe ou foi movido."
        action={
          <Button asChild>
            <Link to={paths.home}>Voltar ao início</Link>
          </Button>
        }
      />
    </div>
  )
}
