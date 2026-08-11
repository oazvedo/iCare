import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'
import type { CreatePharmacyDto } from '../../dtos/pharmacy/create-pharmacy-dto'

export interface CreatePharmacyService {
  execute(request: CreatePharmacyDto): Promise<Pharmacy>
}

export const CREATE_PHARMACY_SERVICE = Symbol('CreatePharmacyService')
