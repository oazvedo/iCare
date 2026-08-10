import { formatMoney } from '@/shared/lib/format'
import { cn } from '@/shared/lib/utils'

interface PriceProps {
  /** Valor final em centavos. */
  cents: number
  /** Preço "de", em centavos, quando há desconto. */
  compareAtCents?: number
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-3xl',
} as const

export function Price({ cents, compareAtCents, className, size = 'md' }: PriceProps) {
  const hasDiscount = compareAtCents != null && compareAtCents > cents

  return (
    <span className={cn('inline-flex flex-wrap items-baseline gap-x-2', className)}>
      <strong
        className={cn(
          'font-extrabold tracking-tight tabular-nums',
          hasDiscount ? 'text-emerald-700' : 'text-foreground',
          sizes[size],
        )}
      >
        {formatMoney(cents)}
      </strong>
      {hasDiscount && (
        <s className="text-xs text-muted-foreground tabular-nums">{formatMoney(compareAtCents)}</s>
      )}
    </span>
  )
}
