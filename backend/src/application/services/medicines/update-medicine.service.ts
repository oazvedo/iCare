import { Inject, Injectable } from '@nestjs/common'
import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { UpdateMedicineDto } from '../../dtos/medicine/update-medicine-dto' 
import type { UpdateMedicineService as IUpdateMedicineService } from '../../interfaces/medicines/update-medicine-service.interface'

@Injectable()
export class UpdateMedicineService implements IUpdateMedicineService{
    constructor(
        @Inject(MEDICINE_REPOSITORY)
        private readonly medicines: MedicineRepository,
    ) {}

    async execute(id: string, request: UpdateMedicineDto): Promise<Medicine> {
        const updatedMedicine = await this.medicines.update(id, request)
        return updatedMedicine;
    }
}