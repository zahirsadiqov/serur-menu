import { Flame, Heart, Leaf } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import { photo } from '../../utils/menu'
import Quantity from '../ui/Quantity'

export function FavoriteButton({ dish, order }) {
  const { lang, t } = useLocale()
  const saved = order.favorites.includes(dish.id)
  return (
    <button className="favorite round" aria-pressed={saved}
      aria-label={(saved ? t.unlike : t.like) + ', ' + dish[lang][0]}
      onClick={() => order.toggleFavorite(dish.id)}>
      <Heart size={19} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

export default function DishCard({ dish, order, onOpen, eager }) {
  const { t, lang, money } = useLocale()
  const [name, description] = dish[lang]
  return (
    <article className="dish">
      <div className="dish-image">
        <img src={photo(dish)} alt={name} loading={eager ? 'eager' : 'lazy'} />
        {dish.popular && <span className="tag hot"><Flame size={15} fill="currentColor" />{t.popular}</span>}
        {dish.vegetarian && !dish.popular && !['drinks', 'tea', 'desserts'].includes(dish.category) && (
          <span className="tag veggie"><Leaf size={15} />{t.vegetarian}</span>
        )}
      </div>
      <FavoriteButton dish={dish} order={order} />
      <div className="dish-content">
        <h3><button onClick={() => onOpen(dish)}>{name}</button></h3>
        <p>{description}</p>
        <div className="dish-actions">
          <strong className="price">{money(dish.price)}</strong>
          <Quantity name={name} value={order.quantities[dish.id] ?? 0}
            onChange={delta => order.change(dish.id, delta)} />
        </div>
      </div>
    </article>
  )
}
