import {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react'
import type { ReactNode } from 'react'

import { RestaurantContext } from './RestaurantContext'
import type { RestaurantContextValue } from './RestaurantContext'
import type { CartItem, Dish } from '../types/restaurant'

import { storage } from '../utils/storage'

import {
  normalizeCart,
  addCartItem,
  removeCartItem,
  updateCartQuantity,
  calculateCartTotal,
  calculateCartCount,
} from '../services/cart.service'

import {
  normalizeFavorites,
  toggleFavoriteItem,
} from '../services/favorites.service'

interface RestaurantProviderProps {
  children: ReactNode
}

export function RestaurantProvider({
  children,
}: RestaurantProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    normalizeCart(storage.get<unknown>('cart', [])),
  )

  const [favorites, setFavorites] = useState<number[]>(() =>
    normalizeFavorites(storage.get<unknown>('favorites', [])),
  )

  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    storage.set('cart', cart)
  }, [cart])

  useEffect(() => {
    storage.set('favorites', favorites)
  }, [favorites])

  const addToCart = useCallback((dish: Dish) => {
    setCart((previous) => addCartItem(previous, dish))
  }, [])

  const removeFromCart = useCallback((dishId: number) => {
    setCart((previous) => removeCartItem(previous, dishId))
  }, [])

  const updateQuantity = useCallback(
    (dishId: number, quantity: number) => {
      setCart((previous) =>
        updateCartQuantity(previous, dishId, quantity),
      )
    },
    [],
  )

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const toggleFavorite = useCallback((dishId: number) => {
    setFavorites((previous) =>
      toggleFavoriteItem(previous, dishId),
    )
  }, [])

  const isFavorite = useCallback(
    (dishId: number) => favorites.includes(dishId),
    [favorites],
  )

  const cartTotal = useMemo(
    () => calculateCartTotal(cart),
    [cart],
  )

  const cartCount = useMemo(
    () => calculateCartCount(cart),
    [cart],
  )

  const value = useMemo<RestaurantContextValue>(
    () => ({
      cart,
      favorites,
      cartTotal,
      cartCount,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleFavorite,
      isFavorite,
      setIsCartOpen,
    }),
    [
      cart,
      favorites,
      cartTotal,
      cartCount,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleFavorite,
      isFavorite,
    ],
  )

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  )
}
