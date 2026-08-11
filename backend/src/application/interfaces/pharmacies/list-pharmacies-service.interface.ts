import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'

export interface ListPharmaciesService {
  execute(): Promise<Pharmacy[]>
}

export const LIST_PHARMACIES_SERVICE = Symbol('ListPharmaciesService')
