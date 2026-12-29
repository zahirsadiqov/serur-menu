import { useState } from 'react'
import { useLocale } from '../../context/Locale'
import { maxQuantity } from '../../utils/cart'
import { photo } from '../../utils/menu'
import Dialog from '../ui/Dialog'
import Quantity from '../ui/Quantity'

export default function DishDetails({ dish, order, onClose }) {
  const { t, lang, money } = useLocale()
  const [name, description] = dish[lang]
  const [quantity, setQuantity] = useState(1)
  const available = maxQuantity - (order.quantities[dish.id] ?? 0)
  return (
    <Dialog title={name} onClose={onClose} variant="detail">
      <img src={photo(dish)} alt={name} />
      <div className="detail-info">
        <small>{t.category[dish.category]}</small>
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="detail-actions">
          <Quantity name={name} value={quantity} min={1} max={available}
            onChange={delta => setQuantity(quantity + delta)} />
          <strong className="price">{money(dish.price * quantity)}</strong>
        </div>
        <button className="primary" disabled={!available} onClick={() => {
          order.change(dish.id, quantity)
          onClose()
        }}>{t.add}</button>
      </div>
    </Dialog>
  )
}
