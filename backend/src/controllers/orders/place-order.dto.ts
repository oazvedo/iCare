import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {
  ArrayMinSize,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator'

import type { PaymentMethod } from '../../domain/entities/orders/order'

const PAYMENT_METHODS: PaymentMethod[] = ['pix', 'credito', 'debito', 'dinheiro']

export class DeliveryAddressDto {
  @ApiProperty()
  @IsString()
  @MinLength(1)
  zipCode!: string

  @ApiProperty()
  @IsString()
  @MinLength(1)
  street!: string

  @ApiProperty()
  @IsString()
  @MinLength(1)
  number!: string

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  complement?: string

  @ApiProperty()
  @IsString()
  @MinLength(1)
  district!: string

  @ApiProperty()
  @IsString()
  @MinLength(1)
  city!: string

  @ApiProperty()
  @IsString()
  @MinLength(1)
  state!: string
}

export class OrderItemInputDto {
  @ApiProperty()
  @IsString()
  @MinLength(1)
  medicineId!: string

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  quantity!: number
}

export class PlaceOrderDto {
  @ApiProperty({ type: [OrderItemInputDto] })
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items!: OrderItemInputDto[]

  @ApiProperty({ type: DeliveryAddressDto })
  @ValidateNested()
  @Type(() => DeliveryAddressDto)
  address!: DeliveryAddressDto

  @ApiProperty({ enum: PAYMENT_METHODS })
  @IsIn(PAYMENT_METHODS)
  paymentMethod!: PaymentMethod

  @ApiPropertyOptional({ description: 'Nome do arquivo de receita, se exigida' })
  @IsOptional()
  @IsString()
  prescriptionFileName?: string
}
