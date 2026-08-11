import type {
  Pharmacy as PrismaPharmacy,
  PharmacyStatus as PrismaStatus,
} from '@prisma/client'

import type { Pharmacy, PharmacyStatus } from '../../../domain/entities/pharmacies/pharmacy'

const STATUS_TO_DOMAIN: Record<PrismaStatus, PharmacyStatus> = {
  PENDENTE: 'pendente',
  APROVADA: 'aprovada',
  REJEITADA: 'rejeitada',
}

const STATUS_TO_PRISMA = invert(STATUS_TO_DOMAIN)

export function toDomainPharmacy(row: PrismaPharmacy): Pharmacy {
  return {
    id: row.id,
    name: row.name,
    cnpj: row.cnpj,
    email: row.email,
    phone: row.phone ?? undefined,
    status: STATUS_TO_DOMAIN[row.status],
    zipCode: row.zipCode,
    street: row.street,
    number: row.number,
    complement: row.complement ?? undefined,
    district: row.district,
    city: row.city,
    state: row.state,
  }
}

export function toPrismaStatus(status: PharmacyStatus): PrismaStatus {
  return STATUS_TO_PRISMA[status]
}

function invert<K extends string, V extends string>(map: Record<K, V>): Record<V, K> {
  return Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key])) as Record<
    V,
    K
  >
}
