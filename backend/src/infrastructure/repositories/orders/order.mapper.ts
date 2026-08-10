import type {
  Order as PrismaOrder,
  OrderItem as PrismaOrderItem,
  OrderStatus as PrismaStatus,
  PaymentMethod as PrismaPayment,
} from '@prisma/client'

import type { Order, OrderStatus, PaymentMethod } from '../../../domain/entities/orders/order'

const STATUS_TO_DOMAIN: Record<PrismaStatus, OrderStatus> = {
  PENDENTE: 'pendente',
  CONFIRMADO: 'confirmado',
  SEPARANDO: 'separando',
  A_CAMINHO: 'a-caminho',
  ENTREGUE: 'entregue',
  CANCELADO: 'cancelado',
}

const STATUS_TO_PRISMA: Record<OrderStatus, PrismaStatus> = {
  pendente: 'PENDENTE',
  confirmado: 'CONFIRMADO',
  separando: 'SEPARANDO',
  'a-caminho': 'A_CAMINHO',
  entregue: 'ENTREGUE',
  cancelado: 'CANCELADO',
}

const PAYMENT_TO_DOMAIN: Record<PrismaPayment, PaymentMethod> = {
  PIX: 'pix',
  CREDITO: 'credito',
  DEBITO: 'debito',
  DINHEIRO: 'dinheiro',
}

const PAYMENT_TO_PRISMA: Record<PaymentMethod, PrismaPayment> = {
  pix: 'PIX',
  credito: 'CREDITO',
  debito: 'DEBITO',
  dinheiro: 'DINHEIRO',
}

export function toDomainOrder(row: PrismaOrder & { items: PrismaOrderItem[] }): Order {
  return {
    id: row.id,
    code: row.code,
    status: STATUS_TO_DOMAIN[row.status],
    items: row.items.map((item) => ({
      medicineId: item.medicineId,
      name: item.name,
      quantity: item.quantity,
      unitPriceCents: item.unitPriceCents,
    })),
    subtotalCents: row.subtotalCents,
    deliveryFeeCents: row.deliveryFeeCents,
    totalCents: row.totalCents,
    paymentMethod: PAYMENT_TO_DOMAIN[row.paymentMethod],
    address: {
      zipCode: row.zipCode,
      street: row.street,
      number: row.number,
      complement: row.complement ?? undefined,
      district: row.district,
      city: row.city,
      state: row.state,
    },
    etaMinutes: row.etaMinutes,
    // O frontend recebe ISO string, não Date — o JSON já seria string de qualquer forma.
    createdAt: row.createdAt.toISOString(),
    prescriptionFileName: row.prescriptionFileName ?? undefined,
  }
}

export function toPrismaStatus(status: OrderStatus): PrismaStatus {
  return STATUS_TO_PRISMA[status]
}

export function toPrismaPayment(method: PaymentMethod): PrismaPayment {
  return PAYMENT_TO_PRISMA[method]
}
