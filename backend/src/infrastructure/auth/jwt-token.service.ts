import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

import type { TokenService } from '../../domain/auth/ports'

@Injectable()
export class JwtTokenService implements TokenService {
  constructor(private readonly jwt: JwtService) {}

  sign(payload: { sub: string; email: string }): Promise<string> {
    return this.jwt.signAsync(payload)
  }
}
