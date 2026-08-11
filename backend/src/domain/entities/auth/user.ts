export type UserRole = 'cliente' | 'farmaceutico' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  pharmacyId?: string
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

/** Farmacêutico só gerencia recursos da própria farmácia; admin gerencia qualquer uma. */
export function canManagePharmacy(actor: Pick<User, 'role' | 'pharmacyId'>, pharmacyId: string): boolean {
  if (actor.role === 'admin') return true
  return actor.role === 'farmaceutico' && actor.pharmacyId === pharmacyId
}
