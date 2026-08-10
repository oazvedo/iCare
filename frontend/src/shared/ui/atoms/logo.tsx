import { cn } from '@/shared/lib/utils'

interface LogoProps {
  className?: string
  /** Esconde o wordmark, deixando só o símbolo. */
  iconOnly?: boolean
}

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lifted">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path d="M9.5 3h5v4.5H19v5h-4.5V17h-5v-4.5H5v-5h4.5V3Z" fill="#fff" />
        </svg>
      </span>
      {!iconOnly && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          i<span className="text-primary">Care</span>
        </span>
      )}
    </span>
  )
}
