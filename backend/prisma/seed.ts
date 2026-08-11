import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const SALT_ROUNDS = 10

const TEST_USER = {
  name: 'Cliente Teste',
  email: 'cliente@icare.com',
  password: 'icare123',
}

const PHARMACIES = [
  {
    id: 'pharm-001',
    name: 'Farmácia Popular',
    cnpj: '11.222.333/0001-81',
    email: 'popular@farmacia.com',
    phone: '(11) 98765-4321',
    status: 'APROVADA',
    zipCode: '01310-100',
    street: 'Avenida Paulista',
    number: '1000',
    complement: 'Sala 101',
    district: 'Bela Vista',
    city: 'São Paulo',
    state: 'SP',
  },
  {
    id: 'pharm-002',
    name: 'Drogaria Saúde',
    cnpj: '22.333.444/0001-92',
    email: 'saude@drogaria.com',
    phone: '(11) 91234-5678',
    status: 'APROVADA',
    zipCode: '02110-010',
    street: 'Avenida Brigadeiro Faria Lima',
    number: '2000',
    complement: null,
    district: 'Jardins',
    city: 'São Paulo',
    state: 'SP',
  },
] as const

/** Mesmo catálogo do fixture usado pelo frontend em modo mock, pra manter os dois em sincronia. */
const MEDICINES = [
  {
    id: 'med-001',
    name: 'Dipirona Sódica 500mg',
    substance: 'Dipirona monoidratada',
    brand: 'EMS',
    presentation: '20 comprimidos',
    dosage: '500mg',
    form: 'COMPRIMIDO',
    unitCount: 20,
    category: 'DOR_E_FEBRE',
    priceCents: 1290,
    compareAtPriceCents: 1890,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 42,
    rating: 4.8,
    reviewCount: 1284,
    soldCount: 2300,
    pharmacyId: 'pharm-001',
  },
  {
    id: 'med-002',
    name: 'Paracetamol 750mg',
    substance: 'Paracetamol',
    brand: 'Tylenol',
    presentation: '20 comprimidos',
    dosage: '750mg',
    form: 'COMPRIMIDO',
    unitCount: 20,
    category: 'DOR_E_FEBRE',
    priceCents: 2450,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 18,
    rating: 4.7,
    reviewCount: 903,
    soldCount: 1450,
    pharmacyId: 'pharm-002',
  },
  {
    id: 'med-003',
    name: 'Amoxicilina 500mg',
    substance: 'Amoxicilina tri-hidratada',
    brand: 'Medley',
    presentation: '21 cápsulas',
    dosage: '500mg',
    form: 'CAPSULA',
    unitCount: 21,
    category: 'GRIPE_E_RESFRIADO',
    priceCents: 3890,
    requiresPrescription: true,
    stripe: 'VERMELHA',
    stock: 7,
    rating: 4.6,
    reviewCount: 214,
    soldCount: 380,
    pharmacyId: 'pharm-001',
  },
  {
    id: 'med-004',
    name: 'Vitamina D3 2000UI',
    substance: 'Colecalciferol',
    brand: 'Vitgold',
    presentation: '60 cápsulas',
    dosage: '2000UI',
    form: 'CAPSULA',
    unitCount: 60,
    category: 'VITAMINAS',
    priceCents: 4990,
    compareAtPriceCents: 6490,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 25,
    rating: 4.9,
    reviewCount: 2107,
    soldCount: 3100,
    pharmacyId: 'pharm-002',
  },
  {
    id: 'med-005',
    name: 'Protetor Solar FPS 60',
    substance: 'Filtro físico e químico',
    brand: 'Sunlab',
    presentation: 'Bisnaga 120g',
    dosage: 'FPS 60',
    form: 'BISNAGA',
    unitCount: 1,
    category: 'DERMOCOSMETICOS',
    priceCents: 7890,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 12,
    rating: 4.5,
    reviewCount: 561,
    soldCount: 720,
    pharmacyId: 'pharm-001',
  },
  {
    id: 'med-006',
    name: 'Soro Fisiológico 0,9%',
    substance: 'Cloreto de sódio',
    brand: 'Farmax',
    presentation: 'Frasco 500ml',
    dosage: '0,9%',
    form: 'FRASCO',
    unitCount: 1,
    category: 'CUIDADOS_DIARIOS',
    priceCents: 890,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 60,
    rating: 4.9,
    reviewCount: 3402,
    soldCount: 5600,
    pharmacyId: 'pharm-002',
  },
  {
    id: 'med-007',
    name: 'Ibuprofeno Infantil',
    substance: 'Ibuprofeno',
    brand: 'Alivium',
    presentation: 'Gotas 30ml',
    dosage: '100mg/ml',
    form: 'GOTAS',
    unitCount: 1,
    category: 'INFANTIL',
    priceCents: 2190,
    compareAtPriceCents: 2690,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 0,
    rating: 4.8,
    reviewCount: 887,
    soldCount: 1200,
    pharmacyId: 'pharm-001',
  },
  {
    id: 'med-008',
    name: 'Clonazepam 2mg',
    substance: 'Clonazepam',
    brand: 'Rivotril',
    presentation: '30 comprimidos',
    dosage: '2mg',
    form: 'COMPRIMIDO',
    unitCount: 30,
    category: 'CUIDADOS_DIARIOS',
    priceCents: 2990,
    requiresPrescription: true,
    stripe: 'PRETA',
    stock: 4,
    rating: 4.4,
    reviewCount: 96,
    soldCount: 140,
    pharmacyId: 'pharm-002',
  },
  {
    id: 'med-009',
    name: 'Vitamina C 1g Efervescente',
    substance: 'Ácido ascórbico',
    brand: 'Redoxon',
    presentation: '10 comprimidos',
    dosage: '1g',
    form: 'COMPRIMIDO',
    unitCount: 10,
    category: 'VITAMINAS',
    priceCents: 2790,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 33,
    rating: 4.7,
    reviewCount: 1530,
    soldCount: 2050,
    pharmacyId: 'pharm-001',
  },
  {
    id: 'med-010',
    name: 'Descongestionante Nasal',
    substance: 'Cloridrato de nafazolina',
    brand: 'Sorine',
    presentation: 'Spray 30ml',
    dosage: '0,05%',
    form: 'SPRAY',
    unitCount: 1,
    category: 'GRIPE_E_RESFRIADO',
    priceCents: 1590,
    requiresPrescription: false,
    stripe: 'LIVRE',
    stock: 21,
    rating: 4.6,
    reviewCount: 742,
    soldCount: 980,
    pharmacyId: 'pharm-002',
  },
] as const

