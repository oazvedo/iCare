import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER } from '@nestjs/core'

import { AuthModule } from './modules/auth.module'
import { MedicinesModule } from './modules/medicines.module'
import { OrdersModule } from './modules/orders.module'
import { PharmaciesModule } from './modules/pharmacies.module'
import { PrismaModule } from './shared/prisma/prisma.module'
import { DomainExceptionFilter } from './shared/http/domain-exception.filter'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, PharmaciesModule, MedicinesModule, OrdersModule],
  providers: [{ provide: APP_FILTER, useClass: DomainExceptionFilter }],
})
export class AppModule {}
