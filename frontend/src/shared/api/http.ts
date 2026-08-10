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

export function setAuthToken(token: string | null) {
  authToken = token
}

http.interceptors.request.use((config) => {
  if (authToken) config.headers.Authorization = `Bearer ${authToken}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(toApiError(error)),
)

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
