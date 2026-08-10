import type { User, UserWithCredentials } from '../../entities/auth/user'

export interface UserRepository {
  findByEmail(email: string): Promise<UserWithCredentials | null>
  findById(id: string): Promise<User | null>
}

export const USER_REPOSITORY = Symbol('UserRepository')
