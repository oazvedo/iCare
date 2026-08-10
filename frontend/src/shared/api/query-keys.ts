import type { MedicineFilters } from '@/entities/medicine/model/types'

/** Fonte única das chaves do TanStack Query — evita invalidação por string solta. */
export const queryKeys = {
  medicines: {
    all: ['medicines'] as const,
    list: (filters: MedicineFilters) => ['medicines', 'list', filters] as const,
    detail: (id: string) => ['medicines', 'detail', id] as const,
  },
  orders: {
    all: ['orders'] as const,
    list: () => ['orders', 'list'] as const,
    detail: (id: string) => ['orders', 'detail', id] as const,
  },
} as const
