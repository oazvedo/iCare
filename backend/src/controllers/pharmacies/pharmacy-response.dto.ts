import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import type { Pharmacy, PharmacyStatus } from '../../domain/entities/pharmacies/pharmacy'

const STATUS_VALUES: PharmacyStatus[] = ['pendente', 'aprovada', 'rejeitada']

export class PharmacyResponseDto implements Pharmacy {
  @ApiProperty()
  id!: string

  @ApiProperty()
  name!: string

  @ApiProperty()
  cnpj!: string

  @ApiProperty()
  email!: string

  @ApiPropertyOptional()
  phone?: string

  @ApiProperty({ enum: STATUS_VALUES })
  status!: PharmacyStatus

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
