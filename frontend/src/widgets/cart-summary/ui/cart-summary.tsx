import { PartyPopper, Truck } from 'lucide-react'

import {
  FREE_DELIVERY_THRESHOLD_CENTS,
  missingForFreeDelivery,
  useCartTotals,
} from '@/entities/cart'
import { formatMoney } from '@/shared/lib/format'
import { Card, CardContent, Separator } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

/** Widget: resumo de valores, reutilizado no carrinho e no checkout. */
export function CartSummary({ action }: { action?: React.ReactNode }) {
  const totals = useCartTotals()
  const missing = missingForFreeDelivery(totals.subtotalCents)
  const hasFreeDelivery = missing === 0 && totals.subtotalCents > 0
  const progress = Math.min(100, (totals.subtotalCents / FREE_DELIVERY_THRESHOLD_CENTS) * 100)

  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        {/* Frete grátis: barra de progresso dá um objetivo concreto ao usuário */}
        {totals.subtotalCents > 0 && (
          <div
            className={cn(
              'space-y-2 rounded-md p-3',
              hasFreeDelivery ? 'bg-emerald-50' : 'bg-muted',
            )}
          >
            <p
              className={cn(
                'flex items-start gap-2 text-xs font-medium',
                hasFreeDelivery ? 'text-emerald-800' : 'text-muted-foreground',
              )}
            >
              {hasFreeDelivery ? (
                <>
                  <PartyPopper className="mt-px size-4 shrink-0 text-emerald-600" />
                  {/* O <span> é obrigatório: como filhos diretos de um flex, os nós
                      de texto e o <strong> viravam colunas separadas. */}
                  <span>
                    Você garantiu <strong>frete grátis</strong> neste pedido!
                  </span>
                </>
              ) : (
                <>
                  <Truck className="mt-px size-4 shrink-0" />
                  <span>
                    Faltam <strong className="text-foreground">{formatMoney(missing)}</strong> para
                    o frete grátis.
                  </span>
                </>
              )}
            </p>
            <div className="h-1.5 overflow-hidden rounded-full bg-background">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-500',
                  hasFreeDelivery ? 'bg-emerald-500' : 'bg-primary',
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <Row
            label={`Subtotal (${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'itens'})`}
            value={formatMoney(totals.subtotalCents)}
          />

          {totals.discountCents > 0 && (
            <Row
              label="Economia"
              value={`− ${formatMoney(totals.discountCents)}`}
              valueClassName="text-emerald-700"
            />
          )}

          <Row
            label="Entrega"
            value={totals.deliveryFeeCents === 0 ? 'Grátis' : formatMoney(totals.deliveryFeeCents)}
            valueClassName={totals.deliveryFeeCents === 0 ? 'text-emerald-700' : undefined}
          />
        </div>

        <Separator />

        <div className="flex items-baseline justify-between">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-extrabold tracking-tight tabular-nums">
            {formatMoney(totals.totalCents)}
          </span>
        </div>

        {action}
      </CardContent>
    </Card>
  )
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string
  value: string
  valueClassName?: string
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn('font-semibold tabular-nums', valueClassName)}>{value}</span>
    </div>
  )
}
