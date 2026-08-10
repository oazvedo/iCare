export type { Medicine, MedicineCategory, MedicineFilters, MedicineForm } from './model/types'
export { MEDICINE_CATEGORIES } from './model/types'
export {
  isAvailable,
  isBestSeller,
  isLowStock,
  isOnSale,
  discountPercent,
  matchesFilters,
  requiresRetainedPrescription,
  unitLabel,
  unitPriceCents,
} from './model/medicine'
export type { MedicineRepository } from './model/ports'
export { medicineRepository } from './api/medicine.repository'
export { useMedicines, useMedicine } from './api/queries'
export { MedicineCard } from './ui/medicine-card'
export { CATEGORY_VISUALS, categoryVisual } from './ui/category-visuals'
export { MedicinePackshot } from './ui/medicine-packshot'
