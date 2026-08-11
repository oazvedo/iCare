import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

import type { Session, User, UserRole } from '../../domain/entities/auth/user'

const ROLE_VALUES: UserRole[] = ['cliente', 'farmaceutico', 'admin']

export class UserResponseDto implements User {
  @ApiProperty()
  id!: string

  @ApiProperty()
  name!: string

  @ApiProperty()
  email!: string

  @ApiPropertyOptional()
  phone?: string

  @ApiProperty({ enum: ROLE_VALUES })
  role!: UserRole

  @ApiPropertyOptional()
  pharmacyId?: string
}

/** Espelha `Session` só para gerar o schema no Swagger — nunca instanciado. */
export class SessionResponseDto implements Session {
  @ApiProperty({ type: UserResponseDto })
  user!: User

  @ApiProperty({ description: 'JWT access token (15m expiration)' })
  accessToken!: string

  @ApiProperty({ description: 'JWT refresh token (7d expiration)' })
  refreshToken!: string
}
