import { Controller, Get, Post, Inject, Param, Query, Body } from '@nestjs/common'
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'

import {
  GET_MEDICINE_SERVICE,
  type GetMedicineService,
} from '../../application/interfaces/medicines/get-medicine-service.interface'
import {
  LIST_MEDICINES_SERVICE,
  type ListMedicinesService,
} from '../../application/interfaces/medicines/list-medicines-service.interface'
import {
  CREATE_MEDICINE_SERVICE,
  type CreateMedicineService,
} from '../../application/interfaces/medicines/create-medicine-service.interface'
import type { Medicine } from '../../domain/entities/medicines/medicine'
import type { CreateMedicineDto } from '../../application/dtos/medicine/create-medicine-dto'
import { ListMedicinesQuery } from './list-medicines.query'
import { MedicineResponseDto } from './medicine-response.dto'

/**
 * Camada de API: traduz HTTP em chamada de service e devolve o resultado.
 * Nenhuma regra de negócio mora aqui — se aparecer um `if` de negócio neste
 * arquivo, ele está no lugar errado.
 */
@ApiTags('medicines')
@Controller('medicines')
export class MedicinesController {
  constructor(
    @Inject(LIST_MEDICINES_SERVICE) private readonly listMedicines: ListMedicinesService,
    @Inject(GET_MEDICINE_SERVICE) private readonly getMedicine: GetMedicineService,
    @Inject(CREATE_MEDICINE_SERVICE) private readonly createMedicine: CreateMedicineService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Lista medicamentos do catálogo, com filtros opcionais' })
  @ApiOkResponse({ type: [MedicineResponseDto] })
  list(@Query() query: ListMedicinesQuery): Promise<Medicine[]> {
    return this.listMedicines.execute(query)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um medicamento pelo id' })
  @ApiOkResponse({ type: MedicineResponseDto })
  getById(@Param('id') id: string): Promise<Medicine> {
    return this.getMedicine.execute(id)
  }

  @Post()
  @ApiOperation({ summary: 'Cria um novo medicamento' })
  @ApiCreatedResponse({ type: MedicineResponseDto })
  create(@Body() dto: CreateMedicineDto): Promise<Medicine> {
    return this.createMedicine.execute(dto)
  }
}
