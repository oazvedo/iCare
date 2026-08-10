import { Link } from 'react-router-dom'

import { paths } from '@/app/router/paths'
import {
  MedicinePackshot,
  categoryVisual,
  type Medicine,
} from '@/entities/medicine'
import { AddToCartButton } from '@/features/cart/add-to-cart/ui/add-to-cart-button'
import { Card, Price, Rating, Separator, Skeleton } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

interface BestSellerListProps {
  medicines?: Medicine[]
  isLoading?: boolean
}

/**
 * Ranking em linhas, não em cards.
 *
 * A numeração dá hierarquia — o item 1 pesa mais que o 4 — e o formato de lista
 * cabe mais informação por altura de tela do que a grade.
 */
export function BestSellerList({ medicines, isLoading }: BestSellerListProps) {
  if (isLoading) {
    return <Skeleton className="h-72 rounded-lg" />
  }

  if (!medicines?.length) return null

  return (
    <Card>
      <ol>
        {medicines.map((medicine, index) => {
          const visual = categoryVisual(medicine.category)

          return (
            <li key={medicine.id}>
              {index > 0 && <Separator />}
              <div className="flex items-center gap-3 p-3">
                <span className="w-5 shrink-0 text-center text-lg font-extrabold tabular-nums text-muted-foreground/50">
                  {index + 1}
                </span>

                <Link
                  to={paths.medicine(medicine.id)}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <span
                    className={cn(
                      'grid size-16 shrink-0 place-items-center overflow-hidden rounded-md',
                      visual.tint,
                    )}
                  >
                    <MedicinePackshot medicine={medicine} className="h-14" />
                  </span>

                  <span className="min-w-0 flex-1 space-y-0.5">
                    <span className="block truncate text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {medicine.brand}
                    </span>
                    <span className="block truncate text-sm font-semibold">{medicine.name}</span>
                    <Rating value={medicine.rating} reviewCount={medicine.reviewCount} compact />
                    <Price
                      cents={medicine.priceCents}
                      compareAtCents={medicine.compareAtPriceCents}
                      size="sm"
                      className="pt-0.5"
                    />
                  </span>
                </Link>

                <div className="hidden w-32 shrink-0 sm:block">
                  <AddToCartButton medicine={medicine} />
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </Card>
  )
}
