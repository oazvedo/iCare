import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { useCartStore } from '@/entities/cart'
import { CheckoutForm } from '@/features/checkout/place-order/ui/checkout-form'
import { CartSummary } from '@/widgets/cart-summary/ui/cart-summary'
import { Button, Card, CardContent, EmptyState } from '@/shared/ui'

export function CheckoutPage() {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingCart}
        title="Nada para finalizar"
        description="Seu carrinho está vazio."
        action={
          <Button asChild>
            <Link to={paths.catalog}>Ver catálogo</Link>
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardContent className="p-5">
            <CheckoutForm onPlaced={(order) => navigate(paths.order(order.id))} />
          </CardContent>
        </Card>

        <div className="lg:sticky lg:top-4 lg:self-start">
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
