import { NavLink } from 'react-router-dom'
import { Home, PackageSearch, Receipt, ShoppingBag, UserRound } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { useCartTotals } from '@/entities/cart'
import { cn } from '@/shared/lib/utils'

const TABS = [
  { to: paths.home, label: 'Início', icon: Home },
  { to: paths.catalog, label: 'Catálogo', icon: PackageSearch },
  { to: paths.cart, label: 'Carrinho', icon: ShoppingBag, badge: true },
  { to: paths.orders, label: 'Pedidos', icon: Receipt },
  { to: paths.profile, label: 'Perfil', icon: UserRound },
]

/**
 * Navegação mobile — some no desktop, onde o header assume.
 *
 * Não usa `position: fixed`: é o último filho da casca de altura fixa
 * (ver AppShell), então fica ancorado no rodapé do viewport de verdade.
 */
export function BottomNav() {
  const { itemCount } = useCartTotals()

  return (
    <nav className="safe-bottom z-40 shrink-0 border-t border-border bg-background pt-1.5 md:hidden">
      <ul className="mx-auto flex max-w-lg">
        {TABS.map(({ to, label, icon: Icon, badge }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={to === paths.home}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 text-[11px] font-semibold transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'relative grid h-7 w-12 place-items-center rounded-full transition-colors',
                      isActive && 'bg-primary-soft',
                    )}
                  >
                    <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} />
                    {badge && itemCount > 0 && (
                      <span className="absolute right-1.5 top-0 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold tabular-nums text-primary-foreground ring-2 ring-background">
                        {itemCount}
                      </span>
                    )}
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
