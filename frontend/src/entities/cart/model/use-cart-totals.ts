import { useMemo } from 'react'

import { calculateTotals } from './cart'
import { useCartStore } from './cart.store'
import type { CartTotals } from './types'

/**
 * Totais derivados do carrinho.
 *
 * O seletor devolve só a referência de `items` (estável entre renders);
 * o cálculo acontece fora do Zustand, memoizado. Chamar `calculateTotals`
 * dentro do seletor criaria um objeto novo a cada render e travaria o app.
 */
export function useCartTotals(): CartTotals {
  const items = useCartStore((state) => state.items)
  return useMemo(() => calculateTotals(items), [items])
}
