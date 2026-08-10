export type MedicineCategory =
  | 'dor-e-febre'
  | 'gripe-e-resfriado'
  | 'vitaminas'
  | 'dermocosmeticos'
  | 'infantil'
  | 'cuidados-diarios'

/** Forma farmacêutica — define o desenho da embalagem no catálogo. */
export type MedicineForm = 'comprimido' | 'capsula' | 'frasco' | 'gotas' | 'spray' | 'bisnaga'

export interface Medicine {
  id: string
  name: string
  /** Princípio ativo / substância. */
  substance: string
  brand: string
  /** Ex.: "20 comprimidos 500mg". */
  presentation: string
  /** Dosagem impressa na embalagem. Ex.: "500mg". */
  dosage: string
  form: MedicineForm
  /** Quantidade na caixa, para calcular o preço por unidade. */
  unitCount: number
  category: MedicineCategory
  /** Preço final em centavos. */
  priceCents: number
  /** Preço "de", em centavos, quando há promoção. */
  compareAtPriceCents?: number
  /** Exige receita médica no checkout. */
  requiresPrescription: boolean
  /** Tarja: define o rigor do controle. */
  stripe: 'livre' | 'vermelha' | 'preta'
  stock: number
  /** Nota média de 0 a 5. */
  rating: number
  reviewCount: number
  /** Unidades vendidas no último mês — prova social. */
  soldCount: number
  imageUrl?: string
}

export interface MedicineFilters {
  search?: string
  category?: MedicineCategory
  onlyOnSale?: boolean
}

export const MEDICINE_CATEGORIES: { value: MedicineCategory; label: string }[] = [
  { value: 'dor-e-febre', label: 'Dor e febre' },
  { value: 'gripe-e-resfriado', label: 'Gripe e resfriado' },
  { value: 'vitaminas', label: 'Vitaminas' },
  { value: 'dermocosmeticos', label: 'Dermocosméticos' },
  { value: 'infantil', label: 'Infantil' },
  { value: 'cuidados-diarios', label: 'Cuidados diários' },
]
