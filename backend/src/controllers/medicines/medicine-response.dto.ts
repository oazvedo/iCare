import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  MedicineStripe,
} from '../../domain/entities/medicines/medicine'

const CATEGORY_VALUES: MedicineCategory[] = [
  'dor-e-febre',
  'gripe-e-resfriado',
  'vitaminas',
  'dermocosmeticos',
  'infantil',
  'cuidados-diarios',
]

const FORM_VALUES: MedicineForm[] = [
  'comprimido',
  'capsula',
  'frasco',
  'gotas',
  'spray',
  'bisnaga',
]

const STRIPE_VALUES: MedicineStripe[] = ['livre', 'vermelha', 'preta']

/** Espelha `Medicine` só para gerar o schema no Swagger — nunca instanciado. */
export class MedicineResponseDto implements Medicine {
  @ApiProperty()
  id!: string

  @ApiProperty()
  name!: string

  @ApiProperty()
  substance!: string

  @ApiProperty()
  brand!: string

  @ApiProperty()
  presentation!: string

  @ApiProperty()
  dosage!: string

  @ApiProperty({ enum: FORM_VALUES })
  form!: MedicineForm

  @ApiProperty()
  unitCount!: number

  @ApiProperty({ enum: CATEGORY_VALUES })
  category!: MedicineCategory

  @ApiProperty({ description: 'Preço em centavos' })
  priceCents!: number

  @ApiPropertyOptional({ description: 'Preço "de" em centavos, se houver desconto' })
  compareAtPriceCents?: number

  @ApiProperty()
  requiresPrescription!: boolean

  @ApiProperty({ enum: STRIPE_VALUES })
  stripe!: MedicineStripe

  @ApiProperty()
  stock!: number

  @ApiProperty()
  rating!: number

  @ApiProperty()
  reviewCount!: number

  @ApiProperty()
  soldCount!: number

  @ApiPropertyOptional()
  imageUrl?: string

  @ApiProperty()
  pharmacyId!: string
}
