import { CakeSlice, Coffee, CookingPot, CupSoda, Flame, Hamburger, HandPlatter, LayoutGrid, Salad, Soup, UtensilsCrossed } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLocale } from '../../context/Locale'
import { categoryIds } from '../../data/menu'

const icons = {
  all: LayoutGrid, starters: UtensilsCrossed, soups: Soup, salads: Salad,
  mains: CookingPot, grill: Flame, fastfood: Hamburger, platters: HandPlatter,
  desserts: CakeSlice, tea: Coffee, drinks: CupSoda,
}

export default function Categories({ selected, onSelect }) {
  const { t } = useLocale()
  const row = useRef(null)

  useEffect(() => {
    const active = row.current.querySelector('[aria-pressed="true"]')
    row.current.scrollLeft = active.offsetLeft - (row.current.clientWidth - active.offsetWidth) / 2
  }, [selected, t])

  return (
    <nav ref={row} className="categories" aria-label={t.categories}>
      {categoryIds.map(id => {
        const Icon = icons[id]
        return (
          <button key={id} aria-pressed={selected === id} onClick={() => onSelect(id)}>
            <Icon size={20} />
            {t.category[id]}
          </button>
        )
      })}
    </nav>
  )
}
