import type { CartItem, CartTotals } from './types'

/** Regras puras do carrinho — testáveis sem React e reutilizáveis no mobile. */

export const DELIVERY_FEE_CENTS = 799
export const FREE_DELIVERY_THRESHOLD_CENTS = 9900
export const MAX_QUANTITY_PER_ITEM = 10

export function subtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.medicine.priceCents * item.quantity, 0)
}

export function itemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function deliveryFee(subtotalCents: number): number {
  return subtotalCents >= FREE_DELIVERY_THRESHOLD_CENTS || subtotalCents === 0
    ? 0
    : DELIVERY_FEE_CENTS
}

export function missingForFreeDelivery(subtotalCents: number): number {
  return Math.max(0, FREE_DELIVERY_THRESHOLD_CENTS - subtotalCents)
}

export function calculateTotals(items: CartItem[]): CartTotals {
  const subtotalCents = subtotal(items)
  const deliveryFeeCents = deliveryFee(subtotalCents)
  const discountCents = items.reduce((total, item) => {
    const compareAt = item.medicine.compareAtPriceCents
    if (!compareAt || compareAt <= item.medicine.priceCents) return total
    return total + (compareAt - item.medicine.priceCents) * item.quantity
  }, 0)

  return {
    subtotalCents,
    deliveryFeeCents,
    discountCents,
    totalCents: subtotalCents + deliveryFeeCents,
    itemCount: itemCount(items),
  }
}

/** Itens que travam o checkout até o envio da receita. */
export function itemsRequiringPrescription(items: CartItem[]): CartItem[] {
  return items.filter((item) => item.medicine.requiresPrescription)
}

export function needsPrescription(items: CartItem[]): boolean {
  return itemsRequiringPrescription(items).length > 0
}
