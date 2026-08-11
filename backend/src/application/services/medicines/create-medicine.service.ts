import { Inject, Injectable } from '@nestjs/common'
import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { User } from '../../../domain/entities/auth/user'
import { canManagePharmacy } from '../../../domain/entities/auth/user'
import { ForbiddenError } from '../../../shared/domain/domain-error'
import type { CreateMedicineDto } from '../../dtos/medicine/create-medicine-dto'
import type { CreateMedicineService as ICreateMedicineService } from '../../interfaces/medicines/create-medicine-service.interface'

@Injectable()
export class CreateMedicineService implements ICreateMedicineService {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicines: MedicineRepository,
  ) {}

  async execute(request: CreateMedicineDto, actor: Pick<User, 'role' | 'pharmacyId'>): Promise<Medicine> {
    if (!canManagePharmacy(actor, request.pharmacyId)) {
      throw new ForbiddenError('Você não tem permissão para gerenciar o catálogo desta farmácia.')
    }

    const newMedicine = await this.medicines.create(request)
    return newMedicine
  }
}