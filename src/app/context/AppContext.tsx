import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  loyaltyPoints: number
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  locationId: string
}

export interface CartItem extends MenuItem {
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'preparing' | 'ready' | 'delivering' | 'delivered'
  createdAt: Date
  locationId: string
  locationName: string
  deliveryAddress: string
  paymentMethod: string
  pointsEarned: number
}

export interface Promotion {
  id: string
  title: string
  description: string
  discount: number
  image: string
  validUntil: Date
}

interface AppContextType {
  user: User | null
  setUser: (user: User | null) => void

  cart: CartItem[]
  addToCart: (item: MenuItem) => void
  removeFromCart: (itemId: string) => void
  updateCartItemQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void

  orders: Order[]
  addOrder: (order: Order) => void

  selectedLocation: string | null
  setSelectedLocation: (locationId: string | null) => void
}

interface AppProviderProps {
  children: ReactNode
}

const AppContext = createContext<AppContextType | null>(null)

export function useApp() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useApp precisa ser usado dentro de AppProvider')
  }

  return context
}

export function AppProvider({ children }: AppProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  function addToCart(item: MenuItem) {
    setCart((currentCart) => {
      const itemAlreadyExists = currentCart.some(
        (cartItem) => cartItem.id === item.id
      )

      if (!itemAlreadyExists) {
        return [
          ...currentCart,
          {
            ...item,
            quantity: 1,
          },
        ]
      }

      return currentCart.map((cartItem) => {
        if (cartItem.id !== item.id) {
          return cartItem
        }

        return {
          ...cartItem,
          quantity: cartItem.quantity + 1,
        }
      })
    })
  }

  function removeFromCart(itemId: string) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== itemId)
    )
  }

  function updateCartItemQuantity(itemId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }

    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== itemId) {
          return item
        }

        return {
          ...item,
          quantity,
        }
      })
    )
  }

  function clearCart() {
    setCart([])
  }

  function addOrder(order: Order) {
    setOrders((currentOrders) => [
      order,
      ...currentOrders,
    ])

    setUser((currentUser) => {
      if (!currentUser) {
        return currentUser
      }

      return {
        ...currentUser,
        loyaltyPoints: currentUser.loyaltyPoints + order.pointsEarned,
      }
    })
  }

  const value = useMemo<AppContextType>(
    () => ({
      user,
      setUser,

      cart,
      addToCart,
      removeFromCart,
      updateCartItemQuantity,
      clearCart,

      orders,
      addOrder,

      selectedLocation,
      setSelectedLocation,
    }),
    [user, cart, orders, selectedLocation]
  )

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}