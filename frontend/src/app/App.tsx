import { RouterProvider } from 'react-router-dom'

import { QueryProvider } from './providers/query-provider'
import { router } from './router/router'

/** Camada `app` do FSD: só compõe providers globais e entrega o roteador. */
export function App() {
  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  )
}
