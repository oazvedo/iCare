import { Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'

import { PrismaService } from '../../../shared/prisma/prisma.service'
import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'
import type { PharmacyRepository } from '../../../domain/interfaces/pharmacies/pharmacy-repository.interface'
import type { CreatePharmacyDto } from '../../../application/dtos/pharmacy/create-pharmacy-dto'
import { toDomainPharmacy } from './pharmacy.mapper'

@Injectable()
export class PrismaPharmacyRepository implements PharmacyRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Pharmacy | null> {
    const row = await this.prisma.pharmacy.findUnique({ where: { id } })
    return row ? toDomainPharmacy(row) : null
  }

  async findMany(): Promise<Pharmacy[]> {
    const rows = await this.prisma.pharmacy.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return rows.map(toDomainPharmacy)
  }

  async findByCnpj(cnpj: string): Promise<Pharmacy | null> {
    const row = await this.prisma.pharmacy.findUnique({ where: { cnpj } })
    return row ? toDomainPharmacy(row) : null
  }

  async findByEmail(email: string): Promise<Pharmacy | null> {
    const row = await this.prisma.pharmacy.findUnique({ where: { email } })
    return row ? toDomainPharmacy(row) : null
  }

  async create(dto: CreatePharmacyDto): Promise<Pharmacy> {
    const row = await this.prisma.pharmacy.create({
      data: {
        id: randomUUID(),
        name: dto.name,
        cnpj: dto.cnpj,
        email: dto.email,
        phone: dto.phone,
        zipCode: dto.zipCode,
        street: dto.street,
        number: dto.number,
        complement: dto.complement,
        district: dto.district,
        city: dto.city,
        state: dto.state,
      },
    })
    return toDomainPharmacy(row)
  }
}
