import { Inject, Injectable } from '@nestjs/common'

import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../domain/medicines/medicine.repository'
import type { Medicine, MedicineFilters } from '../domain/medicines/medicine'

@Injectable()
export class ListMedicinesUseCase {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicines: MedicineRepository,
  ) {}

  execute(filters: MedicineFilters): Promise<Medicine[]> {
    return this.medicines.findMany(filters)
  }
}
