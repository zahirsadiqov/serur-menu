import { useState } from 'react'
import { ArrowUpDown, SearchX } from 'lucide-react'
import { useLocale } from './context/Locale'
import { useOrder } from './hooks/useOrder'
import { initialFilters, maxPrice, selectDishes } from './utils/menu'
import Header, { Brand } from './components/layout/Header'
import Hero from './components/menu/Hero'
import Categories from './components/menu/Categories'
import DishCard from './components/menu/DishCard'
import DishDetails from './components/menu/DishDetails'
import Filters from './components/menu/Filters'
import OrderDrawer from './components/order/OrderDrawer'
import Choice from './components/ui/Choice'
import './styles/menu.css'

export default function App() {
  const { t, lang } = useLocale()
  const order = useOrder()
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [filters, setFilters] = useState(initialFilters)
  const [panel, setPanel] = useState(null)
  const [selected, setSelected] = useState(null)

  const filtered = filters.budget < maxPrice || filters.vegetarian || filters.popular
  const heading = search.trim() ? t.results : category === 'all' ? t.heading : t.category[category]
  const results = selectDishes({ category, search, sort, filters, lang })

  function reset() {
    setCategory('all')
    setFilters(initialFilters)
    setSearch('')
  }

  function closePanel() {
    setPanel(null)
  }

  return (
    <div id="top">
      <Header count={order.count} hasFavorites={order.favorites.length > 0} openPanel={setPanel} />
      <main>
        <Hero search={search} onSearch={setSearch} filtered={filtered}
          openFilters={() => setPanel('filters')} />
        <div className="shell">
          <Categories selected={category} onSelect={setCategory} />
          <div className="results-heading">
            <h2 aria-live="polite">{heading} <span>({results.length})</span></h2>
            <Choice icon={ArrowUpDown} label={sort === 'default' ? t.sort : t.order[sort]}
              title={t.sort} value={sort} options={t.order} onChange={setSort} />
          </div>
          {filtered && <button className="reset" onClick={() => setFilters(initialFilters)}>{t.clear}</button>}
          {results.length ? (
            <div className="grid">
              {results.map((dish, index) => (
                <DishCard dish={dish} key={dish.id} order={order} onOpen={setSelected} eager={index < 4} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <SearchX size={38} />
              <h3>{t.notFound}</h3>
              <p>{t.tryAgain}</p>
              <button className="primary" onClick={reset}>{t.clear}</button>
            </div>
          )}
        </div>
      </main>
      <footer className="shell">
        <Brand />
        <a href="#top">{t.top}</a>
      </footer>
      {panel === 'filters' && <Filters filters={filters} onClose={closePanel}
        onApply={value => { setFilters(value); closePanel() }} />}
      {(panel === 'cart' || panel === 'favorites') && (
        <OrderDrawer favorites={panel === 'favorites'} order={order}
          onClose={closePanel} openCart={() => setPanel('cart')} />
      )}
      {selected && <DishDetails dish={selected} order={order} onClose={() => setSelected(null)} />}
    </div>
  )
}
