import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/shared/api/query-keys'

import type { MedicineFilters } from '../model/types'
import { medicineRepository } from './medicine.repository'

export function useMedicines(filters: MedicineFilters = {}, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: queryKeys.medicines.list(filters),
    queryFn: () => medicineRepository.list(filters),
    enabled: options?.enabled ?? true,
  })
}

export function useMedicine(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.medicines.detail(id ?? ''),
    queryFn: () => medicineRepository.getById(id!),
    enabled: Boolean(id),
  })
}
