import { describe, expect, it } from 'vitest'
import { dishes } from '../data/dishes'

import {
  MAX_QUANTITY,
  normalizeCart,
  addCartItem,
  removeCartItem,
  updateCartQuantity,
  calculateCartTotal,
  calculateCartCount,
} from '../services/cart.service'

const dish = dishes[0]

describe('Servicio del carrito', () => {
  it('agrega un producto al carrito', () => {
    const cart = addCartItem([], dish)

    expect(cart).toHaveLength(1)
    expect(cart[0].quantity).toBe(1)
  })

  it('incrementa la cantidad de un producto existente', () => {
    const cart = addCartItem(addCartItem([], dish), dish)

    expect(cart).toHaveLength(1)
    expect(cart[0].quantity).toBe(2)
  })

  it('elimina un producto', () => {
    const cart = addCartItem([], dish)

    expect(removeCartItem(cart, dish.id)).toEqual([])
  })

  it('actualiza la cantidad', () => {
    const cart = addCartItem([], dish)
    const updated = updateCartQuantity(cart, dish.id, 5)

    expect(updated[0].quantity).toBe(5)
  })

  it('elimina el producto cuando la cantidad es cero', () => {
    const cart = addCartItem([], dish)

    expect(updateCartQuantity(cart, dish.id, 0)).toEqual([])
  })

  it('rechaza cantidades decimales', () => {
    const cart = addCartItem([], dish)

    expect(updateCartQuantity(cart, dish.id, 1.5)).toEqual(cart)
  })

  it('rechaza cantidades NaN', () => {
    const cart = addCartItem([], dish)

    expect(updateCartQuantity(cart, dish.id, NaN)).toEqual(cart)
  })

  it('limita la cantidad maxima', () => {
    const cart = addCartItem([], dish)
    const updated = updateCartQuantity(cart, dish.id, 1000)

    expect(updated[0].quantity).toBe(MAX_QUANTITY)
  })

  it('no agrega productos inexistentes', () => {
    const unknownDish = { ...dish, id: -1 }

    expect(addCartItem([], unknownDish)).toEqual([])
  })

  it('calcula correctamente el total monetario', () => {
    const cart = addCartItem(addCartItem([], dish), dish)

    expect(calculateCartTotal(cart)).toBe(29.98)
  })

  it('calcula la cantidad total de productos', () => {
    const cart = addCartItem(addCartItem([], dish), dish)

    expect(calculateCartCount(cart)).toBe(2)
  })

  it('rechaza almacenamiento invalido', () => {
    expect(normalizeCart(null)).toEqual([])
    expect(normalizeCart('invalid')).toEqual([])
    expect(normalizeCart({})).toEqual([])
  })

  it('rechaza productos inexistentes almacenados', () => {
    expect(normalizeCart([
      { id: -1, quantity: 2 },
    ])).toEqual([])
  })

  it('recupera el precio oficial del catalogo', () => {
    const cart = normalizeCart([
      { id: dish.id, quantity: 2, price: 0.01 },
    ])

    expect(cart[0].price).toBe(dish.price)
  })

  it('consolida productos duplicados', () => {
    const cart = normalizeCart([
      { id: dish.id, quantity: 2 },
      { id: dish.id, quantity: 3 },
    ])

    expect(cart).toHaveLength(1)
    expect(cart[0].quantity).toBe(5)
  })
})
