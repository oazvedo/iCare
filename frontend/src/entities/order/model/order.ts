import type { Order, OrderStatus } from './types'

const OPEN_STATUSES: OrderStatus[] = ['pendente', 'confirmado', 'separando', 'a-caminho']

/** Pedido ainda em andamento (aparece no topo da lista e mostra ETA). */
export function isOpen(order: Order): boolean {
  return OPEN_STATUSES.includes(order.status)
}

export function canBeCancelled(order: Order): boolean {
  return order.status === 'pendente' || order.status === 'confirmado'
}

/** Progresso 0..1 usado pela timeline de acompanhamento. */
export function progress(order: Order): number {
  const index = OPEN_STATUSES.indexOf(order.status)
  if (order.status === 'entregue') return 1
  if (order.status === 'cancelado' || index < 0) return 0
  return (index + 1) / (OPEN_STATUSES.length + 1)
}

/** Cor do status — cada etapa tem a sua, para o usuário ler o pedido de relance. */
export function statusTone(
  status: OrderStatus,
): 'brand' | 'success' | 'warning' | 'danger' | 'info' {
  switch (status) {
    case 'entregue':
      return 'success'
    case 'cancelado':
      return 'danger'
    case 'pendente':
      return 'warning'
    case 'a-caminho':
      return 'info'
    default:
      return 'brand'
  }
}
