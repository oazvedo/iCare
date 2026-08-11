import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { User } from '../../../domain/entities/auth/user'
import type { CreateMedicineDto } from '../../dtos/medicine/create-medicine-dto'

export interface CreateMedicineService {
  execute(request: CreateMedicineDto, actor: Pick<User, 'role' | 'pharmacyId'>): Promise<Medicine>
}

export const CREATE_MEDICINE_SERVICE = Symbol('CreateMedicineService')
