import { Inject, Injectable } from '@nestjs/common'

import type { Order } from '../domain/orders/order'
import { ORDER_REPOSITORY, type OrderRepository } from '../domain/orders/order.repository'

@Injectable()
export class ListOrdersUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orders: OrderRepository,
  ) {}

  execute(userId: string): Promise<Order[]> {
    return this.orders.findManyByUser(userId)
  }
}
