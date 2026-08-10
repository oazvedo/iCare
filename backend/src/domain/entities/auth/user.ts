export interface User {
  id: string
  name: string
  email: string
  phone?: string
}

/** Só a infraestrutura de auth enxerga o hash — ele nunca sai da API. */
export interface UserWithCredentials extends User {
  passwordHash: string
}

export interface Session {
  user: User
  accessToken: string
  refreshToken: string
}

/** Remove o hash antes de qualquer coisa cruzar a fronteira da aplicação. */
export function toPublicUser(user: UserWithCredentials): User {
  const { passwordHash: _passwordHash, ...publicUser } = user
  return publicUser
}
