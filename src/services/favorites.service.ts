import { dishes } from '../data/dishes'

export function normalizeFavorites(value: unknown): number[] {
  if (!Array.isArray(value)) return []

  return [...new Set(
    value.filter(
      (id): id is number =>
        typeof id === 'number' &&
        dishes.some((dish) => dish.id === id),
    ),
  )]
}

export function toggleFavoriteItem(
  favorites: number[],
  dishId: number,
): number[] {
  if (!dishes.some((dish) => dish.id === dishId)) {
    return favorites
  }

  return favorites.includes(dishId)
    ? favorites.filter((id) => id !== dishId)
    : [...favorites, dishId]
}
