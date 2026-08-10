import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Medicine } from '@/entities/medicine'

import { MAX_QUANTITY_PER_ITEM } from './cart'
import type { CartItem } from './types'

interface CartState {
  items: CartItem[]
  add: (medicine: Medicine, quantity?: number) => void
  setQuantity: (medicineId: string, quantity: number) => void
  remove: (medicineId: string) => void
  clear: () => void
  quantityOf: (medicineId: string) => number
}

/**
 * Estado de UI do carrinho (Zustand + persistência local).
 *
 * Só guarda `items`. Valores derivados NÃO ficam aqui: um seletor que devolve
 * objeto novo a cada chamada faz o Zustand enxergar mudança em todo render e
 * entra em loop infinito. Para totais use `useCartTotals()`, que memoiza.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (medicine, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.medicine.id === medicine.id)
          if (!existing) {
            return { items: [...state.items, { medicine, quantity }] }
          }
          return {
            items: state.items.map((item) =>
              item.medicine.id === medicine.id
                ? {
                    ...item,
                    quantity: Math.min(item.quantity + quantity, MAX_QUANTITY_PER_ITEM),
                  }
                : item,
            ),
          }
        }),

      setQuantity: (medicineId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.medicine.id !== medicineId)
              : state.items.map((item) =>
                  item.medicine.id === medicineId
                    ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY_PER_ITEM) }
                    : item,
                ),
        })),

      remove: (medicineId) =>
        set((state) => ({
          items: state.items.filter((item) => item.medicine.id !== medicineId),
        })),

      clear: () => set({ items: [] }),

      quantityOf: (medicineId) =>
        get().items.find((item) => item.medicine.id === medicineId)?.quantity ?? 0,
    }),
    { name: 'icare:cart' },
  ),
)
