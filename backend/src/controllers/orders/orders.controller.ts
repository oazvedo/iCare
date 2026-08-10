import { Body, Controller, Get, Inject, Param, Post, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'

import {
  GET_ORDER_SERVICE,
  type GetOrderService,
} from '../../application/interfaces/orders/get-order-service.interface'
import {
  LIST_ORDERS_SERVICE,
  type ListOrdersService,
} from '../../application/interfaces/orders/list-orders-service.interface'
import {
  PLACE_ORDER_SERVICE,
  type PlaceOrderService,
} from '../../application/interfaces/orders/place-order-service.interface'
import type { Order } from '../../domain/entities/orders/order'
import { CurrentUserId } from '../auth/current-user.decorator'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { OrderResponseDto } from './order-response.dto'
import { PlaceOrderDto } from './place-order.dto'

@ApiTags('orders')
@ApiBearerAuth()
@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(
    @Inject(PLACE_ORDER_SERVICE) private readonly placeOrder: PlaceOrderService,
    @Inject(LIST_ORDERS_SERVICE) private readonly listOrders: ListOrdersService,
    @Inject(GET_ORDER_SERVICE) private readonly getOrder: GetOrderService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Cria um pedido para o usuário autenticado' })
  @ApiOkResponse({ type: OrderResponseDto })
  place(@CurrentUserId() userId: string, @Body() dto: PlaceOrderDto): Promise<Order> {
    return this.placeOrder.execute({ ...dto, userId })
  }

  @Get()
  @ApiOperation({ summary: 'Lista os pedidos do usuário autenticado' })
  @ApiOkResponse({ type: [OrderResponseDto] })
  list(@CurrentUserId() userId: string): Promise<Order[]> {
    return this.listOrders.execute(userId)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um pedido do usuário autenticado pelo id' })
  @ApiOkResponse({ type: OrderResponseDto })
  getById(@CurrentUserId() userId: string, @Param('id') id: string): Promise<Order> {
    return this.getOrder.execute(id, userId)
  }
}
