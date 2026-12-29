import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dishes, categoryIds } from '../src/data/menu.js'
import { languages, translations } from '../src/data/translations.js'
import { changeQuantity, getCart, readCart } from '../src/utils/cart.js'
import { initialFilters, photo, selectDishes } from '../src/utils/menu.js'

const selection = {
  category: 'all', search: '', filters: initialFilters, sort: 'default', lang: 'az',
}

test('every item has a unique id, an image and translations', () => {
  assert.equal(new Set(dishes.map(d => d.id)).size, dishes.length)
  for (const dish of dishes) {
    assert.ok(existsSync('public' + photo(dish)), dish.id)
    assert.ok(dish.price > 0)
    assert.ok(categoryIds.includes(dish.category))
    for (const lang of Object.keys(languages)) {
      assert.ok(dish[lang][0] && dish[lang][1])
      assert.ok(translations[lang].category[dish.category])
    }
  }
})

test('search accommodates Azerbaijani and plain Latin spellings', () => {
  for (const search of ['DÜŞBƏRƏ', 'dusbere', '  Düşbərə  ']) {
    assert.equal(selectDishes({ ...selection, search })[0].id, 'dusbere')
  }
  assert.equal(selectDishes({ ...selection, search: 'ŞAH PLOV', lang: 'ru' })[0].id, 'sah-plov')
  assert.equal(selectDishes({ ...selection, search: 'Naxcivan qavirmasi' })[0].id, 'naxcivan-qovurmasi')
  assert.ok(selectDishes({ ...selection, search: 'assortiler' }).some(dish => dish.id === 'pendir'))
})

const categoryItems = category => selectDishes({ ...selection, category })

test('teas and other drinks have separate categories', () => {
  const teas = categoryItems('tea')
  const drinks = categoryItems('drinks')
  assert.ok(teas.some(dish => dish.id === 'samovar-cayi'))
  assert.ok(drinks.some(dish => dish.id === 'ayran'))
  assert.ok(teas.every(dish => !drinks.includes(dish)))
  assert.equal(selectDishes({ ...selection, search: 'samavar cayi' })[0].id, 'samovar-cayi')
})

test('the mixed kebab platter appears only under the grill category', () => {
  const groups = categoryIds.filter(id =>
    id !== 'all' && categoryItems(id).some(dish => dish.id === 'kabab-assortisi'))
  assert.deepEqual(groups, ['grill'])
})

test('both cheese platter entries share one cart item', () => {
  const cheese = categoryItems('platters').find(item => item.id === 'pendir')
  const starter = categoryItems('starters').find(item => item.id === 'pendir')
  assert.ok(cheese)
  assert.equal(cheese, starter)
  const cart = getCart(changeQuantity({ [cheese.id]: 1 }, starter.id, 1))
  assert.equal(cart.items.length, 1)
  assert.equal(cart.total, cheese.price * 2)
})

test('fast food searches include pizzas, nuggets, fries and burgers', () => {
  const items = categoryItems('fastfood')
  assert.deepEqual(selectDishes({ ...selection, search: 'fastfood' }), items)
  for (const [search, expected] of [
    ['pizza', 'pepperoni-pizza'], ['nuggets', 'naggets'], ['fri', 'kartof-fri'], ['burger', 'cizburger'],
  ]) {
    const results = selectDishes({ ...selection, search, category: 'fastfood' })
    assert.ok(results.some(dish => dish.id === expected))
  }
})

test('category, price and dietary filters combine without reordering the menu', () => {
  const original = dishes.map(dish => dish.id)
  const filtered = selectDishes({
    ...selection, category: 'salads', filters: { ...initialFilters, vegetarian: true, budget: 6 },
  })
  assert.deepEqual(filtered.map(d => d.id), ['coban-salati'])
  const prices = selectDishes({ ...selection, sort: 'high' }).map(dish => dish.price)
  assert.ok(prices.every((price, i) => !i || price <= prices[i - 1]))
  assert.deepEqual(dishes.map(dish => dish.id), original)
})

test('quantities accumulate, include fractional prices and disappear at zero', () => {
  const first = changeQuantity({}, 'ayran', 1)
  const cart = changeQuantity(changeQuantity(first, 'ayran', 2), 'antrikot', 1)
  assert.equal(getCart(cart).total, 25.5)
  assert.equal(getCart(cart).count, 4)
  assert.equal(getCart(cart).items.length, 2)
  assert.deepEqual(changeQuantity(cart, 'ayran', -3), { antrikot: 1 })
  assert.deepEqual(first, { ayran: 1 })
})

test('obsolete dishes and invalid saved quantities are ignored', () => {
  assert.deepEqual(readCart({ unknown: 2, ayran: -1, toyuq: '3', antrikot: 2 }), { antrikot: 2 })
})
