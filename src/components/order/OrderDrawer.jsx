import { useState } from 'react'
import { Heart, ReceiptText, ShoppingBasket, Trash2 } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import { dishes } from '../../data/menu'
import { photo } from '../../utils/menu'
import { FavoriteButton } from '../menu/DishCard'
import Dialog from '../ui/Dialog'
import Quantity from '../ui/Quantity'
import './OrderDrawer.css'

function OrderItem({ dish, order, favorites }) {
  const { lang, money, t } = useLocale()
  const name = dish[lang][0]
  const count = order.quantities[dish.id] ?? 0

  return (
    <li className="order-item">
      <img src={photo(dish)} alt="" />
      <div className="item-details">
        <div>
          <h3>{name}</h3>
          {favorites ? <FavoriteButton dish={dish} order={order} /> : (
            <button aria-label={t.remove + ', ' + name} className="remove round"
              onClick={() => order.change(dish.id, -count)}>
              <Trash2 size={18} />
            </button>
          )}
        </div>
        <div>
          <strong>{money(dish.price * (favorites ? 1 : count))}</strong>
          <Quantity value={count} name={name} onChange={delta => order.change(dish.id, delta)} />
        </div>
      </div>
    </li>
  )
}

export default function OrderDrawer({ order, favorites, onClose, openCart }) {
  const { t, lang, money } = useLocale()
  const [summary, setSummary] = useState(false)
  const title = favorites ? t.favorites : summary ? t.summary : t.basketTitle
  const list = favorites
    ? dishes.filter(dish => order.favorites.includes(dish.id))
    : order.items.map(item => item.dish)

  return (
    <Dialog title={title} variant="drawer" onClose={onClose}>
      <h2>{title}</h2>
      {!list.length ? (
        <div className="empty">
          {favorites ? <Heart size={38} /> : <ShoppingBasket size={42} />}
          <h3>{favorites ? t.noFavorites : t.empty}</h3>
          <p>{favorites ? t.likeHint : t.basketHint}</p>
          <button className="primary" onClick={onClose}>{t.back}</button>
        </div>
      ) : (
        <>
          {summary ? (
            <ul className="order-list summary">
              {order.items.map(({ dish, quantity, subtotal }) => (
                <li key={dish.id}>
                  <strong>{quantity}×</strong>
                  <span>{dish[lang][0]}</span>
                  <strong>{money(subtotal)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="order-list">
              {list.map(dish => <OrderItem dish={dish} order={order}
                favorites={favorites} key={dish.id} />)}
            </ul>
          )}
          <div className="drawer-bottom">
            {!favorites && <div className="total">
              <span>{t.total}</span>
              <strong>{money(order.total)}</strong>
            </div>}
            {favorites ? (
              <button className="primary" onClick={order.count ? openCart : onClose}>
                {order.count ? t.cart + ' · ' + money(order.total) : t.back}
              </button>
            ) : (
              <button className="primary" onClick={() => setSummary(!summary)}>
                {!summary && <ReceiptText size={20} />}
                {summary ? t.edit : t.show}
              </button>
            )}
            {summary && <button className="subtle" onClick={onClose}>{t.back}</button>}
          </div>
        </>
      )}
    </Dialog>
  )
}
