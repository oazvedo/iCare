import { Injectable } from '@nestjs/common'

import { PrismaService } from '../../../shared/prisma/prisma.service'

import type { UserRepository } from '../../../domain/interfaces/auth/user-repository.interface'
import type { User, UserWithCredentials } from '../../../domain/entities/auth/user'
import { toDomainUser } from './user.mapper'

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<UserWithCredentials | null> {
    const row = await this.prisma.user.findUnique({ where: { email } })
    if (!row) return null

    return {
      ...toDomainUser(row),
      passwordHash: row.passwordHash,
    }
  }

  async findById(id: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { id } })
    if (!row) return null

    return toDomainUser(row)
  }

  async create(data: { name: string; email: string; passwordHash: string }): Promise<User> {
    const row = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
      },
    })

    return toDomainUser(row)
  }
}
