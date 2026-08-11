export type PharmacyStatus = 'pendente' | 'aprovada' | 'rejeitada'

export interface Pharmacy {
  id: string
  name: string
  cnpj: string
  email: string
  phone?: string
  status: PharmacyStatus
  zipCode: string
  street: string
  number: string
  complement?: string
  district: string
  city: string
  state: string
}

export function isApproved(pharmacy: Pharmacy): boolean {
  return pharmacy.status === 'aprovada'
}
