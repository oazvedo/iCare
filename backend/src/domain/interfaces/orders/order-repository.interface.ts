import type { NewOrder, Order } from '../../entities/orders/order'

export interface OrderRepository {
  create(order: NewOrder): Promise<Order>
  findManyByUser(userId: string): Promise<Order[]>
  /** userId no filtro impede que um usuário leia o pedido de outro. */
  findByIdForUser(id: string, userId: string): Promise<Order | null>
}

export const ORDER_REPOSITORY = Symbol('OrderRepository')
