import { Check, ShoppingCart } from 'lucide-react'

import { useCartStore } from '@/entities/cart'
import { isAvailable, type Medicine } from '@/entities/medicine'
import { Button, QuantityStepper } from '@/shared/ui'

interface AddToCartButtonProps {
  medicine: Medicine
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
}

/**
 * Feature: ação do usuário sobre a entidade.
 * Quando o item já está no carrinho, vira um stepper de quantidade.
 */
export function AddToCartButton({ medicine, size = 'sm', block = true }: AddToCartButtonProps) {
  const add = useCartStore((state) => state.add)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const quantity = useCartStore((state) => state.quantityOf(medicine.id))

  if (!isAvailable(medicine)) {
    return (
      <Button variant="outline" size={size} block={block} disabled>
        Indisponível
      </Button>
    )
  }

  if (quantity > 0) {
    // Em telas estreitas o stepper ocupa a largura toda: o rótulo "No carrinho"
    // não cabe ao lado dele dentro de um card de grid de 2 colunas.
    return (
      <div className="flex items-center justify-between gap-2">
        <span className="hidden items-center gap-1 text-xs font-medium text-success lg:inline-flex">
          <Check className="size-3.5" />
          No carrinho
        </span>
        <QuantityStepper
          value={quantity}
          min={0}
          max={medicine.stock}
          onChange={(next) => setQuantity(medicine.id, next)}
          className="w-full justify-between lg:w-auto lg:justify-start"
        />
      </div>
    )
  }

  return (
    <Button size={size} block={block} onClick={() => add(medicine)}>
      <ShoppingCart />
      Adicionar
    </Button>
  )
}
