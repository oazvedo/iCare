import type { Session } from '../../../domain/entities/auth/user'

export interface RefreshService {
  execute(refreshToken: string): Promise<Session>
}

export const REFRESH_SERVICE = Symbol('RefreshService')
