import { Module } from '@nestjs/common'
import { AuthModule } from './auth.module'
import { PharmaciesController } from '../controllers/pharmacies/pharmacies.controller'
import { ListPharmaciesService } from '../application/services/pharmacies/list-pharmacies.service'
import { GetPharmacyService } from '../application/services/pharmacies/get-pharmacy.service'
import { CreatePharmacyService } from '../application/services/pharmacies/create-pharmacy.service'
import { LIST_PHARMACIES_SERVICE } from '../application/interfaces/pharmacies/list-pharmacies-service.interface'
import { GET_PHARMACY_SERVICE } from '../application/interfaces/pharmacies/get-pharmacy-service.interface'
import { CREATE_PHARMACY_SERVICE } from '../application/interfaces/pharmacies/create-pharmacy-service.interface'
import { PHARMACY_REPOSITORY } from '../domain/interfaces/pharmacies/pharmacy-repository.interface'
import { PrismaPharmacyRepository } from '../infrastructure/repositories/pharmacies/prisma-pharmacy.repository'

@Module({
  imports: [AuthModule],
  controllers: [PharmaciesController],
  providers: [
    { provide: LIST_PHARMACIES_SERVICE, useClass: ListPharmaciesService },
    { provide: GET_PHARMACY_SERVICE, useClass: GetPharmacyService },
    { provide: CREATE_PHARMACY_SERVICE, useClass: CreatePharmacyService },
    { provide: PHARMACY_REPOSITORY, useClass: PrismaPharmacyRepository },
  ],
  exports: [PHARMACY_REPOSITORY],
})
export class PharmaciesModule {}
