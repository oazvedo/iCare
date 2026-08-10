import type { Medicine, MedicineFilters } from './types'

/**
 * Regras de negócio puras de Medicamento.
 * Sem React, sem HTTP, sem DOM — reaproveitável em qualquer plataforma.
 */

export function isAvailable(medicine: Medicine): boolean {
  return medicine.stock > 0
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

/** Preço por unidade, para comparar caixas de tamanhos diferentes. */
export function unitPriceCents(medicine: Medicine): number | null {
  if (medicine.unitCount <= 1) return null
  return Math.round(medicine.priceCents / medicine.unitCount)
}

const UNIT_LABEL: Record<Medicine['form'], string> = {
  comprimido: 'comprimido',
  capsula: 'cápsula',
  frasco: 'frasco',
  gotas: 'frasco',
  spray: 'frasco',
  bisnaga: 'bisnaga',
}

export function unitLabel(medicine: Medicine): string {
  return UNIT_LABEL[medicine.form]
}

export function isBestSeller(medicine: Medicine): boolean {
  return medicine.soldCount >= 2000
}

/** Estoque baixo vira gatilho de urgência no card. */
export function isLowStock(medicine: Medicine): boolean {
  return medicine.stock > 0 && medicine.stock <= 10
}

/** Filtro aplicado em memória — o repositório HTTP delega isso ao backend. */
export function matchesFilters(medicine: Medicine, filters: MedicineFilters): boolean {
  const { search, category, onlyOnSale } = filters

  if (category && medicine.category !== category) return false
  if (onlyOnSale && !isOnSale(medicine)) return false

  if (search?.trim()) {
    const term = normalize(search)
    const haystack = normalize(
      `${medicine.name} ${medicine.substance} ${medicine.brand} ${medicine.presentation}`,
    )
    if (!haystack.includes(term)) return false
  }

  return true
}

/** Busca tolerante a acento: "acido" encontra "ácido". */
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
}
