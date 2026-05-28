import { createBrowserRouter } from 'react-router'

import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrderTrackingPage } from './pages/OrderTrackingPage'
import { LoyaltyPage } from './pages/LoyaltyPage'
import { ProfilePage } from './pages/ProfilePage'
import { LocationsPage } from './pages/LocationsPage'
import { OrderHistoryPage } from './pages/OrderHistoryPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LoginPage,
  },

  {
    path: '/register',
    Component: RegisterPage,
  },

  {
    path: '/home',
    Component: HomePage,
  },

  {
    path: '/locations',
    Component: LocationsPage,
  },

  {
    path: '/menu/:locationId',
    Component: MenuPage,
  },

  {
    path: '/cart',
    Component: CartPage,
  },

  {
    path: '/checkout',
    Component: CheckoutPage,
  },

  {
    path: '/order-tracking/:orderId',
    Component: OrderTrackingPage,
  },

  {
    path: '/loyalty',
    Component: LoyaltyPage,
  },

  {
    path: '/profile',
    Component: ProfilePage,
  },

  {
    path: '/orders',
    Component: OrderHistoryPage,
  },
])