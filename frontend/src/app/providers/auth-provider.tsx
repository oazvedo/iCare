import { useEffect } from 'react'

import { initializeAuth } from '@/shared/api/http'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initializeAuth().catch(console.error)
  }, [])

  return children
}
