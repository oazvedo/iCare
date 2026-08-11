import { Injectable } from '@nestjs/common'
import type { Prisma } from '@prisma/client'
import { randomUUID } from 'crypto'

import { PrismaService } from '../../../shared/prisma/prisma.service'

import type { Medicine, MedicineFilters } from '../../../domain/entities/medicines/medicine'
import type { MedicineRepository } from '../../../domain/interfaces/medicines/medicine-repository.interface'
import { toDomainMedicine, toPrismaCategory, toPrismaForm, toPrismaStripe } from './medicine.mapper'
import type { CreateMedicineDto } from '../../../application/dtos/medicine/create-medicine-dto'
import { UpdateMedicineDto } from '../../../application/dtos/medicine/update-medicine-dto'

@Injectable()
export class PrismaMedicineRepository implements MedicineRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findMany(filters: MedicineFilters): Promise<Medicine[]> {
    const where: Prisma.MedicineWhereInput = {
      pharmacy: { status: 'APROVADA' },
    }

    if (filters.category) {
      where.category = toPrismaCategory(filters.category)
    }

    if (filters.search?.trim()) {
      const search = filters.search.trim()
      // `insensitive` cobre a caixa; acento fica por conta do collation do
      // Postgres. Para busca sem acento de verdade, o passo seguinte é unaccent.
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { substance: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { presentation: { contains: search, mode: 'insensitive' } },
      ]
    }

    const rows = await this.prisma.medicine.findMany({
      where,
      orderBy: [{ soldCount: 'desc' }, { name: 'asc' }],
    })

    const medicines = rows.map(toDomainMedicine)

    // "Em promoção" é uma regra do domínio (compareAt > price), não uma coluna.
    // Filtrar em memória mantém a definição num lugar só.
    return filters.onlyOnSale
      ? medicines.filter(
          (medicine) =>
            medicine.compareAtPriceCents != null &&
            medicine.compareAtPriceCents > medicine.priceCents,
        )
      : medicines
  }

  async findById(id: string): Promise<Medicine | null> {
    const row = await this.prisma.medicine.findUnique({ where: { id } })
    return row ? toDomainMedicine(row) : null
  }

  async findByIds(ids: string[]): Promise<Medicine[]> {
    const rows = await this.prisma.medicine.findMany({ where: { id: { in: ids } } })
    return rows.map(toDomainMedicine)
  }

  async decrementStock(items: { medicineId: string; quantity: number }[]): Promise<void> {
    await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.medicine.update({
          where: { id: item.medicineId },
          data: {
            stock: { decrement: item.quantity },
            soldCount: { increment: item.quantity },
          },
        }),
      ),
    )
  }

  async create(dto: CreateMedicineDto): Promise<Medicine> {
    const row = await this.prisma.medicine.create({
      data: {
        id: randomUUID(),
        name: dto.name,
        substance: dto.substance,
        brand: dto.brand,
        presentation: dto.presentation,
        dosage: dto.dosage,
        form: toPrismaForm(dto.form),
        unitCount: dto.unitCount,
        category: toPrismaCategory(dto.category),
        priceCents: dto.priceCents,
        compareAtPriceCents: dto.compareAtPriceCents,
        requiresPrescription: dto.requiresPrescription,
        stripe: toPrismaStripe(dto.stripe),
        stock: dto.stock,
        rating: dto.rating,
        reviewCount: dto.reviewCount,
        soldCount: dto.soldCount,
        imageUrl: dto.imageUrl,
        pharmacyId: dto.pharmacyId,
      },
    })
    return toDomainMedicine(row)
  }

  async update(id: string, dto: UpdateMedicineDto): Promise<Medicine> {
    const row = await this.prisma.medicine.update({
      where: { id },
      data: {
        name: dto.name,
        substance: dto.substance,
        brand: dto.brand,
        presentation: dto.presentation,
        dosage: dto.dosage,
        form: dto.form ? toPrismaForm(dto.form) : undefined,
        unitCount: dto.unitCount,
        category: dto.category ? toPrismaCategory(dto.category) : undefined,
        priceCents: dto.priceCents,
        compareAtPriceCents: dto.compareAtPriceCents,
        requiresPrescription: dto.requiresPrescription,
        stripe: dto.stripe ? toPrismaStripe(dto.stripe) : undefined,
        stock: dto.stock,
        rating: dto.rating,
        reviewCount: dto.reviewCount,
        soldCount: dto.soldCount,
        imageUrl: dto.imageUrl,
        pharmacyId: dto.pharmacyId,
      },
    })
    return toDomainMedicine(row)
  }
}
