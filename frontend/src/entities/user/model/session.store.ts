import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { setAuthToken } from '@/shared/api/http'

import type { Session, User } from './types'

interface SessionState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  signIn: (session: Session) => void
  signOut: () => void
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      signIn: ({ user, token }) => {
        setAuthToken(token)
        set({ user, token, isAuthenticated: true })
      },

      signOut: () => {
        setAuthToken(null)
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'icare:session',
      // Ao reidratar do storage, o token volta para o cliente HTTP.
      onRehydrateStorage: () => (state) => setAuthToken(state?.token ?? null),
    },
  ),
)
