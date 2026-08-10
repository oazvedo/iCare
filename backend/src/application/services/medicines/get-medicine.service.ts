import { Inject, Injectable } from '@nestjs/common'

import { NotFoundError } from '../../../shared/domain/domain-error'

import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { GetMedicineService as IGetMedicineService } from '../../interfaces/medicines/get-medicine-service.interface'

@Injectable()
export class GetMedicineService implements IGetMedicineService {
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
