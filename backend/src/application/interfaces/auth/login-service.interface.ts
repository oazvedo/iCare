import type { Session } from '../../../domain/entities/auth/user'

export interface LoginService {
  execute(email: string, password: string): Promise<Session>
}

export const LOGIN_SERVICE = Symbol('LoginService')
