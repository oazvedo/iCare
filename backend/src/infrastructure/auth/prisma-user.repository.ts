import { Injectable } from '@nestjs/common'

import { PrismaService } from '../../shared/prisma/prisma.service'

import type { UserRepository } from '../../domain/auth/ports'
import type { User, UserWithCredentials } from '../../domain/auth/user'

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
}
