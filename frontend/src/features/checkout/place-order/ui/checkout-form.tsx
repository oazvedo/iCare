import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { needsPrescription, useCartStore } from '@/entities/cart'
import { PAYMENT_METHOD_LABEL, type Order, type PaymentMethod } from '@/entities/order'
import { PrescriptionUpload } from '@/features/prescription/upload-prescription/ui/prescription-upload'
import { Button, FormField, Input, Separator } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

import { checkoutSchema, type CheckoutFormValues } from '../model/schema'
import { usePlaceOrder } from '../model/use-place-order'

const PAYMENT_METHODS = Object.keys(PAYMENT_METHOD_LABEL) as PaymentMethod[]

export function CheckoutForm({ onPlaced }: { onPlaced: (order: Order) => void }) {
  const items = useCartStore((state) => state.items)
  const prescriptionRequired = needsPrescription(items)

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: 'pix', state: '' },
  })

  const placeOrder = usePlaceOrder(onPlaced)

  const submit = handleSubmit((values) => {
    if (prescriptionRequired && !values.prescriptionFileName) {
      setError('prescriptionFileName', {
        message: 'Seu carrinho tem itens que exigem receita médica.',
      })
      return
    }
    placeOrder.mutate(values)
  })

  return (
    <form className="space-y-6" onSubmit={submit} noValidate>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Endereço de entrega</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="CEP" htmlFor="zipCode" error={errors.zipCode?.message}>
            <Input id="zipCode" inputMode="numeric" placeholder="00000-000" {...register('zipCode')} />
          </FormField>
          <FormField label="Rua" htmlFor="street" error={errors.street?.message}>
            <Input id="street" placeholder="Av. Paulista" {...register('street')} />
          </FormField>
          <FormField label="Número" htmlFor="number" error={errors.number?.message}>
            <Input id="number" inputMode="numeric" placeholder="1000" {...register('number')} />
          </FormField>
          <FormField label="Complemento" htmlFor="complement" hint="Opcional">
            <Input id="complement" placeholder="Apto 42" {...register('complement')} />
          </FormField>
          <FormField label="Bairro" htmlFor="district" error={errors.district?.message}>
            <Input id="district" placeholder="Bela Vista" {...register('district')} />
          </FormField>
          <FormField label="Cidade" htmlFor="city" error={errors.city?.message}>
            <Input id="city" placeholder="São Paulo" {...register('city')} />
          </FormField>
          <FormField label="UF" htmlFor="state" error={errors.state?.message}>
            <Input id="state" maxLength={2} placeholder="SP" {...register('state')} />
          </FormField>
        </div>
      </section>

      <Separator />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Pagamento</h2>
        <Controller
          control={control}
          name="paymentMethod"
          render={({ field }) => (
            <div className="grid gap-2 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => field.onChange(method)}
                  aria-pressed={field.value === method}
                  className={cn(
                    'rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors',
                    field.value === method
                      ? 'border-primary bg-primary-soft text-secondary-foreground'
                      : 'border-border hover:bg-muted',
                  )}
                >
                  {PAYMENT_METHOD_LABEL[method]}
                </button>
              ))}
            </div>
          )}
        />
      </section>

      {prescriptionRequired && (
        <>
          <Separator />
          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">Receita médica</h2>
            <Controller
              control={control}
              name="prescriptionFileName"
              render={({ field }) => (
                <PrescriptionUpload
                  fileName={field.value}
                  onSelect={field.onChange}
                  error={errors.prescriptionFileName?.message}
                />
              )}
            />
          </section>
        </>
      )}

      {placeOrder.isError && (
        <p className="text-sm font-medium text-destructive">
          Não conseguimos concluir seu pedido. Tente novamente.
        </p>
      )}

      <Button type="submit" size="lg" block loading={placeOrder.isPending} disabled={items.length === 0}>
        Confirmar pedido
      </Button>
    </form>
  )
}
