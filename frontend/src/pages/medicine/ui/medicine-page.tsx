import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, FileText, ShieldAlert, Truck } from 'lucide-react'

import { paths } from '@/app/router/paths'
import {
  MedicinePackshot,
  categoryVisual,
  isAvailable,
  requiresRetainedPrescription,
  unitLabel,
  unitPriceCents,
  useMedicine,
} from '@/entities/medicine'
import { AddToCartButton } from '@/features/cart/add-to-cart/ui/add-to-cart-button'
import { formatMoney } from '@/shared/lib/format'
import {
  Badge,
  Button,
  Card,
  CardContent,
  Price,
  Rating,
  Separator,
  Skeleton,
} from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

export function MedicinePage() {
  const { id } = useParams<{ id: string }>()
  const { data: medicine, isLoading } = useMedicine(id)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-56 rounded-lg" />
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    )
  }

  if (!medicine) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-lg font-semibold">Medicamento não encontrado</p>
        <Button asChild variant="outline">
          <Link to={paths.catalog}>Voltar ao catálogo</Link>
        </Button>
      </div>
    )
  }

  const visual = categoryVisual(medicine.category)
  const CategoryIcon = visual.icon

  return (
    <div className="mx-auto max-w-3xl space-y-5 animate-fade-in-up">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link to={paths.catalog}>
          <ChevronLeft />
          Voltar
        </Link>
      </Button>

      <div className="grid gap-6 md:grid-cols-2">
        <div
          className={cn(
            'relative grid h-64 place-items-center overflow-hidden rounded-lg ring-1 ring-inset',
            visual.tint,
            visual.ring,
          )}
        >
          <MedicinePackshot medicine={medicine} className="h-52" />
          <Link
            to={`${paths.catalog}?categoria=${medicine.category}`}
            className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold backdrop-blur transition-colors hover:bg-white"
          >
            <CategoryIcon className="size-3.5" />
            {visual.label}
          </Link>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {medicine.brand}
            </p>
            <h1 className="text-2xl font-bold leading-tight tracking-tight">{medicine.name}</h1>
            <p className="text-sm text-muted-foreground">{medicine.presentation}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
              <Rating value={medicine.rating} reviewCount={medicine.reviewCount} />
              <span className="text-xs text-muted-foreground">
                {medicine.soldCount.toLocaleString('pt-BR')} vendidos no último mês
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {medicine.requiresPrescription && (
              <Badge tone="warning">
                <FileText />
                Exige receita
              </Badge>
            )}
            {requiresRetainedPrescription(medicine) && (
              <Badge tone="danger">
                <ShieldAlert />
                Tarja preta
              </Badge>
            )}
            <Badge tone={isAvailable(medicine) ? 'success' : 'neutral'}>
              {isAvailable(medicine) ? `${medicine.stock} em estoque` : 'Sem estoque'}
            </Badge>
          </div>

          <div className="space-y-0.5">
            <Price
              cents={medicine.priceCents}
              compareAtCents={medicine.compareAtPriceCents}
              size="lg"
            />
            {unitPriceCents(medicine) && (
              <p className="text-xs text-muted-foreground">
                {formatMoney(unitPriceCents(medicine)!)} por {unitLabel(medicine)}
              </p>
            )}
          </div>

          <AddToCartButton medicine={medicine} size="lg" />

          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Truck className="size-4" />
            Entrega estimada em 45–60 minutos na sua região.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="space-y-3 p-5">
          <h2 className="font-semibold">Informações do produto</h2>
          <Separator />
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <Info label="Princípio ativo" value={medicine.substance} />
            <Info label="Apresentação" value={medicine.presentation} />
            <Info label="Fabricante" value={medicine.brand} />
            <Info label="Tarja" value={medicine.stripe} className="capitalize" />
          </dl>
          <p className="text-xs text-muted-foreground">
            Ao persistirem os sintomas, um médico deverá ser consultado. Este é um projeto de
            demonstração.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function Info({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className={`font-medium ${className ?? ''}`}>{value}</dd>
    </div>
  )
}
