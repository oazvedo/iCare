import { Injectable } from '@nestjs/common'

import { PrismaService } from '../../../shared/prisma/prisma.service'

import type { NewOrder, Order } from '../../../domain/entities/orders/order'
import type { OrderRepository } from '../../../domain/interfaces/orders/order-repository.interface'
import { toDomainOrder, toPrismaPayment, toPrismaStatus } from './order.mapper'

@Injectable()
export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(order: NewOrder): Promise<Order> {
    const row = await this.prisma.order.create({
      data: {
        code: order.code,
        status: toPrismaStatus(order.status),
        userId: order.userId,
        subtotalCents: order.subtotalCents,
        deliveryFeeCents: order.deliveryFeeCents,
        totalCents: order.totalCents,
        paymentMethod: toPrismaPayment(order.paymentMethod),
        etaMinutes: order.etaMinutes,
        prescriptionFileName: order.prescriptionFileName,
        zipCode: order.address.zipCode,
        street: order.address.street,
        number: order.address.number,
        complement: order.address.complement,
        district: order.address.district,
        city: order.address.city,
        state: order.address.state,
        items: {
          create: order.items.map((item) => ({
            medicineId: item.medicineId,
            name: item.name,
            quantity: item.quantity,
            unitPriceCents: item.unitPriceCents,
          })),
        },
      },
      include: { items: true },
    })

    return toDomainOrder(row)
  }

  async findManyByUser(userId: string): Promise<Order[]> {
    const rows = await this.prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    })
    return rows.map(toDomainOrder)
  }

  async findByIdForUser(id: string, userId: string): Promise<Order | null> {
    const row = await this.prisma.order.findFirst({
      where: { id, userId },
      include: { items: true },
    })
    return row ? toDomainOrder(row) : null
  }
}
