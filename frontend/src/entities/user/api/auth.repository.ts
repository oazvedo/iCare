import { env } from '@/shared/config/env'
import { delay } from '@/shared/lib/utils'
import { http } from '@/shared/api/http'

import type { AuthRepository } from '../model/ports'
import type { Credentials, RegisterPayload, Session } from '../model/types'

/**
 * Adaptador mock: aceita qualquer e-mail válido com senha de 6+ caracteres.
 * Troque por Firebase/Supabase/API própria sem tocar na UI — só nesta função.
 */
const mockRepository: AuthRepository = {
  async signIn({ email }: Credentials) {
    await delay(700)
    const [handle] = email.split('@')
    return {
      accessToken: `mock-access-${crypto.randomUUID()}`,
      refreshToken: `mock-refresh-${crypto.randomUUID()}`,
      user: {
        id: 'user-mock-1',
        name: handle.replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
      },
    }
  },
  async signUp({ name, email }: RegisterPayload) {
    await delay(800)
    return {
      accessToken: `mock-access-${crypto.randomUUID()}`,
      refreshToken: `mock-refresh-${crypto.randomUUID()}`,
      user: {
        id: `user-mock-${crypto.randomUUID()}`,
        name,
        email,
      },
    }
  },
  async refresh() {
    await delay(300)
    return {
      accessToken: `mock-access-${crypto.randomUUID()}`,
      refreshToken: `mock-refresh-${crypto.randomUUID()}`,
      user: {
        id: 'user-mock-1',
        name: 'Mock User',
        email: 'mock@example.com',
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
  async signUp(payload) {
    const { data } = await http.post<Session>('/auth/register', payload)
    return data
  },
  async refresh(refreshToken) {
    const { data } = await http.post<Session>('/auth/refresh', { refreshToken })
    return data
  },
  async signOut() {
    await http.post('/auth/logout')
  },
}

export const authRepository: AuthRepository = env.isMock ? mockRepository : httpRepository
