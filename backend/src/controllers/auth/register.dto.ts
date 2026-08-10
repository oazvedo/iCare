import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator'

export class RegisterDto {
  @ApiProperty({ example: 'João Silva' })
  @IsString()
  @MaxLength(120)
  name!: string

  @ApiProperty({ example: 'usuario@icare.com' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email!: string

  @ApiProperty({ minLength: 6, maxLength: 72 })
  @IsString()
  @MinLength(6, { message: 'A senha deve ter ao menos 6 caracteres' })
  @MaxLength(72, { message: 'Senha muito longa' })
  password!: string

  @ApiProperty({ minLength: 6, maxLength: 72 })
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  confirmPassword!: string
}
