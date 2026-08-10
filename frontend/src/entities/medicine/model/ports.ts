import type { Medicine, MedicineFilters } from './types'

/**
 * Porta (Hexagonal): o domínio declara o que precisa,
 * a infraestrutura decide como entregar (mock em memória ou HTTP).
 */
export interface MedicineRepository {
  list(filters: MedicineFilters): Promise<Medicine[]>
  getById(id: string): Promise<Medicine | null>
}
