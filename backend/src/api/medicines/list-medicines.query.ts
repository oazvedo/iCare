import { Transform } from 'class-transformer'
import { IsBoolean, IsIn, IsOptional, IsString, MaxLength } from 'class-validator'

import type { MedicineCategory } from '../../domain/medicines/medicine'

const CATEGORIES: MedicineCategory[] = [
  'dor-e-febre',
  'gripe-e-resfriado',
  'vitaminas',
  'dermocosmeticos',
  'infantil',
  'cuidados-diarios',
]

export class ListMedicinesQuery {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string

  @IsOptional()
  @IsIn(CATEGORIES)
  category?: MedicineCategory

  // Query string chega como texto: "true" precisa virar boolean antes de validar.
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  onlyOnSale?: boolean
}
