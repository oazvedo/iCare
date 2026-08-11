import { createParamDecorator, type ExecutionContext } from '@nestjs/common'

import type { User } from '../../domain/entities/auth/user'
import { UnauthorizedError } from '../../shared/domain/domain-error'
import type { AuthenticatedRequest } from './jwt-auth.guard'

/** Evita repetir `request.user!.id` em todo controller protegido. */
export const CurrentUserId = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
  if (!request.user) throw new UnauthorizedError('Requisição sem usuário autenticado.')
  return request.user.id
})

/** Retorna o objeto `User` completo do `request.user` (role e pharmacyId do JWT). */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): Pick<User, 'role' | 'pharmacyId'> & { id: string } => {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    if (!request.user) throw new UnauthorizedError('Requisição sem usuário autenticado.')
    return {
      id: request.user.id,
      role: request.user.role,
      pharmacyId: request.user.pharmacyId,
    }
  },
)
