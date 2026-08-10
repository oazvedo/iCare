import { Minus, Plus, Trash2 } from 'lucide-react'

import { Button } from '@/shared/ui/atoms/button'
import { cn } from '@/shared/lib/utils'

interface QuantityStepperProps {
  value: number
  min?: number
  max?: number
  onChange: (next: number) => void
  className?: string
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  className,
}: QuantityStepperProps) {
  const willRemove = value <= min

  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full border border-border p-1',
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0 rounded-full"
        aria-label={willRemove ? 'Remover item' : 'Diminuir quantidade'}
        onClick={() => onChange(value - 1)}
      >
        {willRemove ? <Trash2 className="text-destructive" /> : <Minus />}
      </Button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums">{value}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0 rounded-full"
        aria-label="Aumentar quantidade"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus />
      </Button>
    </div>
  )
}
