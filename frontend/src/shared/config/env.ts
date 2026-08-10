/**
 * Único ponto de leitura de variáveis de ambiente.
 * Nenhuma outra camada deve tocar em `import.meta.env`.
 */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  /** `mock` roda 100% offline com repositórios em memória. */
  apiMode: (import.meta.env.VITE_API_MODE ?? 'mock') as 'mock' | 'http',
  isMock: (import.meta.env.VITE_API_MODE ?? 'mock') === 'mock',
} as const
