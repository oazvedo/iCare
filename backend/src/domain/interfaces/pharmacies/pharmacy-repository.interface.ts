import type { Pharmacy } from '../../entities/pharmacies/pharmacy'
import type { CreatePharmacyDto } from '../../../application/dtos/pharmacy/create-pharmacy-dto'

export interface PharmacyRepository {
  findById(id: string): Promise<Pharmacy | null>
  findMany(): Promise<Pharmacy[]>
  findByCnpj(cnpj: string): Promise<Pharmacy | null>
  findByEmail(email: string): Promise<Pharmacy | null>
  create(dto: CreatePharmacyDto): Promise<Pharmacy>
}

export const PHARMACY_REPOSITORY = Symbol('PharmacyRepository')
