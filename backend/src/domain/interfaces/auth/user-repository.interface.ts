import type { User, UserWithCredentials } from '../../entities/auth/user'

export interface UserRepository {
  findByEmail(email: string): Promise<UserWithCredentials | null>
  findById(id: string): Promise<User | null>
  create(data: { name: string; email: string; passwordHash: string }): Promise<User>
}

export const USER_REPOSITORY = Symbol('UserRepository')
