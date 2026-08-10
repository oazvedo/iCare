import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Clock, FileCheck2, MapPin } from 'lucide-react'

import { paths } from '@/app/router/paths'
import {
  ORDER_STATUS_LABEL,
  PAYMENT_METHOD_LABEL,
  isOpen,
  progress,
  statusTone,
  useOrder,
} from '@/entities/order'
import { formatDateTime, formatEta, formatMoney } from '@/shared/lib/format'
import { Badge, Button, Card, CardContent, Separator, Skeleton } from '@/shared/ui'

export function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { data: order, isLoading } = useOrder(id)

  if (isLoading) return <Skeleton className="h-72 rounded-lg" />

  if (!order) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-lg font-semibold">Pedido não encontrado</p>
        <Button asChild variant="outline">
          <Link to={paths.orders}>Ver meus pedidos</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 animate-fade-in-up">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link to={paths.orders}>
          <ChevronLeft />
          Meus pedidos
        </Link>
      </Button>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight">Pedido {order.code}</h1>
              <p className="text-xs text-muted-foreground">{formatDateTime(order.createdAt)}</p>
            </div>
            <Badge tone={statusTone(order.status)} className="shrink-0">
              {ORDER_STATUS_LABEL[order.status]}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                style={{ width: `${Math.round(progress(order) * 100)}%` }}
              />
            </div>
            {isOpen(order) && (
              <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="size-4" />
                Chega em aproximadamente {formatEta(order.etaMinutes)}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <h2 className="font-semibold">Itens</h2>
          <Separator />
          <ul className="space-y-2 text-sm">
            {order.items.map((item) => (
              <li key={item.medicineId} className="flex justify-between gap-4">
                <span className="min-w-0 truncate">
                  {item.quantity}× {item.name}
                </span>
                <span className="shrink-0 font-medium">
                  {formatMoney(item.unitPriceCents * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <Separator />

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatMoney(order.subtotalCents)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Entrega</span>
              <span>
                {order.deliveryFeeCents === 0 ? 'Grátis' : formatMoney(order.deliveryFeeCents)}
              </span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatMoney(order.totalCents)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5 text-sm">
          <h2 className="font-semibold">Entrega e pagamento</h2>
          <Separator />
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>
              {order.address.street}, {order.address.number}
              {order.address.complement ? ` — ${order.address.complement}` : ''}
              <br />
              <span className="text-muted-foreground">
                {order.address.district} · {order.address.city}/{order.address.state} ·{' '}
                {order.address.zipCode}
              </span>
            </span>
          </p>
          <p className="text-muted-foreground">
            Pagamento: {PAYMENT_METHOD_LABEL[order.paymentMethod]}
          </p>
          {order.prescriptionFileName && (
            <p className="flex items-start gap-2 text-success">
              <FileCheck2 className="mt-0.5 size-4 shrink-0" />
              <span className="min-w-0 break-all">
                Receita anexada: {order.prescriptionFileName}
              </span>
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
