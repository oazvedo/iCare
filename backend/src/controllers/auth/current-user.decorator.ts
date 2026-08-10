import { createParamDecorator, type ExecutionContext } from '@nestjs/common'

import { UnauthorizedError } from '../../shared/domain/domain-error'
import type { AuthenticatedRequest } from './jwt-auth.guard'

/** Evita repetir `request.user!.id` em todo controller protegido. */
export const CurrentUserId = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
  if (!request.user) throw new UnauthorizedError('Requisição sem usuário autenticado.')
  return request.user.id
})
