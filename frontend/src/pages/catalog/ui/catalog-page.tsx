import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import type { MedicineCategory, MedicineFilters } from '@/entities/medicine'
import { useMedicines } from '@/entities/medicine'
import { CatalogFilters } from '@/features/catalog/filter-medicines/ui/catalog-filters'
import { MedicineGrid } from '@/widgets/medicine-grid/ui/medicine-grid'
import { useDebouncedValue } from '@/shared/lib/hooks/use-debounced-value'

export function CatalogPage() {
  const [searchParams] = useSearchParams()
  // A URL é a fonte do estado inicial: permite chegar aqui pela busca da home,
  // por um tile de categoria ou por um link compartilhado.
  const [filters, setFilters] = useState<MedicineFilters>({
    category: (searchParams.get('categoria') as MedicineCategory | null) ?? undefined,
    search: searchParams.get('busca') ?? undefined,
  })

  // A busca só vai para o repositório depois que o usuário para de digitar.
  const debouncedSearch = useDebouncedValue(filters.search ?? '')
  const { data, isLoading } = useMedicines({ ...filters, search: debouncedSearch })

  return (
    <div className="space-y-5 animate-fade-in-up">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Catálogo</h1>
        <p className="text-sm text-muted-foreground">
          {!data
            ? 'Carregando produtos...'
            : data.length === 1
              ? '1 produto disponível'
              : `${data.length} produtos disponíveis`}
        </p>
      </header>

      <CatalogFilters filters={filters} onChange={setFilters} />

      <MedicineGrid medicines={data} isLoading={isLoading} />
    </div>
  )
}
