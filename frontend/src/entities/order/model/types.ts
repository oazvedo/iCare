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
  /** Minutos estimados até a entrega. */
  etaMinutes: number
  createdAt: string
  prescriptionFileName?: string
}

/** Dados que a camada de aplicação envia para criar um pedido. */
export interface PlaceOrderInput {
  items: OrderItem[]
  address: DeliveryAddress
  paymentMethod: PaymentMethod
  prescriptionFileName?: string
}

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pendente: 'Aguardando pagamento',
  confirmado: 'Pedido confirmado',
  separando: 'Separando na farmácia',
  'a-caminho': 'A caminho',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  pix: 'Pix',
  credito: 'Cartão de crédito',
  debito: 'Cartão de débito',
  dinheiro: 'Dinheiro na entrega',
}
