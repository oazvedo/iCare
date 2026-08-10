import { Controller, Get, Param, Query } from '@nestjs/common'

import { GetMedicineUseCase } from '../../application/get-medicine.use-case'
import { ListMedicinesUseCase } from '../../application/list-medicines.use-case'
import type { Medicine } from '../../domain/medicines/medicine'
import { ListMedicinesQuery } from './list-medicines.query'

/**
 * Camada de API: traduz HTTP em chamada de caso de uso e devolve o resultado.
 * Nenhuma regra de negócio mora aqui — se aparecer um `if` de negócio neste
 * arquivo, ele está no lugar errado.
 */
@Controller('medicines')
export class MedicinesController {
  constructor(
    private readonly listMedicines: ListMedicinesUseCase,
    private readonly getMedicine: GetMedicineUseCase,
  ) {}

  @Get()
  list(@Query() query: ListMedicinesQuery): Promise<Medicine[]> {
    return this.listMedicines.execute(query)
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Medicine> {
    return this.getMedicine.execute(id)
  }
}
