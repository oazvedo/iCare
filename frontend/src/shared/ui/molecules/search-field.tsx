import { Search } from 'lucide-react'

import { Input, type InputProps } from '@/shared/ui/atoms/input'
import { cn } from '@/shared/lib/utils'

export function SearchField({ className, ...props }: InputProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        className={cn('h-12 rounded-full pl-10', className)}
        placeholder="Buscar medicamento, marca ou sintoma"
        {...props}
      />
    </div>
  )
}
