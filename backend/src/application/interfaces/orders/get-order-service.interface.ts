import type { Order } from '../../../domain/entities/orders/order'

export interface GetOrderService {
  execute(id: string, userId: string): Promise<Order>
}

export const GET_ORDER_SERVICE = Symbol('GetOrderService')
