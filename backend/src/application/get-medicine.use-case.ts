import { Inject, Injectable } from '@nestjs/common'

import { NotFoundError } from '../shared/domain/domain-error'

import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../domain/medicines/medicine.repository'
import type { Medicine } from '../domain/medicines/medicine'

@Injectable()
export class GetMedicineUseCase {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicines: MedicineRepository,
  ) {}

  async execute(id: string): Promise<Medicine> {
    const medicine = await this.medicines.findById(id)
    if (!medicine) throw new NotFoundError('Medicamento não encontrado.')
    return medicine
  }
}
