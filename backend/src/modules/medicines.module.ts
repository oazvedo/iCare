import { Module } from '@nestjs/common'

import { MedicinesController } from '../controllers/medicines/medicines.controller'
import { ListMedicinesService } from '../application/services/medicines/list-medicines.service'
import { GetMedicineService } from '../application/services/medicines/get-medicine.service'
import { CreateMedicineService } from '../application/services/medicines/create-medicine.service'
import { LIST_MEDICINES_SERVICE } from '../application/interfaces/medicines/list-medicines-service.interface'
import { GET_MEDICINE_SERVICE } from '../application/interfaces/medicines/get-medicine-service.interface'
import { CREATE_MEDICINE_SERVICE } from '../application/interfaces/medicines/create-medicine-service.interface'
import { MEDICINE_REPOSITORY } from '../domain/interfaces/medicines/medicine-repository.interface'
import { PrismaMedicineRepository } from '../infrastructure/repositories/medicines/prisma-medicine.repository'

/**
 * O módulo é onde a porta encontra o adaptador. Trocar Prisma por outra coisa
 * é mudar uma linha aqui — nenhum service é tocado.
 */
@Module({
  controllers: [MedicinesController],
  providers: [
    { provide: LIST_MEDICINES_SERVICE, useClass: ListMedicinesService },
    { provide: GET_MEDICINE_SERVICE, useClass: GetMedicineService },
    { provide: CREATE_MEDICINE_SERVICE, useClass: CreateMedicineService },
    { provide: MEDICINE_REPOSITORY, useClass: PrismaMedicineRepository },
  ],
  exports: [MEDICINE_REPOSITORY],
})
export class MedicinesModule {}
