import type { MedicineCategory, MedicineForm, MedicineStripe } from '../../../domain/entities/medicines/medicine'

export interface UpdateMedicineDto {
  name: string
  substance: string
  brand: string
  presentation: string
  dosage: string
  form: MedicineForm
  unitCount: number
  category: MedicineCategory
  priceCents: number
  compareAtPriceCents?: number
  requiresPrescription: boolean
  stripe: MedicineStripe
  stock: number
  rating: number
  reviewCount: number
  soldCount: number
  imageUrl?: string
  pharmacyId: string
}