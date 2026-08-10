import { useMutation } from '@tanstack/react-query'

import { authRepository, useSessionStore } from '@/entities/user'

import type { RegisterFormValues } from './schema'

export function useRegister(onSuccess?: () => void) {
  const signIn = useSessionStore((state) => state.signIn)

  return useMutation({
    mutationFn: (values: RegisterFormValues) => authRepository.signUp(values),
    onSuccess: (session) => {
      signIn(session)
      onSuccess?.()
    },
  })
}
