export type DishCategory =
  | 'hamburguesas'
  | 'parrilladas'
  | 'entradas'
  | 'bebidas'
  | 'postres'

export type CategoryFilter = DishCategory | 'todos'

export interface Dish {
  id: number
  name: string
  description: string
  price: number
  category: DishCategory
  image: string
}

export interface Category {
  id: CategoryFilter
  name: string
}

export interface CartItem extends Dish {
  quantity: number
}
