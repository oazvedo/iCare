import { LayoutGrid } from 'lucide-react'

import { CATEGORY_VISUALS, MEDICINE_CATEGORIES, type MedicineFilters } from '@/entities/medicine'
import { SearchField } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

interface CatalogFiltersProps {
  filters: MedicineFilters
  onChange: (filters: MedicineFilters) => void
}

export function CatalogFilters({ filters, onChange }: CatalogFiltersProps) {
  return (
    <div className="space-y-3">
      <SearchField
        value={filters.search ?? ''}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Chip
          active={!filters.category}
          activeClassName="bg-primary text-primary-foreground border-primary"
          onClick={() => onChange({ ...filters, category: undefined })}
        >
          <LayoutGrid className="size-4" />
          Tudo
        </Chip>

        {MEDICINE_CATEGORIES.map((category) => {
          const visual = CATEGORY_VISUALS[category.value]
          const Icon = visual.icon
          const active = filters.category === category.value

          return (
            <Chip
              key={category.value}
              active={active}
              activeClassName={cn(visual.solid, 'border-transparent')}
              onClick={() =>
                onChange({ ...filters, category: active ? undefined : category.value })
              }
            >
              <Icon className={cn('size-4', !active && visual.ink)} />
              {category.label}
            </Chip>
          )
        })}
      </div>
    </div>
  )
}

function Chip({
  active,
  activeClassName,
  children,
  onClick,
}: {
  active: boolean
  activeClassName: string
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all',
        active
          ? cn('shadow-soft', activeClassName)
          : 'border-border bg-background text-foreground/70 hover:border-foreground/20 hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}
