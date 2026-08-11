import { Controller, Get, Post, Inject, Param, Body, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import {
  LIST_PHARMACIES_SERVICE,
  type ListPharmaciesService,
} from '../../application/interfaces/pharmacies/list-pharmacies-service.interface'
import {
  GET_PHARMACY_SERVICE,
  type GetPharmacyService,
} from '../../application/interfaces/pharmacies/get-pharmacy-service.interface'
import {
  CREATE_PHARMACY_SERVICE,
  type CreatePharmacyService,
} from '../../application/interfaces/pharmacies/create-pharmacy-service.interface'
import type { Pharmacy } from '../../domain/entities/pharmacies/pharmacy'
import type { CreatePharmacyDto } from '../../application/dtos/pharmacy/create-pharmacy-dto'
import { PharmacyResponseDto } from './pharmacy-response.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@ApiTags('pharmacies')
@Controller('pharmacies')
export class PharmaciesController {
  constructor(
    @Inject(LIST_PHARMACIES_SERVICE) private readonly listPharmacies: ListPharmaciesService,
    @Inject(GET_PHARMACY_SERVICE) private readonly getPharmacy: GetPharmacyService,
    @Inject(CREATE_PHARMACY_SERVICE) private readonly createPharmacy: CreatePharmacyService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Lista todas as farmácias' })
  @ApiOkResponse({ type: [PharmacyResponseDto] })
  list(): Promise<Pharmacy[]> {
    return this.listPharmacies.execute()
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma farmácia pelo id' })
  @ApiOkResponse({ type: PharmacyResponseDto })
  getById(@Param('id') id: string): Promise<Pharmacy> {
    return this.getPharmacy.execute(id)
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cria uma nova farmácia (admin)' })
  @ApiCreatedResponse({ type: PharmacyResponseDto })
  create(@Body() dto: CreatePharmacyDto): Promise<Pharmacy> {
    return this.createPharmacy.execute(dto)
  }
}
