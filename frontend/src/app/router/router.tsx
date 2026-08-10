import { createBrowserRouter } from 'react-router-dom'

import { CartPage } from '@/pages/cart/ui/cart-page'
import { CatalogPage } from '@/pages/catalog/ui/catalog-page'
import { CheckoutPage } from '@/pages/checkout/ui/checkout-page'
import { ErrorPage } from '@/pages/error/ui/error-page'
import { HomePage } from '@/pages/home/ui/home-page'
import { LoginPage } from '@/pages/login/ui/login-page'
import { MedicinePage } from '@/pages/medicine/ui/medicine-page'
import { NotFoundPage } from '@/pages/not-found/ui/not-found-page'
import { OrderDetailsPage } from '@/pages/order-details/ui/order-details-page'
import { OrdersPage } from '@/pages/orders/ui/orders-page'
import { ProfilePage } from '@/pages/profile/ui/profile-page'
import { SignupPage } from '@/pages/signup/ui/signup-page'
import { AppShell } from '@/widgets/app-shell/ui/app-shell'

import { paths } from './paths'
import { ProtectedRoute } from './protected-route'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    errorElement: <ErrorPage />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.catalog, element: <CatalogPage /> },
      { path: paths.medicine(), element: <MedicinePage /> },
      { path: paths.cart, element: <CartPage /> },
      { path: paths.login, element: <LoginPage /> },
      { path: paths.signup, element: <SignupPage /> },
      { path: paths.profile, element: <ProfilePage /> },

      // Área autenticada
      {
        element: <ProtectedRoute />,
        children: [
          { path: paths.checkout, element: <CheckoutPage /> },
          { path: paths.orders, element: <OrdersPage /> },
          { path: paths.order(), element: <OrderDetailsPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
