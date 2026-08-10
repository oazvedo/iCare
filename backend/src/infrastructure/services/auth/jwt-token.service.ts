import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

import type { TokenService } from '../../../application/interfaces/auth/token-service.interface'

@Injectable()
export class JwtTokenService implements TokenService {
  constructor(private readonly jwt: JwtService) {}

  signAccessToken(payload: { sub: string; email: string }): Promise<string> {
    return this.jwt.signAsync(payload, { expiresIn: '15m' })
  }

  signRefreshToken(payload: { sub: string }): Promise<string> {
    return this.jwt.signAsync(payload, { expiresIn: '7d' })
  }

  async verifyRefreshToken(token: string): Promise<{ sub: string } | null> {
    try {
      const decoded = await this.jwt.verifyAsync(token)
      return { sub: decoded.sub }
    } catch {
      return null
    }
  }
}
