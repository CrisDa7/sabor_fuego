import { describe, expect, it } from 'vitest'
import { dishes } from '../data/dishes'

import {
  normalizeFavorites,
  toggleFavoriteItem,
} from '../services/favorites.service'

const dishId = dishes[0].id

describe('Servicio de favoritos', () => {
  it('agrega un favorito', () => {
    expect(toggleFavoriteItem([], dishId)).toEqual([dishId])
  })

  it('elimina un favorito existente', () => {
    expect(toggleFavoriteItem([dishId], dishId)).toEqual([])
  })

  it('rechaza productos inexistentes', () => {
    expect(toggleFavoriteItem([], -1)).toEqual([])
  })

  it('elimina favoritos duplicados', () => {
    expect(normalizeFavorites([
      dishId,
      dishId,
    ])).toEqual([dishId])
  })

  it('rechaza datos invalidos', () => {
    expect(normalizeFavorites(null)).toEqual([])
    expect(normalizeFavorites('invalid')).toEqual([])
    expect(normalizeFavorites({})).toEqual([])
  })

  it('elimina identificadores invalidos', () => {
    expect(normalizeFavorites([
      dishId,
      -1,
      'invalid',
      null,
    ])).toEqual([dishId])
  })
})
