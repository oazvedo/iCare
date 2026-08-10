import { Inject, Injectable } from '@nestjs/common'

import { UnauthorizedError } from '../shared/domain/domain-error'

import {
  PASSWORD_HASHER,
  TOKEN_SERVICE,
  USER_REPOSITORY,
  type PasswordHasher,
  type TokenService,
  type UserRepository,
} from '../domain/auth/ports'
import { toPublicUser, type Session } from '../domain/auth/user'

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: PasswordHasher,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
  ) {}

  async execute(email: string, password: string): Promise<Session> {
    const user = await this.users.findByEmail(email.trim().toLowerCase())

    // Mesma mensagem para e-mail inexistente e senha errada: distinguir os dois
    // casos entrega ao atacante quais e-mails estão cadastrados.
    if (!user) throw new UnauthorizedError()

    const passwordMatches = await this.hasher.compare(password, user.passwordHash)
    if (!passwordMatches) throw new UnauthorizedError()

    const token = await this.tokens.sign({ sub: user.id, email: user.email })

    return { user: toPublicUser(user), token }
  }
}
