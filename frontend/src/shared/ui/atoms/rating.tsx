import { Star } from 'lucide-react'

import { cn } from '@/shared/lib/utils'

interface RatingProps {
  /** Nota de 0 a 5. */
  value: number
  reviewCount?: number
  /** Só a estrela e o número — ocupa menos espaço no card. */
  compact?: boolean
  className?: string
}

export function Rating({ value, reviewCount, compact = false, className }: RatingProps) {
  const rounded = Math.round(value)

  return (
    <span className={cn('inline-flex items-center gap-1 text-xs', className)}>
      {compact ? (
        <Star className="size-3.5 fill-amber-400 text-amber-400" />
      ) : (
        <span className="inline-flex" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cn(
                'size-3.5',
                index < rounded ? 'fill-amber-400 text-amber-400' : 'fill-muted text-muted',
              )}
            />
          ))}
        </span>
      )}
      <span className="font-semibold tabular-nums text-foreground">
        {value.toFixed(1).replace('.', ',')}
      </span>
      {reviewCount != null && (
        <span className="text-muted-foreground tabular-nums">
          ({reviewCount.toLocaleString('pt-BR')})
        </span>
      )}
    </span>
  )
}
