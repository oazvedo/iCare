import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule, type JwtSignOptions } from '@nestjs/jwt'

import { AuthController } from '../controllers/auth/auth.controller'
import { JwtAuthGuard } from '../controllers/auth/jwt-auth.guard'
import { LoginService } from '../application/services/auth/login.service'
import { RegisterService } from '../application/services/auth/register.service'
import { RefreshService } from '../application/services/auth/refresh.service'
import { LOGIN_SERVICE } from '../application/interfaces/auth/login-service.interface'
import { REGISTER_SERVICE } from '../application/interfaces/auth/register-service.interface'
import { REFRESH_SERVICE } from '../application/interfaces/auth/refresh-service.interface'
import { PASSWORD_HASHER } from '../application/interfaces/auth/password-hasher.interface'
import { TOKEN_SERVICE } from '../application/interfaces/auth/token-service.interface'
import { USER_REPOSITORY } from '../domain/interfaces/auth/user-repository.interface'
import { BcryptPasswordHasher } from '../infrastructure/services/auth/bcrypt-password-hasher'
import { JwtTokenService } from '../infrastructure/services/auth/jwt-token.service'
import { PrismaUserRepository } from '../infrastructure/repositories/auth/prisma-user.repository'

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: (config.get<string>('JWT_EXPIRES_IN') ?? '7d') as JwtSignOptions['expiresIn'],
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    JwtAuthGuard,
    { provide: LOGIN_SERVICE, useClass: LoginService },
    { provide: REGISTER_SERVICE, useClass: RegisterService },
    { provide: REFRESH_SERVICE, useClass: RefreshService },
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
    { provide: PASSWORD_HASHER, useClass: BcryptPasswordHasher },
    { provide: TOKEN_SERVICE, useClass: JwtTokenService },
  ],
  // JwtModule é reexportado para o guard funcionar dentro do módulo de pedidos.
  exports: [JwtAuthGuard, JwtModule],
})
export class AuthModule {}
