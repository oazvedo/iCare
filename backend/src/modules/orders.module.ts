import { Module } from '@nestjs/common'

import { OrdersController } from '../controllers/orders/orders.controller'
import { GetOrderService } from '../application/services/orders/get-order.service'
import { ListOrdersService } from '../application/services/orders/list-orders.service'
import { PlaceOrderService } from '../application/services/orders/place-order.service'
import { GET_ORDER_SERVICE } from '../application/interfaces/orders/get-order-service.interface'
import { LIST_ORDERS_SERVICE } from '../application/interfaces/orders/list-orders-service.interface'
import { PLACE_ORDER_SERVICE } from '../application/interfaces/orders/place-order-service.interface'
import { ORDER_REPOSITORY } from '../domain/interfaces/orders/order-repository.interface'
import { PrismaOrderRepository } from '../infrastructure/repositories/orders/prisma-order.repository'
import { AuthModule } from './auth.module'
import { MedicinesModule } from './medicines.module'

@Module({
  imports: [AuthModule, MedicinesModule],
  controllers: [OrdersController],
  providers: [
    { provide: PLACE_ORDER_SERVICE, useClass: PlaceOrderService },
    { provide: LIST_ORDERS_SERVICE, useClass: ListOrdersService },
    { provide: GET_ORDER_SERVICE, useClass: GetOrderService },
    { provide: ORDER_REPOSITORY, useClass: PrismaOrderRepository },
  ],
  exports: [ORDER_REPOSITORY],
})
export class OrdersModule {}
