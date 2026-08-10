export interface TokenService {
  sign(payload: { sub: string; email: string }): Promise<string>
}

export const TOKEN_SERVICE = Symbol('TokenService')
