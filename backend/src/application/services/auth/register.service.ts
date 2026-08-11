import { Inject, Injectable } from '@nestjs/common'

import { ConflictError } from '../../../shared/domain/domain-error'

import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/interfaces/auth/user-repository.interface'
import type { Session } from '../../../domain/entities/auth/user'
import { PASSWORD_HASHER, type PasswordHasher } from '../../interfaces/auth/password-hasher.interface'
import { TOKEN_SERVICE, type TokenService } from '../../interfaces/auth/token-service.interface'
import type { RegisterService as IRegisterService } from '../../interfaces/auth/register-service.interface'

@Injectable()
export class RegisterService implements IRegisterService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: PasswordHasher,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
  ) {}

  async execute(name: string, email: string, password: string): Promise<Session> {
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await this.users.findByEmail(normalizedEmail)
    if (existingUser) throw new ConflictError('Este e-mail já está cadastrado')

    const passwordHash = await this.hasher.hash(password)

    const user = await this.users.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    })

    const accessToken = await this.tokens.signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      pharmacyId: user.pharmacyId,
    })
    const refreshToken = await this.tokens.signRefreshToken({ sub: user.id })

    return { user, accessToken, refreshToken }
  }
}
