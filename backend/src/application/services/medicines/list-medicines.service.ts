import { Inject, Injectable } from '@nestjs/common'

import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine, MedicineFilters } from '../../../domain/entities/medicines/medicine'
import type { ListMedicinesService as IListMedicinesService } from '../../interfaces/medicines/list-medicines-service.interface'

@Injectable()
export class ListMedicinesService implements IListMedicinesService {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicines: MedicineRepository,
  ) {}

  execute(filters: MedicineFilters): Promise<Medicine[]> {
    return this.medicines.findMany(filters)
  }
}
