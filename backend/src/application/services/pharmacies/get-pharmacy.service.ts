import { Inject, Injectable } from '@nestjs/common'
import { NotFoundError } from '../../../shared/domain/domain-error'
import {
  PHARMACY_REPOSITORY,
  type PharmacyRepository,
} from '../../../domain/interfaces/pharmacies/pharmacy-repository.interface'
import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'
import type { GetPharmacyService as IGetPharmacyService } from '../../interfaces/pharmacies/get-pharmacy-service.interface'

@Injectable()
export class GetPharmacyService implements IGetPharmacyService {
  constructor(
    @Inject(PHARMACY_REPOSITORY)
    private readonly pharmacies: PharmacyRepository,
  ) {}

  async execute(id: string): Promise<Pharmacy> {
    const pharmacy = await this.pharmacies.findById(id)
    if (!pharmacy) throw new NotFoundError('Farmácia não encontrada')
    return pharmacy
  }
}
