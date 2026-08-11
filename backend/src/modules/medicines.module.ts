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
import { UpdateMedicineService } from '../application/services/medicines/update-medicine.service'
import { UPDATE_MEDICINE_SERVICE } from '../application/interfaces/medicines/update-medicine-service.interface'

@Module({
  controllers: [MedicinesController],
  providers: [
    { provide: LIST_MEDICINES_SERVICE, useClass: ListMedicinesService },
    { provide: GET_MEDICINE_SERVICE, useClass: GetMedicineService },
    { provide: CREATE_MEDICINE_SERVICE, useClass: CreateMedicineService },
    { provide: UPDATE_MEDICINE_SERVICE, useClass: UpdateMedicineService },
    { provide: MEDICINE_REPOSITORY, useClass: PrismaMedicineRepository },
  ],
  exports: [MEDICINE_REPOSITORY],
})
export class MedicinesModule {}
