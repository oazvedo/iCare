import { Inject, Injectable } from '@nestjs/common'

import { UnauthorizedError } from '../../../shared/domain/domain-error'

import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/interfaces/auth/user-repository.interface'
import { toPublicUser, type Session } from '../../../domain/entities/auth/user'
import { PASSWORD_HASHER, type PasswordHasher } from '../../interfaces/auth/password-hasher.interface'
import { TOKEN_SERVICE, type TokenService } from '../../interfaces/auth/token-service.interface'
import type { LoginService as ILoginService } from '../../interfaces/auth/login-service.interface'

@Injectable()
export class LoginService implements ILoginService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: PasswordHasher,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
  ) {}

  async execute(email: string, password: string): Promise<Session> {
    const user = await this.users.findByEmail(email.trim().toLowerCase())

    if (!user) throw new UnauthorizedError()

    const passwordMatches = await this.hasher.compare(password, user.passwordHash)
    if (!passwordMatches) throw new UnauthorizedError()

    const publicUser = toPublicUser(user)
    const accessToken = await this.tokens.signAccessToken({
      sub: publicUser.id,
      email: publicUser.email,
      role: publicUser.role,
      pharmacyId: publicUser.pharmacyId,
    })
    const refreshToken = await this.tokens.signRefreshToken({ sub: publicUser.id })

    return { user: publicUser, accessToken, refreshToken }
  }
}
