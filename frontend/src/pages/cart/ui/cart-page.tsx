import { Link, useNavigate } from 'react-router-dom'
import { FileText, ShoppingCart } from 'lucide-react'

import { paths } from '@/app/router/paths'
import { needsPrescription, useCartStore } from '@/entities/cart'
import { CartLine } from '@/entities/cart'
import { useSessionStore } from '@/entities/user'
import { CartSummary } from '@/widgets/cart-summary/ui/cart-summary'
import { Button, Card, CardContent, EmptyState } from '@/shared/ui'

export function CartPage() {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated)

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingCart}
        title="Seu carrinho está vazio"
        description="Adicione medicamentos e receba em casa em até 60 minutos."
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
      <h1 className="text-2xl font-bold tracking-tight">Carrinho</h1>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardContent className="p-5">
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <CartLine
                  key={item.medicine.id}
                  item={item}
                  onQuantityChange={(quantity) => setQuantity(item.medicine.id, quantity)}
                />
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-3 lg:sticky lg:top-4 lg:self-start">
          {needsPrescription(items) && (
            <p className="flex items-start gap-2 rounded-md bg-warning/10 p-3 text-xs text-warning-foreground">
              <FileText className="mt-0.5 size-4 shrink-0" />
              Seu carrinho tem itens que exigem receita médica. Você poderá anexá-la no checkout.
            </p>
          )}

          <CartSummary
            action={
              <Button
                size="lg"
                block
                onClick={() =>
                  navigate(isAuthenticated ? paths.checkout : paths.login, {
                    state: { from: paths.checkout },
                  })
                }
              >
                {isAuthenticated ? 'Finalizar pedido' : 'Entrar para finalizar'}
              </Button>
            }
          />
        </div>
      </div>
    </div>
  )
}
