import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Junta classes do Tailwind resolvendo conflitos (padrão shadcn/ui). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Simula latência de rede nos repositórios mock. */
export function delay(ms = 400) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}
