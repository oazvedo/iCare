import type { Credentials, Session } from './types'

export interface AuthRepository {
  signIn(credentials: Credentials): Promise<Session>
  signOut(): Promise<void>
}
