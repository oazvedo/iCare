import { Link } from 'react-router-dom'
import { FileText, Flame, Zap } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { formatMoney } from '@/shared/lib/format'
import { Card, Price, Rating } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

import {
  discountPercent,
  isAvailable,
  isBestSeller,
  isLowStock,
  unitLabel,
  unitPriceCents,
} from '../model/medicine'
import type { Medicine } from '../model/types'
import { categoryVisual } from './category-visuals'
import { MedicinePackshot } from './medicine-packshot'

interface MedicineCardProps {
  medicine: Medicine
  /** Slot para a feature `add-to-cart` — a entidade não conhece o carrinho. */
  action?: React.ReactNode
}

export function MedicineCard({ medicine, action }: MedicineCardProps) {
  const discount = discountPercent(medicine)
  const available = isAvailable(medicine)
  const visual = categoryVisual(medicine.category)
  const unitPrice = unitPriceCents(medicine)

  return (
    <Card className="group flex h-full flex-col shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-card">
      <Link
        to={paths.medicine(medicine.id)}
        className="flex flex-1 flex-col p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div
          className={cn(
            'relative grid h-32 place-items-center overflow-hidden rounded-md',
            visual.tint,
            !available && 'opacity-50 grayscale',
          )}
        >
          <MedicinePackshot
            medicine={medicine}
            className="h-28 transition-transform duration-200 group-hover:scale-105"
          />

          {discount > 0 && (
            <span className="absolute left-1.5 top-1.5 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-white shadow-soft">
              −{discount}%
            </span>
          )}

          {medicine.requiresPrescription && (
            <span
              title="Exige receita médica"
              className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-md bg-white/95 text-amber-600 shadow-soft"
            >
              <FileText className="size-3.5" />
            </span>
          )}

          {!available && (
            <span className="absolute inset-x-2 bottom-2 rounded-sm bg-foreground/85 py-1 text-center text-[11px] font-semibold text-background">
              Sem estoque
            </span>
          )}
        </div>

        <div className="mt-2.5 flex-1 space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {medicine.brand}
            </span>
            {isBestSeller(medicine) && (
              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-sm bg-orange-50 px-1 py-px text-[10px] font-bold uppercase tracking-wide text-orange-600">
                <Flame className="size-2.5" />
                Top
              </span>
            )}
          </div>

          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">
            {medicine.name}
          </h3>

          <p className="text-xs text-muted-foreground">{medicine.presentation}</p>

          <Rating value={medicine.rating} reviewCount={medicine.reviewCount} compact />
        </div>

        <div className="mt-2 space-y-0.5">
          <Price cents={medicine.priceCents} compareAtCents={medicine.compareAtPriceCents} />
          {unitPrice && (
            <p className="text-[11px] text-muted-foreground">
              {formatMoney(unitPrice)} por {unitLabel(medicine)}
            </p>
          )}
          {available && isLowStock(medicine) && (
            <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-destructive">
              <Zap className="size-3" />
              Últimas {medicine.stock} unidades
            </p>
          )}
        </div>
      </Link>

      {action && <div className="px-3 pb-3">{action}</div>}
    </Card>
  )
}
