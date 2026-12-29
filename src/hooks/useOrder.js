import { dishes } from '../data/menu'
import { changeQuantity, getCart, readCart } from '../utils/cart'
import { useSavedState } from './useSavedState'

function readFavorites(value) {
  return Array.isArray(value) ? dishes.filter(dish => value.includes(dish.id)).map(dish => dish.id) : []
}

export function useOrder() {
  const [quantities, setQuantities] = useSavedState('serur.cart', {}, readCart)
  const [favorites, setFavorites] = useSavedState('serur.favorites', [], readFavorites)

  function change(id, delta) {
    setQuantities(previous => changeQuantity(previous, id, delta))
  }

  function toggleFavorite(id) {
    setFavorites(previous => previous.includes(id)
      ? previous.filter(item => item !== id)
      : [...previous, id])
  }

  return { quantities, change, favorites, toggleFavorite, ...getCart(quantities) }
}
