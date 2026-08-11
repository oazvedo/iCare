import { Inject, Injectable } from '@nestjs/common'
import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { CreateMedicineDto } from '../../dtos/medicine/create-medicine-dto'
import type { CreateMedicineService as ICreateMedicineService } from '../../interfaces/medicines/create-medicine-service.interface'

@Injectable()
export class CreateMedicineService implements ICreateMedicineService{
    constructor(
        @Inject(MEDICINE_REPOSITORY)
        private readonly medicines: MedicineRepository,
    ) {}

    async execute(request: CreateMedicineDto) : Promise<Medicine> {
        const newMedicine = await this.medicines.create(request)
        return newMedicine;
    }
}