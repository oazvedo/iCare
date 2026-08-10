import { Link } from 'react-router-dom'
import { ChevronRight, Clock } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { formatDateTime, formatEta } from '@/shared/lib/format'
import { Badge, Card, Price } from '@/shared/ui'

import { isOpen, statusTone } from '../model/order'
import { ORDER_STATUS_LABEL, type Order } from '../model/types'

export function OrderCard({ order }: { order: Order }) {
  return (
    <Card>
      <Link
        to={paths.order(order.id)}
        className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/50"
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={statusTone(order.status)}>{ORDER_STATUS_LABEL[order.status]}</Badge>
            {isOpen(order) && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" />
                {formatEta(order.etaMinutes)}
              </span>
            )}
          </div>
          <p className="text-sm font-semibold">Pedido {order.code}</p>
          <p className="text-xs text-muted-foreground">
            {formatDateTime(order.createdAt)} · {order.items.length}{' '}
            {order.items.length === 1 ? 'item' : 'itens'}
          </p>
          <Price cents={order.totalCents} size="sm" />
        </div>
        <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
      </Link>
    </Card>
  )
}
