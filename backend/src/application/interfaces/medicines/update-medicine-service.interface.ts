import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { User } from '../../../domain/entities/auth/user'
import type { UpdateMedicineDto } from '../../dtos/medicine/update-medicine-dto'

export interface UpdateMedicineService {
  execute(id: string, request: UpdateMedicineDto, actor: Pick<User, 'role' | 'pharmacyId'>): Promise<Medicine>
}

export const UPDATE_MEDICINE_SERVICE = Symbol('UpdateMedicineService')
