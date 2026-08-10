import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { setAuthToken } from '@/shared/api/http'

import type { Session, User } from './types'

interface SessionState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  signIn: (session: Session) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  signOut: () => void
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      signIn: ({ user, accessToken, refreshToken }) => {
        setAuthToken(accessToken)
        set({ user, accessToken, refreshToken, isAuthenticated: true })
      },

      setTokens: (accessToken, refreshToken) => {
        setAuthToken(accessToken)
        set({ accessToken, refreshToken })
      },

      signOut: () => {
        setAuthToken(null)
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false })
      },
    }),
    {
      name: 'icare:session',
      onRehydrateStorage: () => (state) => setAuthToken(state?.accessToken ?? null),
    },
  ),
)
