import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { ForbiddenError } from '../../shared/domain/domain-error'
import { ROLES_KEY } from './roles.decorator'
import type { AuthenticatedRequest } from './jwt-auth.guard'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<string[] | undefined>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ])

    if (!roles) return true

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    if (!request.user || !roles.includes(request.user.role)) {
      throw new ForbiddenError('Você não tem permissão para esta ação.')
    }

    return true
  }
}
