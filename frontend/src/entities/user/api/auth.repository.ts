import { env } from '@/shared/config/env'
import { delay } from '@/shared/lib/utils'
import { http } from '@/shared/api/http'

import type { AuthRepository } from '../model/ports'
import type { Credentials, Session } from '../model/types'

/**
 * Adaptador mock: aceita qualquer e-mail válido com senha de 6+ caracteres.
 * Troque por Firebase/Supabase/API própria sem tocar na UI — só nesta função.
 */
const mockRepository: AuthRepository = {
  async signIn({ email }: Credentials) {
    await delay(700)
    const [handle] = email.split('@')
    return {
      token: `mock-token-${crypto.randomUUID()}`,
      user: {
        id: 'user-mock-1',
        name: handle.replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
      },
    }
  },
  async signOut() {
    await delay(150)
  },
}

const httpRepository: AuthRepository = {
  async signIn(credentials) {
    const { data } = await http.post<Session>('/auth/login', credentials)
    return data
  },
  async signOut() {
    await http.post('/auth/logout')
  },
}

export const authRepository: AuthRepository = env.isMock ? mockRepository : httpRepository
