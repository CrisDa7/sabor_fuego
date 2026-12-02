import { useContext } from 'react'
import { RestaurantContext } from '../context/RestaurantContext'

export function useRestaurant() {
  const context = useContext(RestaurantContext)

  if (!context) {
    throw new Error(
      'useRestaurant debe utilizarse dentro de RestaurantProvider',
    )
  }

  return context
}
