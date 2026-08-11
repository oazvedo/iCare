import { Controller, Get, Post, Inject, Param, Query, Body, Put, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'
import { CurrentUser } from '../auth/current-user.decorator'
import type { User } from '../../domain/entities/auth/user'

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
import {
  UPDATE_MEDICINE_SERVICE,
  type UpdateMedicineService,
} from '../../application/interfaces/medicines/update-medicine-service.interface'
import type { Medicine } from '../../domain/entities/medicines/medicine'
import type { CreateMedicineDto } from '../../application/dtos/medicine/create-medicine-dto'
import type { UpdateMedicineDto } from '../../application/dtos/medicine/update-medicine-dto'
import { ListMedicinesQuery } from './list-medicines.query'
import { MedicineResponseDto } from './medicine-response.dto'


@ApiTags('medicines')
@Controller('medicines')
export class MedicinesController {
  constructor(
    @Inject(LIST_MEDICINES_SERVICE) private readonly listMedicines: ListMedicinesService,
    @Inject(GET_MEDICINE_SERVICE) private readonly getMedicine: GetMedicineService,
    @Inject(CREATE_MEDICINE_SERVICE) private readonly createMedicine: CreateMedicineService,
    @Inject(UPDATE_MEDICINE_SERVICE) private readonly updateMedicine: UpdateMedicineService,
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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'farmaceutico')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cria um novo medicamento (admin/farmacêutico)' })
  @ApiCreatedResponse({ type: MedicineResponseDto })
  create(@CurrentUser() actor: Pick<User, 'role' | 'pharmacyId'> & { id: string }, @Body() dto: CreateMedicineDto): Promise<Medicine> {
    return this.createMedicine.execute(dto, actor)
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'farmaceutico')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualiza um medicamento existente (admin/farmacêutico)' })
  @ApiOkResponse({ type: MedicineResponseDto })
  update(@CurrentUser() actor: Pick<User, 'role' | 'pharmacyId'> & { id: string }, @Param('id') id: string, @Body() dto: UpdateMedicineDto): Promise<Medicine> {
    return this.updateMedicine.execute(id, dto, actor)
  }
}
