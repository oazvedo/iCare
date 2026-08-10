import { Inject, Injectable } from '@nestjs/common'

import { NotFoundError } from '../shared/domain/domain-error'

import type { Order } from '../domain/orders/order'
import { ORDER_REPOSITORY, type OrderRepository } from '../domain/orders/order.repository'

@Injectable()
export class GetOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orders: OrderRepository,
  ) {}

  async execute(id: string, userId: string): Promise<Order> {
    // Pedido de outro usuário é tratado como inexistente — responder 403
    // confirmaria que o id existe.
    const order = await this.orders.findByIdForUser(id, userId)
    if (!order) throw new NotFoundError('Pedido não encontrado.')
    return order
  }
}
