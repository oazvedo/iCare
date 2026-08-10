import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, LogOut, MapPin, Receipt, ShieldCheck, UserRound } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { useSessionStore } from '@/entities/user'
import { Button, Card, CardContent, EmptyState, Separator } from '@/shared/ui'

const MENU = [
  { to: paths.orders, label: 'Meus pedidos', icon: Receipt },
  { to: paths.profile, label: 'Endereços', icon: MapPin },
  { to: paths.profile, label: 'Privacidade e dados', icon: ShieldCheck },
]

export function ProfilePage() {
  const navigate = useNavigate()
  const user = useSessionStore((state) => state.user)
  const signOut = useSessionStore((state) => state.signOut)

  if (!user) {
    return (
      <EmptyState
        icon={UserRound}
        title="Você não está conectado"
        description="Entre para ver seus dados, endereços e pedidos."
        action={
          <Button asChild>
            <Link to={paths.login}>Entrar</Link>
          </Button>
        }
      />
    )
  }

  return (
    <div className="mx-auto max-w-xl space-y-5 animate-fade-in-up">
      <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>

      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <span className="grid size-14 place-items-center rounded-full bg-primary-soft text-lg font-bold text-primary">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <ul>
            {MENU.map(({ to, label, icon: Icon }, index) => (
              <li key={label}>
                {index > 0 && <Separator />}
                <Link
                  to={to}
                  className="flex items-center gap-3 p-4 text-sm font-medium transition-colors hover:bg-muted/60"
                >
                  <Icon className="size-4 text-muted-foreground" />
                  <span className="flex-1">{label}</span>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Button
        variant="outline"
        block
        onClick={() => {
          signOut()
          navigate(paths.home)
        }}
      >
        <LogOut />
        Sair da conta
      </Button>
    </div>
  )
}
