import axios from 'axios'

import { env } from '@/shared/config/env'

/**
 * Único cliente HTTP da aplicação (adaptador de infraestrutura).
 * Casos de uso e componentes nunca importam axios diretamente.
 */
export const http = axios.create({
  baseURL: env.apiUrl,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
})

let authToken: string | null = null
let refreshToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
}

export function setRefreshToken(token: string | null) {
  refreshToken = token
}

http.interceptors.request.use((config) => {
  if (authToken) config.headers.Authorization = `Bearer ${authToken}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && refreshToken && !originalRequest._retried) {
      originalRequest._retried = true

      try {
        const { authRepository } = await import('@/entities/user/api/auth.repository')
        const { useSessionStore } = await import('@/entities/user/model/session.store')

        const session = await authRepository.refresh(refreshToken)
        const store = useSessionStore.getState()
        store.setTokens(session.accessToken, session.refreshToken)

        setRefreshToken(session.refreshToken)
        originalRequest.headers.Authorization = `Bearer ${session.accessToken}`

        return http(originalRequest)
      } catch {
        const { useSessionStore } = await import('@/entities/user/model/session.store')
        useSessionStore.getState().signOut()
        return Promise.reject(toApiError(error))
      }
    }

    return Promise.reject(toApiError(error))
  },
)

export async function initializeAuth() {
  const { useSessionStore } = await import('@/entities/user/model/session.store')
  const state = useSessionStore.getState()
  setAuthToken(state.accessToken)
  setRefreshToken(state.refreshToken)
}

export interface ApiError {
  status: number
  message: string
}

function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    return {
      status: error.response?.status ?? 0,
      message:
        (error.response?.data as { message?: string } | undefined)?.message ??
        error.message ??
        'Falha de comunicação com o servidor.',
    }
  }
  return { status: 0, message: 'Erro inesperado.' }
}
