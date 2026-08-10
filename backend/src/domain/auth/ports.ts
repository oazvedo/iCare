import type { User, UserWithCredentials } from './user'

export interface UserRepository {
  findByEmail(email: string): Promise<UserWithCredentials | null>
  findById(id: string): Promise<User | null>
}

/** Trocar bcrypt por argon2 é trocar o adaptador — o caso de uso não muda. */
export interface PasswordHasher {
  hash(plain: string): Promise<string>
  compare(plain: string, hash: string): Promise<boolean>
}

export interface TokenService {
  sign(payload: { sub: string; email: string }): Promise<string>
}

export const USER_REPOSITORY = Symbol('UserRepository')
export const PASSWORD_HASHER = Symbol('PasswordHasher')
export const TOKEN_SERVICE = Symbol('TokenService')
