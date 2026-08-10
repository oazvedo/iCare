import { env } from '@/shared/config/env'
import { delay } from '@/shared/lib/utils'
import { http } from '@/shared/api/http'
import { deliveryFee } from '@/entities/cart'

import type { OrderRepository } from '../model/ports'
import type { Order, PlaceOrderInput } from '../model/types'

const STORAGE_KEY = 'icare:orders'

function readMockOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Order[]
  } catch {
    return []
  }
}

function writeMockOrders(orders: Order[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
}

/** Adaptador em memória (persistido no localStorage para sobreviver ao refresh). */
const mockRepository: OrderRepository = {
  async list() {
    await delay(350)
    return readMockOrders().sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  async getById(id) {
    await delay(200)
    return readMockOrders().find((order) => order.id === id) ?? null
  },

  async place(input) {
    await delay(900)
    const subtotalCents = input.items.reduce(
      (total, item) => total + item.unitPriceCents * item.quantity,
      0,
    )
    const deliveryFeeCents = deliveryFee(subtotalCents)

    const order: Order = {
      id: crypto.randomUUID(),
      code: `IC-${Math.floor(100000 + Math.random() * 899999)}`,
      status: 'confirmado',
      items: input.items,
      subtotalCents,
      deliveryFeeCents,
      totalCents: subtotalCents + deliveryFeeCents,
      paymentMethod: input.paymentMethod,
      address: input.address,
      etaMinutes: 45,
      createdAt: new Date().toISOString(),
      prescriptionFileName: input.prescriptionFileName,
    }

    writeMockOrders([order, ...readMockOrders()])
    return order
  },
}

/** Adaptador HTTP para a API do backend. */
const httpRepository: OrderRepository = {
  async list() {
    const { data } = await http.get<Order[]>('/orders')
    return data
  },
  async getById(id) {
    const { data } = await http.get<Order>(`/orders/${id}`)
    return data
  },
  async place(input: PlaceOrderInput) {
    const { data } = await http.post<Order>('/orders', input)
    return data
  },
}

export const orderRepository: OrderRepository = env.isMock ? mockRepository : httpRepository
