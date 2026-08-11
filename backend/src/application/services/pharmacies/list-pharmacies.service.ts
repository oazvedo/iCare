import { Inject, Injectable } from '@nestjs/common'
import {
  PHARMACY_REPOSITORY,
  type PharmacyRepository,
} from '../../../domain/interfaces/pharmacies/pharmacy-repository.interface'
import type { Pharmacy } from '../../../domain/entities/pharmacies/pharmacy'
import type { ListPharmaciesService as IListPharmaciesService } from '../../interfaces/pharmacies/list-pharmacies-service.interface'

@Injectable()
export class ListPharmaciesService implements IListPharmaciesService {
  constructor(
    @Inject(PHARMACY_REPOSITORY)
    private readonly pharmacies: PharmacyRepository,
  ) {}

  execute(): Promise<Pharmacy[]> {
    return this.pharmacies.findMany()
  }
}
