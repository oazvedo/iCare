import { useRef } from 'react'
import { FileCheck2, Upload } from 'lucide-react'

import { Button } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

interface PrescriptionUploadProps {
  fileName?: string
  onSelect: (fileName: string | undefined) => void
  error?: string
}

/**
 * Feature: anexar receita médica.
 * No modo demo guardamos só o nome do arquivo — o upload real vai para o backend.
 */
export function PrescriptionUpload({ fileName, onSelect, error }: PrescriptionUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div
      className={cn(
        'rounded-lg border border-dashed p-4',
        error ? 'border-destructive bg-destructive/5' : 'border-border bg-muted/40',
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*,.pdf"
        className="sr-only"
        onChange={(event) => onSelect(event.target.files?.[0]?.name)}
      />

      {/* flex-wrap + largura mínima no texto: em telas estreitas o botão desce
          para a própria linha em vez de espremer o título em 3 linhas. */}
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-full',
            fileName ? 'bg-success/10 text-success' : 'bg-primary-soft text-primary',
          )}
        >
          {fileName ? <FileCheck2 className="size-5" /> : <Upload className="size-5" />}
        </span>

        <div className="min-w-36 flex-1">
          <p className="text-sm font-semibold">
            {fileName ? 'Receita anexada' : 'Anexe a receita médica'}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {fileName ?? 'Foto ou PDF · itens com tarja exigem receita'}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full shrink-0 sm:w-auto"
          onClick={() => inputRef.current?.click()}
        >
          {fileName ? 'Trocar' : 'Anexar'}
        </Button>
      </div>

      {error && <p className="mt-2 text-xs font-medium text-destructive">{error}</p>}
    </div>
  )
}
