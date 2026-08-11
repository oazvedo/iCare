import { Inject, Injectable } from '@nestjs/common'
import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'
import type { Medicine } from '../../../domain/entities/medicines/medicine'
import type { User } from '../../../domain/entities/auth/user'
import { canManagePharmacy } from '../../../domain/entities/auth/user'
import { ForbiddenError } from '../../../shared/domain/domain-error'
import type { UpdateMedicineDto } from '../../dtos/medicine/update-medicine-dto'
import type { UpdateMedicineService as IUpdateMedicineService } from '../../interfaces/medicines/update-medicine-service.interface'

@Injectable()
export class UpdateMedicineService implements IUpdateMedicineService {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicines: MedicineRepository,
  ) {}

  async execute(id: string, request: UpdateMedicineDto, actor: Pick<User, 'role' | 'pharmacyId'>): Promise<Medicine> {
    if (!canManagePharmacy(actor, request.pharmacyId)) {
      throw new ForbiddenError('Você não tem permissão para gerenciar o catálogo desta farmácia.')
    }

    const updatedMedicine = await this.medicines.update(id, request)
    return updatedMedicine
  }
}