import {
  Catch,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common'
import type { Response } from 'express'

import {
  BusinessRuleError,
  ConflictError,
  DomainError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from '../domain/domain-error'

/**
 * Única ponte entre erro de domínio e HTTP.
 *
 * Graças a ele, nenhuma regra de negócio precisa importar `HttpException` —
 * o domínio permanece ignorante quanto ao transporte.
 */
@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter<DomainError> {
  private readonly logger = new Logger(DomainExceptionFilter.name)

  catch(exception: DomainError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>()
    const status = this.statusFor(exception)

    if (status >= 500) this.logger.error(exception.message, exception.stack)

    response.status(status).json({
      statusCode: status,
      code: exception.code,
      message: exception.message,
    })
  }

  private statusFor(exception: DomainError): number {
    if (exception instanceof NotFoundError) return HttpStatus.NOT_FOUND
    if (exception instanceof UnauthorizedError) return HttpStatus.UNAUTHORIZED
    if (exception instanceof ForbiddenError) return HttpStatus.FORBIDDEN
    if (exception instanceof ConflictError) return HttpStatus.CONFLICT
    if (exception instanceof BusinessRuleError) return HttpStatus.UNPROCESSABLE_ENTITY
    return HttpStatus.INTERNAL_SERVER_ERROR
  }
}
