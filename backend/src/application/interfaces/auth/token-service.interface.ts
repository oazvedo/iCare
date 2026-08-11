import type { UserRole } from '../../../domain/entities/auth/user'

export interface TokenService {
  signAccessToken(payload: { sub: string; email: string; role: UserRole; pharmacyId?: string }): Promise<string>
  signRefreshToken(payload: { sub: string }): Promise<string>
  verifyRefreshToken(token: string): Promise<{ sub: string } | null>
}

export const TOKEN_SERVICE = Symbol('TokenService')
