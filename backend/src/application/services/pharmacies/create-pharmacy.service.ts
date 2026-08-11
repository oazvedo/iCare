import { Inject, Injectable } from '@nestjs/common'
import { ConflictError } from '../../../shared/domain/domain-error'
import {
  PHARMACY_REPOSITORY,
  type PharmacyRepository,
} from '../../../domain/interfaces/pharmacies/pharmacy-repository.interface'
import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'
import type { CreatePharmacyDto } from '../../dtos/pharmacy/create-pharmacy-dto'
import type { CreatePharmacyService as ICreatePharmacyService } from '../../interfaces/pharmacies/create-pharmacy-service.interface'

@Injectable()
export class CreatePharmacyService implements ICreatePharmacyService {
  constructor(
    @Inject(PHARMACY_REPOSITORY)
    private readonly pharmacies: PharmacyRepository,
  ) {}

  async execute(request: CreatePharmacyDto): Promise<Pharmacy> {
    const existingByCnpj = await this.pharmacies.findByCnpj(request.cnpj)
    if (existingByCnpj) throw new ConflictError('Este CNPJ já está cadastrado')

    const existingByEmail = await this.pharmacies.findByEmail(request.email)
    if (existingByEmail) throw new ConflictError('Este e-mail já está cadastrado')

    return this.pharmacies.create(request)
  }
}