async function main() {
  const passwordHash = await bcrypt.hash(TEST_USER.password, SALT_ROUNDS)

  // Criar farmácias primeiro (necessário para FK dos usuários farmacêuticos)
  for (const pharmacy of PHARMACIES) {
    await prisma.pharmacy.upsert({
      where: { id: pharmacy.id },
      update: pharmacy,
      create: pharmacy,
    })
  }

  // Criar usuários
  await prisma.user.upsert({
    where: { email: TEST_USER.email },
    update: {},
    create: {
      name: TEST_USER.name,
      email: TEST_USER.email,
      passwordHash,
      role: 'CLIENTE',
    },
  })

  await prisma.user.upsert({
    where: { email: 'admin@icare.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@icare.com',
      passwordHash: await bcrypt.hash('icare123', SALT_ROUNDS),
      role: 'ADMIN',
    },
  })

  await prisma.user.upsert({
    where: { email: 'farmaceutico@icare.com' },
    update: {},
    create: {
      name: 'Farmacêutico',
      email: 'farmaceutico@icare.com',
      passwordHash: await bcrypt.hash('icare123', SALT_ROUNDS),
      role: 'FARMACEUTICO',
      pharmacyId: 'pharm-001',
    },
  })

  // Criar medicamentos
  for (const medicine of MEDICINES) {
    await prisma.medicine.upsert({
      where: { id: medicine.id },
      update: medicine,
      create: medicine,
    })
  }

  console.log(`Seed concluído. Credenciais de teste:
- Cliente: ${TEST_USER.email} / ${TEST_USER.password}
- Admin: admin@icare.com / icare123
- Farmacêutico: farmaceutico@icare.com / icare123 (Farmácia Popular)`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
