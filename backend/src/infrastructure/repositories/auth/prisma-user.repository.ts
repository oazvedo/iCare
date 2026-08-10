import { Injectable } from '@nestjs/common'

import { PrismaService } from '../../../shared/prisma/prisma.service'

import type { UserRepository } from '../../../domain/interfaces/auth/user-repository.interface'
import type { User, UserWithCredentials } from '../../../domain/entities/auth/user'

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<UserWithCredentials | null> {
    const row = await this.prisma.user.findUnique({ where: { email } })
    if (!row) return null

    return {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone ?? undefined,
      passwordHash: row.passwordHash,
    }
  }

  async findById(id: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { id } })
    if (!row) return null

    return {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone ?? undefined,
    }
  }

  async create(data: { name: string; email: string; passwordHash: string }): Promise<User> {
    const row = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
      },
    })

    return {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone ?? undefined,
    }
  }
}
