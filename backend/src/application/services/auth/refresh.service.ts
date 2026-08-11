import { Inject, Injectable } from '@nestjs/common'

import { UnauthorizedError } from '../../../shared/domain/domain-error'

import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/interfaces/auth/user-repository.interface'
import type { Session } from '../../../domain/entities/auth/user'
import { TOKEN_SERVICE, type TokenService } from '../../interfaces/auth/token-service.interface'
import type { RefreshService as IRefreshService } from '../../interfaces/auth/refresh-service.interface'

@Injectable()
export class RefreshService implements IRefreshService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
  ) {}

  async execute(refreshToken: string): Promise<Session> {
    const payload = await this.tokens.verifyRefreshToken(refreshToken)
    if (!payload) throw new UnauthorizedError('Refresh token inválido ou expirado')

    const user = await this.users.findById(payload.sub)
    if (!user) throw new UnauthorizedError()

    const accessToken = await this.tokens.signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      pharmacyId: user.pharmacyId,
    })
    const newRefreshToken = await this.tokens.signRefreshToken({ sub: user.id })

    return { user, accessToken, refreshToken: newRefreshToken }
  }
}
