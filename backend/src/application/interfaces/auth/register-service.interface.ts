import type { Session } from '../../../domain/entities/auth/user'

export interface RegisterService {
  execute(name: string, email: string, password: string): Promise<Session>
}

export const REGISTER_SERVICE = Symbol('RegisterService')
