export interface CreatePharmacyDto {
  name: string
  cnpj: string
  email: string
  phone?: string
  zipCode: string
  street: string
  number: string
  complement?: string
  district: string
  city: string
  state: string
}
