import { env } from '@/shared/config/env'
import { delay } from '@/shared/lib/utils'
import { http } from '@/shared/api/http'

import { matchesFilters } from '../model/medicine'
import type { MedicineRepository } from '../model/ports'
import type { Medicine, MedicineFilters } from '../model/types'
import { MEDICINES_FIXTURE } from './medicines.fixture'

/** Adaptador em memória: permite rodar o app inteiro sem backend. */
const mockRepository: MedicineRepository = {
  async list(filters) {
    await delay()
    return MEDICINES_FIXTURE.filter((medicine) => matchesFilters(medicine, filters))
  },
  async getById(id) {
    await delay(250)
    return MEDICINES_FIXTURE.find((medicine) => medicine.id === id) ?? null
  },
}

/** Adaptador HTTP: fala com a API .NET/Clean Arch do backend. */
const httpRepository: MedicineRepository = {
  async list(filters: MedicineFilters) {
    const { data } = await http.get<Medicine[]>('/medicines', { params: filters })
    return data
  },
  async getById(id) {
    const { data } = await http.get<Medicine>(`/medicines/${id}`)
    return data
  },
}

/** Troque o adaptador em um lugar só, via VITE_API_MODE. */
export const medicineRepository: MedicineRepository = env.isMock ? mockRepository : httpRepository
