import type { Credentials, RegisterPayload, Session } from './types'

export interface AuthRepository {
  signIn(credentials: Credentials): Promise<Session>
  signUp(payload: RegisterPayload): Promise<Session>
  signOut(): Promise<void>
}
