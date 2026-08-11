import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'

export interface GetPharmacyService {
  execute(id: string): Promise<Pharmacy>
}

export const GET_PHARMACY_SERVICE = Symbol('GetPharmacyService')
