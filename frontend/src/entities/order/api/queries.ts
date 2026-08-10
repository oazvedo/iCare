import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/shared/api/query-keys'

import { orderRepository } from './order.repository'

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.list(),
    queryFn: () => orderRepository.list(),
  })
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id ?? ''),
    queryFn: () => orderRepository.getById(id!),
    enabled: Boolean(id),
  })
}
