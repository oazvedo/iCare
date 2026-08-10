import {
  Baby,
  HeartPulse,
  Sparkles,
  Sun,
  Thermometer,
  Wind,
  type LucideIcon,
} from 'lucide-react'

import type { MedicineCategory } from '../model/types'

interface CategoryVisual {
  label: string
  icon: LucideIcon
  /** Fundo tênue + ícone: usado no thumbnail do produto e nos tiles da home. */
  tint: string
  /** Só a cor do ícone, para quando não há fundo tingido. */
  ink: string
  /** Cor sólida da categoria, para chips ativos e destaques. */
  solid: string
  /** Borda usada no tile da home. */
  ring: string
}

/**
 * Identidade visual por categoria.
 *
 * Isto é o que impede o catálogo de virar uma parede monocromática: o usuário
 * reconhece "vitaminas" pelo âmbar antes de ler o texto. As cores vêm da paleta
 * do Tailwind de propósito — são de apoio, não da marca (indigo), que fica
 * reservada ao chrome do app: header, navegação e ações primárias.
 */
export const CATEGORY_VISUALS: Record<MedicineCategory, CategoryVisual> = {
  'dor-e-febre': {
    label: 'Dor e febre',
    icon: Thermometer,
    tint: 'bg-rose-50 text-rose-600',
    ink: 'text-rose-600',
    solid: 'bg-rose-600 text-white',
    ring: 'ring-rose-100',
  },
  'gripe-e-resfriado': {
    label: 'Gripe e resfriado',
    icon: Wind,
    tint: 'bg-sky-50 text-sky-600',
    ink: 'text-sky-600',
    solid: 'bg-sky-600 text-white',
    ring: 'ring-sky-100',
  },
  vitaminas: {
    label: 'Vitaminas',
    icon: Sun,
    tint: 'bg-amber-50 text-amber-600',
    ink: 'text-amber-600',
    solid: 'bg-amber-500 text-white',
    ring: 'ring-amber-100',
  },
  dermocosmeticos: {
    label: 'Dermocosméticos',
    icon: Sparkles,
    tint: 'bg-violet-50 text-violet-600',
    ink: 'text-violet-600',
    solid: 'bg-violet-600 text-white',
    ring: 'ring-violet-100',
  },
  infantil: {
    label: 'Infantil',
    icon: Baby,
    tint: 'bg-teal-50 text-teal-600',
    ink: 'text-teal-600',
    solid: 'bg-teal-600 text-white',
    ring: 'ring-teal-100',
  },
  'cuidados-diarios': {
    label: 'Cuidados diários',
    icon: HeartPulse,
    tint: 'bg-emerald-50 text-emerald-700',
    ink: 'text-emerald-700',
    solid: 'bg-emerald-600 text-white',
    ring: 'ring-emerald-100',
  },
}

export function categoryVisual(category: MedicineCategory): CategoryVisual {
  return CATEGORY_VISUALS[category]
}
