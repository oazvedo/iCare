import type { Order, PlaceOrderCommand } from '../../../domain/entities/orders/order'

export interface PlaceOrderService {
  execute(command: PlaceOrderCommand): Promise<Order>
}

export const PLACE_ORDER_SERVICE = Symbol('PlaceOrderService')
