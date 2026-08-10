import type { Medicine } from '@/entities/medicine'

export interface CartItem {
  medicine: Medicine
  quantity: number
}

export interface CartTotals {
  subtotalCents: number
  deliveryFeeCents: number
  discountCents: number
  totalCents: number
  itemCount: number
}
