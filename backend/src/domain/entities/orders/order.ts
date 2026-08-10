import { BusinessRuleError } from '../../../shared/domain/domain-error'
import { hasStockFor, type Medicine } from '../medicines/medicine'

export type OrderStatus =
  | 'pendente'
  | 'confirmado'
  | 'separando'
  | 'a-caminho'
  | 'entregue'
  | 'cancelado'

export type PaymentMethod = 'pix' | 'credito' | 'debito' | 'dinheiro'

export interface DeliveryAddress {
  zipCode: string
  street: string
  number: string
  complement?: string
  district: string
  city: string
  state: string
}

export interface OrderItem {
  medicineId: string
  name: string
  quantity: number
  unitPriceCents: number
}

export interface Order {
  id: string
  code: string
  status: OrderStatus
  items: OrderItem[]
  subtotalCents: number
  deliveryFeeCents: number
  totalCents: number
  paymentMethod: PaymentMethod
  address: DeliveryAddress
  etaMinutes: number
  createdAt: string
  prescriptionFileName?: string
}

/* ------------------------------------------------------------------ */
/* Políticas de negócio                                                */
/* ------------------------------------------------------------------ */

export const DELIVERY_FEE_CENTS = 799
export const FREE_DELIVERY_THRESHOLD_CENTS = 9900
export const MAX_QUANTITY_PER_ITEM = 10
export const DEFAULT_ETA_MINUTES = 45

export function deliveryFeeFor(subtotalCents: number): number {
  return subtotalCents >= FREE_DELIVERY_THRESHOLD_CENTS ? 0 : DELIVERY_FEE_CENTS
}

/** Código legível para o cliente citar no atendimento. */
export function generateOrderCode(): string {
  return `IC-${Math.floor(100000 + Math.random() * 899999)}`
}

/* ------------------------------------------------------------------ */
/* Fábrica do pedido                                                   */
/* ------------------------------------------------------------------ */

export interface PlaceOrderCommand {
  userId: string
  items: { medicineId: string; quantity: number }[]
  address: DeliveryAddress
  paymentMethod: PaymentMethod
  prescriptionFileName?: string
}

export interface NewOrder {
  userId: string
  code: string
  status: OrderStatus
  items: OrderItem[]
  subtotalCents: number
  deliveryFeeCents: number
  totalCents: number
  paymentMethod: PaymentMethod
  address: DeliveryAddress
  etaMinutes: number
  prescriptionFileName?: string
}

/**
 * Monta um pedido válido a partir do catálogo real.
 *
 * Ponto central de segurança: **preço e nome vêm do catálogo, nunca do cliente**.
 * O frontend envia `unitPriceCents`, mas o valor é descartado — do contrário
 * qualquer um compraria por R$ 0,01 alterando o corpo da requisição.
 *
 * Função pura: recebe comando e catálogo, devolve o pedido ou lança. Não toca
 * em banco, não conhece HTTP, e por isso é testável sem subir nada.
 */
export function buildOrder(command: PlaceOrderCommand, catalog: Medicine[]): NewOrder {
  if (command.items.length === 0) {
    throw new BusinessRuleError('O pedido precisa ter ao menos um item.', 'EMPTY_ORDER')
  }

  const byId = new Map(catalog.map((medicine) => [medicine.id, medicine]))
  const items: OrderItem[] = []
  let needsPrescription = false

  for (const line of command.items) {
    const medicine = byId.get(line.medicineId)

    if (!medicine) {
      throw new BusinessRuleError(
        `Medicamento ${line.medicineId} não está mais disponível.`,
        'MEDICINE_NOT_FOUND',
      )
    }

    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      throw new BusinessRuleError(
        `Quantidade inválida para ${medicine.name}.`,
        'INVALID_QUANTITY',
      )
    }

    if (line.quantity > MAX_QUANTITY_PER_ITEM) {
      throw new BusinessRuleError(
        `Máximo de ${MAX_QUANTITY_PER_ITEM} unidades por item (${medicine.name}).`,
        'QUANTITY_LIMIT_EXCEEDED',
      )
    }

    if (!hasStockFor(medicine, line.quantity)) {
      throw new BusinessRuleError(
        `Estoque insuficiente para ${medicine.name}: restam ${medicine.stock}.`,
        'INSUFFICIENT_STOCK',
      )
    }

    if (medicine.requiresPrescription) needsPrescription = true

    items.push({
      medicineId: medicine.id,
      name: medicine.name,
      quantity: line.quantity,
      unitPriceCents: medicine.priceCents,
    })
  }

  if (needsPrescription && !command.prescriptionFileName?.trim()) {
    throw new BusinessRuleError(
      'O pedido contém itens que exigem receita médica.',
      'PRESCRIPTION_REQUIRED',
    )
  }

  const subtotalCents = items.reduce(
    (total, item) => total + item.unitPriceCents * item.quantity,
    0,
  )
  const deliveryFeeCents = deliveryFeeFor(subtotalCents)

  return {
    userId: command.userId,
    code: generateOrderCode(),
    status: 'confirmado',
    items,
    subtotalCents,
    deliveryFeeCents,
    totalCents: subtotalCents + deliveryFeeCents,
    paymentMethod: command.paymentMethod,
    address: command.address,
    etaMinutes: DEFAULT_ETA_MINUTES,
    prescriptionFileName: command.prescriptionFileName?.trim() || undefined,
  }
}
