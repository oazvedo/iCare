import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'

import { AuthController } from '../../api/auth/auth.controller'
import { JwtAuthGuard } from '../../api/auth/jwt-auth.guard'
import { LoginUseCase } from '../../application/login.use-case'
import { PASSWORD_HASHER, TOKEN_SERVICE, USER_REPOSITORY } from '../../domain/auth/ports'
import { BcryptPasswordHasher } from '../../infrastructure/auth/bcrypt-password-hasher'
import { JwtTokenService } from '../../infrastructure/auth/jwt-token.service'
import { PrismaUserRepository } from '../../infrastructure/auth/prisma-user.repository'

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN') ?? '7d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    JwtAuthGuard,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
    { provide: PASSWORD_HASHER, useClass: BcryptPasswordHasher },
    { provide: TOKEN_SERVICE, useClass: JwtTokenService },
  ],
  // JwtModule é reexportado para o guard funcionar dentro do módulo de pedidos.
  exports: [JwtAuthGuard, JwtModule],
})
export class AuthModule {}
