import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { CartItem, Dish } from '../types/restaurant'

export interface RestaurantContextValue {
  cart: CartItem[]
  favorites: number[]
  cartTotal: number
  cartCount: number
  isCartOpen: boolean
  addToCart: (dish: Dish) => void
  removeFromCart: (dishId: number) => void
  updateQuantity: (dishId: number, quantity: number) => void
  clearCart: () => void
  toggleFavorite: (dishId: number) => void
  isFavorite: (dishId: number) => boolean
  setIsCartOpen: Dispatch<SetStateAction<boolean>>
}

export const RestaurantContext =
  createContext<RestaurantContextValue | undefined>(undefined)
