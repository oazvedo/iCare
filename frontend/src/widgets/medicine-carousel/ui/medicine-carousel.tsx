import { MedicineCard, type Medicine } from '@/entities/medicine'
import { AddToCartButton } from '@/features/cart/add-to-cart/ui/add-to-cart-button'
import { Skeleton } from '@/shared/ui'

interface MedicineCarouselProps {
  medicines?: Medicine[]
  isLoading?: boolean
}

/**
 * Trilho horizontal de produtos.
 *
 * Existe para quebrar o ritmo: uma home inteira de grades 2×N fica monótona.
 * O corte do último card na borda também sinaliza que há mais conteúdo.
 */
export function MedicineCarousel({ medicines, isLoading }: MedicineCarouselProps) {
  if (isLoading) {
    return (
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-80 w-44 shrink-0 rounded-lg" />
        ))}
      </div>
    )
  }

  if (!medicines?.length) return null

  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {medicines.map((medicine) => (
        <div key={medicine.id} className="w-44 shrink-0 snap-start">
          <MedicineCard medicine={medicine} action={<AddToCartButton medicine={medicine} />} />
        </div>
      ))}
    </div>
  )
}
