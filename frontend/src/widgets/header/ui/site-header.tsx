import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, MapPin, ShoppingBag, UserRound } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { useCartTotals } from '@/entities/cart'
import { useSessionStore } from '@/entities/user'
import { Button, Logo } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

const LINKS = [
  { to: paths.home, label: 'Início' },
  { to: paths.catalog, label: 'Catálogo' },
  { to: paths.orders, label: 'Pedidos' },
]

export function SiteHeader() {
  const { itemCount } = useCartTotals()
  const user = useSessionStore((state) => state.user)

  return (
    <header className="z-40 shrink-0 border-b border-border bg-background">
      <div className="container flex h-16 items-center gap-6">
        <Link to={paths.home} aria-label="iCare — início">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === paths.home}
              className={({ isActive }) =>
                cn(
                  'relative rounded-md px-3 py-2 text-sm font-semibold transition-colors',
                  isActive
                    ? 'text-primary after:absolute after:inset-x-3 after:-bottom-[21px] after:h-0.5 after:rounded-full after:bg-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Endereço de entrega: contexto que todo app de delivery mantém à mão */}
          <button
            type="button"
            className="hidden max-w-56 items-center gap-1.5 rounded-full border border-border py-1.5 pl-3 pr-2 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground lg:inline-flex"
          >
            <MapPin className="size-3.5 shrink-0 text-primary" />
            <span className="truncate">Av. Paulista, 1000</span>
            <ChevronDown className="size-3.5 shrink-0" />
          </button>

          <Button
            asChild
            variant={itemCount > 0 ? 'secondary' : 'ghost'}
            size="icon"
            aria-label={`Carrinho com ${itemCount} itens`}
            className="relative"
          >
            <Link to={paths.cart}>
              <ShoppingBag />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold tabular-nums text-primary-foreground ring-2 ring-background">
                  {itemCount}
                </span>
              )}
            </Link>
          </Button>

          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to={user ? paths.profile : paths.login}>
              <UserRound />
              {user ? user.name.split(' ')[0] : 'Entrar'}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
