const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const dateTime = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

/** Recebe centavos e devolve "R$ 12,90". Dinheiro trafega sempre em inteiro. */
export function formatMoney(cents: number) {
  return brl.format(cents / 100)
}

export function formatDateTime(iso: string) {
  return dateTime.format(new Date(iso))
}

export function formatEta(minutes: number) {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`
}
