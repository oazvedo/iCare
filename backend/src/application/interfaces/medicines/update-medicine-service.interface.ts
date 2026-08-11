import type { Medicine } from '../../../domain/entities/medicines/medicine'
import { UpdateMedicineDto } from '../../dtos/medicine/update-medicine-dto'

export interface UpdateMedicineService {
  execute(id: string, request: UpdateMedicineDto): Promise<Medicine>
}

export const UPDATE_MEDICINE_SERVICE = Symbol('UpdateMedicineService')
