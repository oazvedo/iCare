import { SearchX } from 'lucide-react'

import { MedicineCard, type Medicine } from '@/entities/medicine'
import { AddToCartButton } from '@/features/cart/add-to-cart/ui/add-to-cart-button'
import { EmptyState, Skeleton } from '@/shared/ui'

interface MedicineGridProps {
  medicines?: Medicine[]
  isLoading?: boolean
  emptyTitle?: string
  emptyDescription?: string
}

/** Widget: compõe entidade (card) + feature (adicionar ao carrinho). */
export function MedicineGrid({
  medicines,
  isLoading,
  emptyTitle = 'Nada encontrado',
  emptyDescription = 'Tente outro termo ou remova os filtros.',
}: MedicineGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="h-64 rounded-lg" />
        ))}
      </div>
    )
  }

  if (!medicines?.length) {
    return <EmptyState icon={SearchX} title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {medicines.map((medicine) => (
        <MedicineCard
          key={medicine.id}
          medicine={medicine}
          action={<AddToCartButton medicine={medicine} />}
        />
      ))}
    </div>
  )
}
