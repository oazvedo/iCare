import { Inject, Injectable } from '@nestjs/common'

import {
  MEDICINE_REPOSITORY,
  type MedicineRepository,
} from '../../../domain/interfaces/medicines/medicine-repository.interface'

import { buildOrder, type Order, type PlaceOrderCommand } from '../../../domain/entities/orders/order'
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from '../../../domain/interfaces/orders/order-repository.interface'
import type { PlaceOrderService as IPlaceOrderService } from '../../interfaces/orders/place-order-service.interface'

/**
 * Service "finalizar pedido".
 *
 * Orquestra, não decide: carrega o catálogo, delega a regra para `buildOrder`,
 * persiste e baixa o estoque. Toda a política de negócio (preço, frete,
 * receita, limites) mora no domínio — aqui só o fluxo.
 */
@Injectable()
export class PlaceOrderService implements IPlaceOrderService {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: OrderRepository,
    @Inject(MEDICINE_REPOSITORY) private readonly medicines: MedicineRepository,
  ) {}

  async execute(command: PlaceOrderCommand): Promise<Order> {
    const ids = [...new Set(command.items.map((item) => item.medicineId))]
    const catalog = await this.medicines.findByIds(ids)

    const draft = buildOrder(command, catalog)

    const order = await this.orders.create(draft)
    await this.medicines.decrementStock(
      draft.items.map((item) => ({ medicineId: item.medicineId, quantity: item.quantity })),
    )

    return order
  }
}
