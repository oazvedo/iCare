import { cn } from '@/shared/lib/utils'

import type { Medicine } from '../model/types'
import { categoryVisual } from './category-visuals'

interface MedicinePackshotProps {
  medicine: Medicine
  className?: string
}

/**
 * Embalagem do produto desenhada em SVG.
 *
 * Substitui o ícone genérico por algo que se parece com um produto de verdade:
 * a forma vem da forma farmacêutica (caixa, frasco, bisnaga, spray), a cor vem
 * da categoria via `currentColor`, e marca e dosagem são impressas na arte.
 * Assim dois itens da mesma categoria não ficam idênticos na prateleira.
 */
export function MedicinePackshot({ medicine, className }: MedicinePackshotProps) {
  const visual = categoryVisual(medicine.category)
  const brand = medicine.brand.toUpperCase()

  return (
    <svg
      viewBox="0 0 120 120"
      className={cn('h-full w-auto', visual.ink, className)}
      role="img"
      aria-label={`Embalagem de ${medicine.name}`}
    >
      {medicine.form === 'comprimido' || medicine.form === 'capsula' ? (
        <Box brand={brand} dosage={medicine.dosage} />
      ) : medicine.form === 'bisnaga' ? (
        <Tube brand={brand} dosage={medicine.dosage} />
      ) : (
        <Bottle brand={brand} dosage={medicine.dosage} withNozzle={medicine.form === 'spray'} />
      )}
    </svg>
  )
}

interface ArtProps {
  brand: string
  dosage: string
}

/** Nomes longos encolhem para não estourar a arte. */
function brandFontSize(brand: string) {
  if (brand.length > 10) return 8
  if (brand.length > 7) return 9.5
  return 11
}

/** Idem para a dosagem: "100mg/ml" não cabe no mesmo corpo que "2mg". */
function dosageFontSize(dosage: string) {
  if (dosage.length > 7) return 8
  if (dosage.length > 5) return 9.5
  return 11
}

function Box({ brand, dosage }: ArtProps) {
  return (
    <>
      {/* sombra de apoio */}
      <ellipse cx="60" cy="104" rx="30" ry="4" fill="currentColor" opacity="0.12" />

      {/* lateral da caixa, dá volume */}
      <path d="M26 30 L36 24 L36 100 L26 106 Z" fill="currentColor" opacity="0.28" />

      {/* face frontal */}
      <rect x="36" y="24" width="56" height="76" rx="4" fill="#fff" />
      <rect
        x="36"
        y="24"
        width="56"
        height="76"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
      />

      {/* tarja superior da marca */}
      <path d="M36 28a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v14H36Z" fill="currentColor" />

      <text
        x="64"
        y="37"
        textAnchor="middle"
        fontSize={brandFontSize(brand)}
        fontWeight="800"
        letterSpacing="0.5"
        fill="#fff"
      >
        {brand}
      </text>

      {/* linhas de texto impresso */}
      <rect x="44" y="52" width="40" height="3.5" rx="1.75" fill="currentColor" opacity="0.22" />
      <rect x="44" y="60" width="28" height="3.5" rx="1.75" fill="currentColor" opacity="0.16" />

      <text
        x="64"
        y="82"
        textAnchor="middle"
        fontSize={dosageFontSize(dosage) + 1}
        fontWeight="700"
        fill="currentColor"
      >
        {dosage}
      </text>

      {/* pílula de referência no canto */}
      <rect
        x="72"
        y="86"
        width="14"
        height="7"
        rx="3.5"
        fill="currentColor"
        opacity="0.45"
        transform="rotate(-18 79 89)"
      />
    </>
  )
}

function Bottle({ brand, dosage, withNozzle }: ArtProps & { withNozzle?: boolean }) {
  return (
    <>
      <ellipse cx="60" cy="106" rx="26" ry="4" fill="currentColor" opacity="0.12" />

      {withNozzle ? (
        <>
          <rect x="54" y="8" width="12" height="8" rx="2" fill="currentColor" />
          <rect x="66" y="10" width="10" height="4" rx="2" fill="currentColor" opacity="0.7" />
          <rect x="52" y="16" width="16" height="10" rx="2" fill="currentColor" opacity="0.55" />
        </>
      ) : (
        <>
          <rect x="50" y="10" width="20" height="14" rx="3" fill="currentColor" />
          <rect x="54" y="24" width="12" height="6" fill="currentColor" opacity="0.55" />
        </>
      )}

      {/* corpo */}
      <path d="M36 34a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v62a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6Z" fill="#fff" />
      <path
        d="M36 34a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v62a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* rótulo: precisa de opacidade alta para não sumir sobre o fundo tingido */}
      <rect x="36" y="52" width="48" height="34" fill="currentColor" opacity="0.9" />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fontSize={brandFontSize(brand)}
        fontWeight="800"
        fill="#fff"
      >
        {brand}
      </text>
      <text
        x="60"
        y="80"
        textAnchor="middle"
        fontSize={dosageFontSize(dosage)}
        fontWeight="700"
        fill="#fff"
      >
        {dosage}
      </text>

      {/* brilho do vidro */}
      <rect x="42" y="36" width="4" height="14" rx="2" fill="currentColor" opacity="0.25" />
    </>
  )
}

function Tube({ brand, dosage }: ArtProps) {
  return (
    <>
      <ellipse cx="60" cy="106" rx="26" ry="4" fill="currentColor" opacity="0.12" />

      <rect x="52" y="10" width="16" height="12" rx="3" fill="currentColor" />

      <path d="M44 22h32l6 74a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6Z" fill="#fff" />
      <path
        d="M44 22h32l6 74a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      <rect x="39" y="48" width="43" height="32" fill="currentColor" opacity="0.9" />
      <text
        x="60"
        y="62"
        textAnchor="middle"
        fontSize={brandFontSize(brand)}
        fontWeight="800"
        fill="#fff"
      >
        {brand}
      </text>
      <text
        x="60"
        y="75"
        textAnchor="middle"
        fontSize={dosageFontSize(dosage)}
        fontWeight="700"
        fill="#fff"
      >
        {dosage}
      </text>

      {/* prega da bisnaga */}
      <path d="M42 96h36" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
    </>
  )
}
