export type MedicineCategory =
  | 'dor-e-febre'
  | 'gripe-e-resfriado'
  | 'vitaminas'
  | 'dermocosmeticos'
  | 'infantil'
  | 'cuidados-diarios'

export type MedicineForm = 'comprimido' | 'capsula' | 'frasco' | 'gotas' | 'spray' | 'bisnaga'

export type MedicineStripe = 'livre' | 'vermelha' | 'preta'

/**
 * Entidade Medicamento.
 *
 * Espelha exatamente o tipo consumido pelo frontend — este é o contrato da API.
 * Valores monetários em centavos (inteiro), sempre.
 */
export interface Medicine {
  id: string
  name: string
  substance: string
  brand: string
  presentation: string
  dosage: string
  form: MedicineForm
  unitCount: number
  category: MedicineCategory
  priceCents: number
  compareAtPriceCents?: number
  requiresPrescription: boolean
  stripe: MedicineStripe
  stock: number
  rating: number
  reviewCount: number
  soldCount: number
  imageUrl?: string
}

export interface MedicineFilters {
  search?: string
  category?: MedicineCategory
  onlyOnSale?: boolean
}

/* ------------------------------------------------------------------ */
/* Regras puras — sem I/O, sem framework                               */
/* ------------------------------------------------------------------ */

export function isAvailable(medicine: Medicine): boolean {
  return medicine.stock > 0
}

export function hasStockFor(medicine: Medicine, quantity: number): boolean {
  return medicine.stock >= quantity
}

export function discountPercent(medicine: Medicine): number {
  const { compareAtPriceCents, priceCents } = medicine
  if (!compareAtPriceCents || compareAtPriceCents <= priceCents) return 0
  return Math.round((1 - priceCents / compareAtPriceCents) * 100)
}

export function isOnSale(medicine: Medicine): boolean {
  return discountPercent(medicine) > 0
}

/** Tarja preta é venda controlada: exige receita retida. */
export function requiresRetainedPrescription(medicine: Medicine): boolean {
  return medicine.stripe === 'preta'
}
