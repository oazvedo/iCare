import { Link } from 'react-router-dom'

interface SectionProps {
  title: string
  description?: string
  /** Rota do "ver todos". */
  moreHref?: string
  children: React.ReactNode
}

export function Section({ title, description, moreHref, children }: SectionProps) {
  return (
    <section className="space-y-3">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {moreHref && (
          <Link
            to={moreHref}
            className="shrink-0 text-sm font-semibold text-primary hover:underline"
          >
            Ver todos
          </Link>
        )}
      </header>
      {children}
    </section>
  )
}
