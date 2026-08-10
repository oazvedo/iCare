import { Module } from '@nestjs/common'

import { MedicinesController } from '../../api/medicines/medicines.controller'
import { GetMedicineUseCase } from '../../application/get-medicine.use-case'
import { ListMedicinesUseCase } from '../../application/list-medicines.use-case'
import { MEDICINE_REPOSITORY } from '../../domain/medicines/medicine.repository'
import { PrismaMedicineRepository } from '../../infrastructure/medicines/prisma-medicine.repository'

/**
 * O módulo é onde a porta encontra o adaptador. Trocar Prisma por outra coisa
 * é mudar uma linha aqui — nenhum caso de uso é tocado.
 */
@Module({
  controllers: [MedicinesController],
  providers: [
    ListMedicinesUseCase,
    GetMedicineUseCase,
    { provide: MEDICINE_REPOSITORY, useClass: PrismaMedicineRepository },
  ],
  exports: [MEDICINE_REPOSITORY],
})
export class MedicinesModule {}
