import { CreateMedicineDto } from '../../../application/dtos/medicine/create-medicine-dto'
import type { Medicine, MedicineFilters } from '../../entities/medicines/medicine'

/**
 * Porta de saída do domínio (Hexagonal).
 *
 * A camada de aplicação depende desta interface, nunca do Prisma. O token
 * existe porque interfaces do TypeScript somem em runtime — é ele que o
 * container de injeção do Nest usa para amarrar a implementação.
 */
export interface MedicineRepository {
  findMany(filters: MedicineFilters): Promise<Medicine[]>
  findById(id: string): Promise<Medicine | null>
  create(dto: CreateMedicineDto): Promise<Medicine>
  /** Carrega vários de uma vez — evita N+1 ao montar um pedido. */
  findByIds(ids: string[]): Promise<Medicine[]>
  /** Baixa de estoque na confirmação do pedido. */
  decrementStock(items: { medicineId: string; quantity: number }[]): Promise<void>
}

export const MEDICINE_REPOSITORY = Symbol('MedicineRepository')
