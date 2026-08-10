import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/shared/api/query-keys'
import { useCartStore } from '@/entities/cart'
import { orderRepository, type Order, type OrderItem } from '@/entities/order'

import type { CheckoutFormValues } from './schema'

/**
 * Caso de uso "finalizar pedido":
 * carrinho -> itens do pedido -> repositório -> limpa carrinho -> invalida cache.
 */
export function usePlaceOrder(onSuccess?: (order: Order) => void) {
  const queryClient = useQueryClient()
  const items = useCartStore((state) => state.items)
  const clear = useCartStore((state) => state.clear)

  return useMutation({
    mutationFn: (values: CheckoutFormValues) => {
      const orderItems: OrderItem[] = items.map((item) => ({
        medicineId: item.medicine.id,
        name: item.medicine.name,
        quantity: item.quantity,
        unitPriceCents: item.medicine.priceCents,
      }))

      return orderRepository.place({
        items: orderItems,
        paymentMethod: values.paymentMethod,
        prescriptionFileName: values.prescriptionFileName,
        address: {
          zipCode: values.zipCode,
          street: values.street,
          number: values.number,
          complement: values.complement,
          district: values.district,
          city: values.city,
          state: values.state.toUpperCase(),
        },
      })
    },
    onSuccess: (order) => {
      clear()
      void queryClient.invalidateQueries({ queryKey: queryKeys.orders.all })
      onSuccess?.(order)
    },
  })
}
