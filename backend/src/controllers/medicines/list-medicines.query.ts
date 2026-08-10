import { ApiPropertyOptional } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsBoolean, IsIn, IsOptional, IsString, MaxLength } from 'class-validator'

import type { MedicineCategory } from '../../domain/entities/medicines/medicine'

const CATEGORIES: MedicineCategory[] = [
  'dor-e-febre',
  'gripe-e-resfriado',
  'vitaminas',
  'dermocosmeticos',
  'infantil',
  'cuidados-diarios',
]

export class ListMedicinesQuery {
  @ApiPropertyOptional({ maxLength: 120 })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string

  @ApiPropertyOptional({ enum: CATEGORIES })
  @IsOptional()
  @IsIn(CATEGORIES)
  category?: MedicineCategory

  @ApiPropertyOptional({ type: Boolean })
  // Query string chega como texto: "true" precisa virar boolean antes de validar.
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  onlyOnSale?: boolean
}
