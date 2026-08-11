import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { Request } from 'express'

import type { UserRole } from '../../domain/entities/auth/user'
import { UnauthorizedError } from '../../shared/domain/domain-error'

export interface AuthenticatedRequest extends Request {
  user?: { id: string; email: string; role: UserRole; pharmacyId?: string }
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const [scheme, token] = request.headers.authorization?.split(' ') ?? []

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedError('Token de acesso ausente.')
    }

    try {
      const payload = await this.jwt.verifyAsync<{
        sub: string
        email: string
        role: UserRole
        pharmacyId?: string
      }>(token)
      request.user = { id: payload.sub, email: payload.email, role: payload.role, pharmacyId: payload.pharmacyId }
      return true
    } catch {
      throw new UnauthorizedError('Token inválido ou expirado.')
    }
  }
}
