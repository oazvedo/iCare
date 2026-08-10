import * as React from 'react'

import { Label } from '@/shared/ui/atoms/label'
import { cn } from '@/shared/lib/utils'

interface FormFieldProps {
  label: string
  htmlFor: string
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}

/**
 * Molécula: agrupa label + controle + mensagem de erro.
 * Mantém a acessibilidade num lugar só, em vez de espalhar aria-* pelos forms.
 */
export function FormField({ label, htmlFor, error, hint, className, children }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
