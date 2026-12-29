import { dishes } from '../data/menu.js'
import { translations } from '../data/translations.js'

export const photo = dish => '/images/menu/' + dish.id + '.webp'
export const maxPrice = Math.ceil(Math.max(...dishes.map(dish => dish.price)))
export const initialFilters = { vegetarian: false, popular: false, budget: maxPrice }

export function normalize(text) {
  return text.trim().toLocaleLowerCase('az').normalize('NFD')
    .replace(/[\p{M}\s-]/gu, '').replaceAll('ə', 'e').replaceAll('ı', 'i')
}

export function selectDishes({ category, search, filters, sort, lang }) {
  const query = normalize(search)
  const result = dishes.filter(dish => {
    if (category !== 'all' && dish.category !== category && !dish.alsoIn?.includes(category)) return false
    if (dish.price > filters.budget) return false
    if (filters.popular && !dish.popular) return false
    if (filters.vegetarian && !dish.vegetarian) return false
    if (!query) return true
    const terms = [...dish[lang], dish.az[0], translations[lang].category[dish.category], ...(dish.aliases ?? [])]
    return terms.some(term => normalize(term).includes(query))
  })
  if (sort === 'low') result.sort((a, b) => a.price - b.price)
  if (sort === 'high') result.sort((a, b) => b.price - a.price)
  if (sort === 'az') result.sort((a, b) => a[lang][0].localeCompare(b[lang][0], lang))
  return result
}
