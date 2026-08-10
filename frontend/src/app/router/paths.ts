/** Fonte única de rotas — nada de string de URL espalhada pelo código. */
export const paths = {
  home: '/',
  catalog: '/catalogo',
  /** Catálogo já filtrado por um termo de busca. */
  catalogSearch: (term: string) =>
    term.trim() ? `/catalogo?${new URLSearchParams({ busca: term.trim() })}` : '/catalogo',
  medicine: (id = ':id') => `/medicamento/${id}`,
  cart: '/carrinho',
  checkout: '/checkout',
  orders: '/pedidos',
  order: (id = ':id') => `/pedidos/${id}`,
  profile: '/perfil',
  login: '/entrar',
  signup: '/cadastro',
} as const
