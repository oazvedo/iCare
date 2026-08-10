import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Clock, FileText, MapPin, ShieldCheck, Truck } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { CATEGORY_VISUALS, MEDICINE_CATEGORIES, useMedicines } from '@/entities/medicine'
import { BestSellerList } from '@/widgets/best-sellers/ui/best-seller-list'
import { MedicineCarousel } from '@/widgets/medicine-carousel/ui/medicine-carousel'
import { MedicineGrid } from '@/widgets/medicine-grid/ui/medicine-grid'
import { Button, SearchField, Section } from '@/shared/ui'
import { useDebouncedValue } from '@/shared/lib/hooks/use-debounced-value'
import { cn } from '@/shared/lib/utils'

/** Padrão de cruzes em baixíssimo contraste — dá textura ao painel da marca. */
const CROSS_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cpath d='M21 10h6v11h11v6H27v11h-6V27H10v-6h11z' fill='%23ffffff' fill-opacity='0.05'/%3E%3C/svg%3E\")"

export function HomePage() {
  const navigate = useNavigate()
  const [term, setTerm] = useState('')

  // Busca ao vivo: o termo só chega ao repositório depois que o usuário para
  // de digitar. O Enter continua levando ao catálogo completo.
  const debouncedTerm = useDebouncedValue(term)
  const isSearching = debouncedTerm.trim().length > 0

  const results = useMedicines({ search: debouncedTerm }, { enabled: isSearching })
  const onSale = useMedicines({ onlyOnSale: true }, { enabled: !isSearching })
  const all = useMedicines({}, { enabled: !isSearching })

  const topSellers = all.data
    ? [...all.data].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4)
    : undefined

  return (
    <div className="space-y-10 animate-fade-in-up">
      {/* Painel da marca: funciona como cabeçalho do app, não como banner de marketing */}
      <section
        className="relative overflow-hidden rounded-lg bg-primary p-5 text-primary-foreground shadow-brand md:p-8"
        style={{ backgroundImage: CROSS_PATTERN }}
      >
        <div className="absolute -right-16 -top-20 size-56 rounded-full bg-accent/40 blur-3xl" />

        <div className="relative space-y-4">
          <button
            type="button"
            className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/25"
          >
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">Entregar em Av. Paulista, 1000</span>
            <ChevronRight className="size-3.5 shrink-0 opacity-70" />
          </button>

          <h1 className="max-w-lg text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
            Seus medicamentos entregues com cuidado.
          </h1>

          <form
            role="search"
            className="max-w-lg"
            onSubmit={(event) => {
              event.preventDefault()
              navigate(paths.catalogSearch(term))
            }}
          >
            <SearchField
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              enterKeyHint="search"
              aria-label="Buscar medicamento, marca ou sintoma"
              className="bg-background shadow-lg"
            />
          </form>
        </div>
      </section>

      {isSearching ? (
        <Section
          title={`Resultados para "${debouncedTerm.trim()}"`}
          description="Pressione Enter para abrir o catálogo completo"
          moreHref={paths.catalogSearch(debouncedTerm)}
        >
          <MedicineGrid
            medicines={results.data}
            isLoading={results.isLoading}
            emptyTitle="Nada encontrado"
            emptyDescription="Tente outro termo, marca ou princípio ativo."
          />
        </Section>
      ) : (
        <>
          {/* Benefícios: cada um com sua cor, ancorados em branco */}
          <ul className="grid grid-cols-3 gap-3">
            {[
              { icon: Clock, label: 'Entrega em 60 min', tint: 'bg-sky-50 text-sky-600' },
              { icon: Truck, label: 'Frete grátis R$ 99+', tint: 'bg-emerald-50 text-emerald-700' },
              { icon: ShieldCheck, label: 'Receita validada', tint: 'bg-indigo-50 text-indigo-600' },
            ].map(({ icon: Icon, label, tint }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-2 rounded-md border border-border bg-card p-3 text-center md:flex-row md:text-left"
              >
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-full', tint)}>
                  <Icon className="size-4" />
                </span>
                <span className="text-[11px] font-semibold leading-tight md:text-sm">{label}</span>
              </li>
            ))}
          </ul>

          <Section title="Categorias" description="Encontre pelo tipo de cuidado">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {MEDICINE_CATEGORIES.map((category) => {
                const visual = CATEGORY_VISUALS[category.value]
                const Icon = visual.icon

                return (
                  <Link
                    key={category.value}
                    to={`${paths.catalog}?categoria=${category.value}`}
                    className={cn(
                      'group flex flex-col items-start gap-2.5 rounded-md border border-border bg-card p-3 ring-1 ring-inset transition-all hover:-translate-y-0.5 hover:shadow-card sm:flex-row sm:items-center sm:gap-3',
                      visual.ring,
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-11 shrink-0 place-items-center rounded-md transition-transform group-hover:scale-105',
                        visual.tint,
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    {/* min-w-0: sem isso, "Dermocosméticos" estourava a largura do tile */}
                    <span className="min-w-0 text-sm font-semibold leading-tight">
                      {category.label}
                    </span>
                  </Link>
                )
              })}
            </div>
          </Section>

          {/* Chamada da receita: âmbar, a mesma cor que marca "exige receita" no catálogo */}
          <section className="flex items-center gap-4 rounded-lg border border-amber-200 bg-amber-50 p-4 md:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-600">
              <FileText className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-amber-900">Tem receita médica?</p>
              <p className="text-sm text-amber-800/80">
                Anexe no checkout e nosso farmacêutico valida antes do envio.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="hidden shrink-0 sm:inline-flex">
              <Link to={paths.catalog}>Comprar</Link>
            </Button>
          </section>

          <Section
            title="Ofertas do dia"
            description="Preços que cuidam do seu bolso"
            moreHref={paths.catalog}
          >
            <MedicineCarousel medicines={onSale.data} isLoading={onSale.isLoading} />
          </Section>

          <Section title="Mais vendidos" description="O que a vizinhança está comprando">
            <BestSellerList medicines={topSellers} isLoading={all.isLoading} />
          </Section>
        </>
      )}
    </div>
  )
}
