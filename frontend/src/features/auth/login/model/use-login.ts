import { useMutation } from '@tanstack/react-query'

import { authRepository, useSessionStore } from '@/entities/user'

import type { LoginFormValues } from './schema'

/**
 * Caso de uso "autenticar": orquestra repositório + estado de sessão.
 * A UI não sabe de onde vem o token.
 */
export function useLogin(onSuccess?: () => void) {
  const signIn = useSessionStore((state) => state.signIn)

  return useMutation({
    mutationFn: (values: LoginFormValues) => authRepository.signIn(values),
    onSuccess: (session) => {
      signIn(session)
      onSuccess?.()
    },
  })
}
