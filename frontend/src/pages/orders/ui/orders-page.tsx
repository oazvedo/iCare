import { Link } from 'react-router-dom'
import { Receipt } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { OrderCard, useOrders } from '@/entities/order'
import { Button, EmptyState, Skeleton } from '@/shared/ui'

export function OrdersPage() {
  const { data: orders, isLoading } = useOrders()

  return (
    <div className="space-y-5 animate-fade-in-up">
      <h1 className="text-2xl font-bold tracking-tight">Meus pedidos</h1>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-lg" />
          ))}
        </div>
      ) : !orders?.length ? (
        <EmptyState
          icon={Receipt}
          title="Você ainda não fez pedidos"
          description="Quando fizer, o acompanhamento aparece aqui."
          action={
            <Button asChild>
              <Link to={paths.catalog}>Fazer primeiro pedido</Link>
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => (
            <li key={order.id}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
