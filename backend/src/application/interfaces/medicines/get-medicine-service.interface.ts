import type { Medicine } from '../../../domain/entities/medicines/medicine'

export interface GetMedicineService {
  execute(id: string): Promise<Medicine>
}

export const GET_MEDICINE_SERVICE = Symbol('GetMedicineService')
