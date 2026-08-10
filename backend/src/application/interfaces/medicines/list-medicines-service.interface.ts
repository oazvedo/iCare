import type { Medicine, MedicineFilters } from '../../../domain/entities/medicines/medicine'

export interface ListMedicinesService {
  execute(filters: MedicineFilters): Promise<Medicine[]>
}

export const LIST_MEDICINES_SERVICE = Symbol('ListMedicinesService')
