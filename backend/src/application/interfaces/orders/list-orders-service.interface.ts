import type { Order } from '../../../domain/entities/orders/order'

export interface ListOrdersService {
  execute(userId: string): Promise<Order[]>
}

export const LIST_ORDERS_SERVICE = Symbol('ListOrdersService')
