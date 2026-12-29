import { dishes } from '../data/menu.js'

const byId = new Map(dishes.map(dish => [dish.id, dish]))
export const maxQuantity = 99

export function readCart(saved) {
  return Object.fromEntries(Object.entries(saved).filter(([id, count]) =>
    byId.has(id) && Number.isInteger(count) && count > 0 && count <= maxQuantity))
}

export function changeQuantity(cart, id, delta) {
  const updated = { ...cart }
  const quantity = (cart[id] ?? 0) + delta
  if (quantity <= 0) delete updated[id]
  else updated[id] = Math.min(quantity, maxQuantity)
  return updated
}

export function getCart(cart) {
  const items = Object.entries(cart).map(([id, quantity]) => {
    const dish = byId.get(id)
    const subtotal = Math.round(dish.price * 100) * quantity / 100
    return { dish, quantity, subtotal }
  })
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + Math.round(item.subtotal * 100), 0) / 100
  return { items, count, total }
}
