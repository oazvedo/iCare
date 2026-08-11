import { CreateMedicineDto } from '../../../application/dtos/medicine/create-medicine-dto'
import { UpdateMedicineDto } from '../../../application/dtos/medicine/update-medicine-dto'
import type { Medicine, MedicineFilters } from '../../entities/medicines/medicine'

export interface MedicineRepository {
  findMany(filters: MedicineFilters): Promise<Medicine[]>
  findById(id: string): Promise<Medicine | null>
  create(dto: CreateMedicineDto): Promise<Medicine>
  update(id: string, dto: UpdateMedicineDto): Promise<Medicine>
  findByIds(ids: string[]): Promise<Medicine[]>
  decrementStock(items: { medicineId: string; quantity: number }[]): Promise<void>
}

export const MEDICINE_REPOSITORY = Symbol('MedicineRepository')
