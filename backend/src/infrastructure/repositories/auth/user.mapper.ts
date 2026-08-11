import type { User as PrismaUser, UserRole as PrismaRole } from '@prisma/client'
import type { User, UserRole } from '../../../domain/entities/auth/user'

const ROLE_TO_DOMAIN: Record<PrismaRole, UserRole> = {
  CLIENTE: 'cliente',
  FARMACEUTICO: 'farmaceutico',
  ADMIN: 'admin',
}

const ROLE_TO_PRISMA = invert(ROLE_TO_DOMAIN)

export function toDomainUser(row: PrismaUser): User {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    role: ROLE_TO_DOMAIN[row.role],
    pharmacyId: row.pharmacyId ?? undefined,
  }
}

export function toPrismaRole(role: UserRole): PrismaRole {
  return ROLE_TO_PRISMA[role]
}

function invert<K extends string, V extends string>(map: Record<K, V>): Record<V, K> {
  return Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key])) as Record<
    V,
    K
  >
}
