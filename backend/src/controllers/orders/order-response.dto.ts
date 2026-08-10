import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

import type {
  DeliveryAddress,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
} from '../../domain/entities/orders/order'

const STATUS_VALUES: OrderStatus[] = [
  'pendente',
  'confirmado',
  'separando',
  'a-caminho',
  'entregue',
  'cancelado',
]

const PAYMENT_METHOD_VALUES: PaymentMethod[] = ['pix', 'credito', 'debito', 'dinheiro']

export class DeliveryAddressResponseDto implements DeliveryAddress {
  @ApiProperty()
  zipCode!: string

  @ApiProperty()
  street!: string

  @ApiProperty()
  number!: string

  @ApiPropertyOptional()
  complement?: string

  @ApiProperty()
  district!: string

  @ApiProperty()
  city!: string

  @ApiProperty()
  state!: string
}

export class OrderItemResponseDto implements OrderItem {
  @ApiProperty()
  medicineId!: string

  @ApiProperty()
  name!: string

  @ApiProperty()
  quantity!: number

  @ApiProperty({ description: 'Preço unitário em centavos' })
  unitPriceCents!: number
}

/** Espelha `Order` só para gerar o schema no Swagger — nunca instanciado. */
export class OrderResponseDto implements Order {
  @ApiProperty()
  id!: string

  @ApiProperty()
  code!: string

  @ApiProperty({ enum: STATUS_VALUES })
  status!: OrderStatus

  @ApiProperty({ type: [OrderItemResponseDto] })
  items!: OrderItem[]

  @ApiProperty({ description: 'Subtotal em centavos' })
  subtotalCents!: number

  @ApiProperty({ description: 'Taxa de entrega em centavos' })
  deliveryFeeCents!: number

  @ApiProperty({ description: 'Total em centavos' })
  totalCents!: number

  @ApiProperty({ enum: PAYMENT_METHOD_VALUES })
  paymentMethod!: PaymentMethod

  @ApiProperty({ type: DeliveryAddressResponseDto })
  address!: DeliveryAddress

  @ApiProperty()
  etaMinutes!: number

  @ApiProperty()
  createdAt!: string

  @ApiPropertyOptional()
  prescriptionFileName?: string
}
