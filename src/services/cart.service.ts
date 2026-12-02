import { dishes } from '../data/dishes'
import type { CartItem, Dish } from '../types/restaurant'

export const MAX_QUANTITY = 99

export function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return []

  const items = new Map<number, CartItem>()

  for (const item of value) {
    if (!item || typeof item !== 'object') continue

    const dish = dishes.find((product) => product.id === item.id)

    if (!dish) continue

    const quantity = item.quantity

    if (!Number.isInteger(quantity) || quantity <= 0) {
      continue
    }

    const previous = items.get(dish.id)?.quantity ?? 0

    items.set(dish.id, {
      ...dish,
      quantity: Math.min(previous + quantity, MAX_QUANTITY),
    })
  }

  return [...items.values()]
}

export function addCartItem(
  cart: CartItem[],
  dish: Dish,
): CartItem[] {
  const product = dishes.find((item) => item.id === dish.id)

  if (!product) return cart

  const existing = cart.find((item) => item.id === product.id)

  if (existing) {
    return cart.map((item) =>
      item.id === product.id
        ? {
            ...product,
            quantity: Math.min(item.quantity + 1, MAX_QUANTITY),
          }
        : item,
    )
  }

  return [...cart, { ...product, quantity: 1 }]
}

export function removeCartItem(
  cart: CartItem[],
  dishId: number,
): CartItem[] {
  return cart.filter((item) => item.id !== dishId)
}

export function updateCartQuantity(
  cart: CartItem[],
  dishId: number,
  quantity: number,
): CartItem[] {
  if (!Number.isInteger(quantity)) return cart

  if (quantity <= 0) {
    return removeCartItem(cart, dishId)
  }

  return cart.map((item) =>
    item.id === dishId
      ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
      : item,
  )
}

export function calculateCartTotal(cart: CartItem[]): number {
  return cart.reduce(
    (total, item) =>
      total + Math.round(item.price * 100) * item.quantity,
    0,
  ) / 100
}

export function calculateCartCount(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.quantity, 0)
}
