import type {
  Medicine as PrismaMedicine,
  MedicineCategory as PrismaCategory,
  MedicineForm as PrismaForm,
  MedicineStripe as PrismaStripe,
} from '@prisma/client'


import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  MedicineStripe,
} from '../../../domain/entities/medicines/medicine'

/**
 * Tradução entre o modelo do banco e o do domínio.
 *
 * É o que permite o Postgres usar `DOR_E_FEBRE` (identificador válido de enum)
 * enquanto a API expõe `dor-e-febre`. Se um dia o banco mudar, só este arquivo muda.
 */

const CATEGORY_TO_DOMAIN: Record<PrismaCategory, MedicineCategory> = {
  DOR_E_FEBRE: 'dor-e-febre',
  GRIPE_E_RESFRIADO: 'gripe-e-resfriado',
  VITAMINAS: 'vitaminas',
  DERMOCOSMETICOS: 'dermocosmeticos',
  INFANTIL: 'infantil',
  CUIDADOS_DIARIOS: 'cuidados-diarios',
}

const CATEGORY_TO_PRISMA = invert(CATEGORY_TO_DOMAIN)

const FORM_TO_DOMAIN: Record<PrismaForm, MedicineForm> = {
  COMPRIMIDO: 'comprimido',
  CAPSULA: 'capsula',
  FRASCO: 'frasco',
  GOTAS: 'gotas',
  SPRAY: 'spray',
  BISNAGA: 'bisnaga',
}

const STRIPE_TO_DOMAIN: Record<PrismaStripe, MedicineStripe> = {
  LIVRE: 'livre',
  VERMELHA: 'vermelha',
  PRETA: 'preta',
}

export function toDomainMedicine(row: PrismaMedicine): Medicine {
  return {
    id: row.id,
    name: row.name,
    substance: row.substance,
    brand: row.brand,
    presentation: row.presentation,
    dosage: row.dosage,
    form: FORM_TO_DOMAIN[row.form],
    unitCount: row.unitCount,
    category: CATEGORY_TO_DOMAIN[row.category],
    priceCents: row.priceCents,
    compareAtPriceCents: row.compareAtPriceCents ?? undefined,
    requiresPrescription: row.requiresPrescription,
    stripe: STRIPE_TO_DOMAIN[row.stripe],
    stock: row.stock,
    rating: row.rating,
    reviewCount: row.reviewCount,
    soldCount: row.soldCount,
    imageUrl: row.imageUrl ?? undefined,
    pharmacyId: row.pharmacyId,
  }
}

export function toPrismaCategory(category: MedicineCategory): PrismaCategory {
  return CATEGORY_TO_PRISMA[category]
}

const FORM_TO_PRISMA = invert(FORM_TO_DOMAIN)

export function toPrismaForm(form: MedicineForm): PrismaForm {
  return FORM_TO_PRISMA[form]
}

const STRIPE_TO_PRISMA = invert(STRIPE_TO_DOMAIN)

export function toPrismaStripe(stripe: MedicineStripe): PrismaStripe {
  return STRIPE_TO_PRISMA[stripe]
}

function invert<K extends string, V extends string>(map: Record<K, V>): Record<V, K> {
  return Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key])) as Record<
    V,
    K
  >
}
