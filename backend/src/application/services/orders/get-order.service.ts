import { Inject, Injectable } from '@nestjs/common'

import { NotFoundError } from '../../../shared/domain/domain-error'

import type { Order } from '../../../domain/entities/orders/order'
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from '../../../domain/interfaces/orders/order-repository.interface'
import type { GetOrderService as IGetOrderService } from '../../interfaces/orders/get-order-service.interface'

@Injectable()
export class GetOrderService implements IGetOrderService {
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
