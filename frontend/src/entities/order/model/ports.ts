import type { Order, PlaceOrderInput } from './types'

export interface OrderRepository {
  list(): Promise<Order[]>
  getById(id: string): Promise<Order | null>
  place(input: PlaceOrderInput): Promise<Order>
}
