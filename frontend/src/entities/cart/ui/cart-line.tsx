import { MedicinePackshot, categoryVisual } from '@/entities/medicine'
import { Price, QuantityStepper } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

import type { CartItem } from '../model/types'

interface CartLineProps {
  item: CartItem
  onQuantityChange: (quantity: number) => void
}

export function CartLine({ item, onQuantityChange }: CartLineProps) {
  const visual = categoryVisual(item.medicine.category)

  return (
    <li className="flex gap-3 py-3">
      <span
        className={cn(
          'grid size-16 shrink-0 place-items-center overflow-hidden rounded-md',
          visual.tint,
        )}
      >
        <MedicinePackshot medicine={item.medicine} className="h-14" />
      </span>

      {/* O stepper fica embaixo, não ao lado: no mobile ele roubava a largura
          do nome e todo produto virava "Dipirona Sód...". */}
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-sm font-semibold leading-snug">{item.medicine.name}</p>
        <p className="truncate text-xs text-muted-foreground">{item.medicine.presentation}</p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <Price cents={item.medicine.priceCents * item.quantity} size="sm" />
          <QuantityStepper value={item.quantity} min={1} onChange={onQuantityChange} />
        </div>
      </div>
    </li>
  )
}
