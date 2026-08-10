import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const SALT_ROUNDS = 10

const TEST_USER = {
  name: 'Cliente Teste',
  email: 'cliente@icare.com',
  password: 'icare123',
}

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
  },
] as const

async function main() {
  const passwordHash = await bcrypt.hash(TEST_USER.password, SALT_ROUNDS)

  await prisma.user.upsert({
    where: { email: TEST_USER.email },
    update: {},
    create: {
      name: TEST_USER.name,
      email: TEST_USER.email,
      passwordHash,
    },
  })

  for (const medicine of MEDICINES) {
    await prisma.medicine.upsert({
      where: { id: medicine.id },
      update: medicine,
      create: medicine,
    })
  }

  console.log(`Seed concluído. Login de teste: ${TEST_USER.email} / ${TEST_USER.password}`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
