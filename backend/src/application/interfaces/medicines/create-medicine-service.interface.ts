import type { Medicine } from '../../../domain/entities/medicines/medicine'
import { CreateMedicineDto } from '../../dtos/medicine/create-medicine-dto'

export interface CreateMedicineService {
  execute(request: CreateMedicineDto): Promise<Medicine>
}

export const CREATE_MEDICINE_SERVICE = Symbol('CreateMedicineService')
