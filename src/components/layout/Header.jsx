import { Globe, Heart, ShoppingBasket } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import { languages } from '../../data/translations'
import Choice from '../ui/Choice'
import './Header.css'

export function Brand() {
  const { t } = useLocale()
  return (
    <a href="#top" className="brand" aria-label={'Şərur ' + t.restaurant}>
      <img src="/serur.svg" width="68" height="50" alt="" />
      <span>Şərur<small>{t.restaurant}</small></span>
    </a>
  )
}

export default function Header({ count, hasFavorites, openPanel }) {
  const { lang, setLang, t } = useLocale()

  return (
    <header className="header">
      <div className="shell header-inner">
        <Brand />
        <div className="header-actions">
          <Choice icon={Globe} title={t.language} label={lang.toUpperCase()}
            options={languages} value={lang} onChange={setLang} />
          <button className="favorites-toggle round" aria-label={t.favorites}
            onClick={() => openPanel('favorites')}>
            <Heart size={21} fill={hasFavorites ? 'currentColor' : 'none'} />
          </button>
          <button className="cart-toggle primary" onClick={() => openPanel('cart')}
            aria-label={t.cart + ', ' + count}>
            <ShoppingBasket size={21} />
            <span>{t.cart}</span>
            <span className="cart-count" key={count}>{count}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
