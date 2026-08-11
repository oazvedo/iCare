/**
 * Erros de domínio.
 *
 * O domínio não conhece HTTP: ele lança estes erros e o filtro global na camada
 * de API os traduz em status codes. Assim as regras de negócio continuam
 * testáveis fora de um servidor e reutilizáveis em outro transporte.
 */
export class DomainError extends Error {
  constructor(
    message: string,
    readonly code: string,
  ) {
    super(message)
    this.name = new.target.name
  }
}

/** Recurso inexistente — vira 404. */
export class NotFoundError extends DomainError {
  constructor(message: string) {
    super(message, 'NOT_FOUND')
  }
}

/** Regra de negócio violada — vira 422. */
export class BusinessRuleError extends DomainError {
  constructor(message: string, code = 'BUSINESS_RULE_VIOLATION') {
    super(message, code)
  }
}

/** Credencial inválida ou ausente — vira 401. */
export class UnauthorizedError extends DomainError {
  constructor(message = 'Credenciais inválidas.') {
    super(message, 'UNAUTHORIZED')
  }
}

/** Recurso já existe — vira 409. */
export class ConflictError extends DomainError {
  constructor(message: string) {
    super(message, 'CONFLICT')
  }
}

/** Autenticado, mas sem permissão para o recurso — vira 403. */
export class ForbiddenError extends DomainError {
  constructor(message = 'Você não tem permissão para esta ação.') {
    super(message, 'FORBIDDEN')
  }
}
