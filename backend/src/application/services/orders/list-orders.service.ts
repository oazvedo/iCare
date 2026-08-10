import { Inject, Injectable } from '@nestjs/common'

import type { Order } from '../../../domain/entities/orders/order'
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from '../../../domain/interfaces/orders/order-repository.interface'
import type { ListOrdersService as IListOrdersService } from '../../interfaces/orders/list-orders-service.interface'

@Injectable()
export class ListOrdersService implements IListOrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orders: OrderRepository,
  ) {}

  execute(userId: string): Promise<Order[]> {
    return this.orders.findManyByUser(userId)
  }
}
