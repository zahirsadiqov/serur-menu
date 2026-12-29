import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import './Hero.css'

function Branch() {
  return (
    <svg viewBox="0 0 84 54" className="branch" aria-hidden="true">
      <path d="M81 47Q46 41 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M28 25Q12 26 1 7Q20 9 28 25M42 33Q26 19 32 1Q45 12 42 33M58 41Q44 26 53 10Q64 24 58 41M70 44Q63 33 74 21Q79 35 70 44" />
      <path d="M39 32Q20 25 7 36Q25 42 39 32M56 40Q38 37 27 49Q45 52 56 40M73 45Q60 42 50 53Q66 55 73 45" />
    </svg>
  )
}

export default function Hero({ search, onSearch, openFilters, filtered }) {
  const { t } = useLocale()

  return (
    <section className="hero" aria-labelledby="menu-title">
      <h1 id="menu-title"><Branch />{t.menu}<Branch /></h1>
      <p>{t.tagline}</p>
      <div className="search" role="search">
        <Search size={21} />
        <input type="search" value={search} placeholder={t.search} aria-label={t.search}
          enterKeyHint="search" onChange={e => onSearch(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') e.target.blur() }} />
        {search && <button className="round" aria-label={t.clearSearch}
          onClick={() => onSearch('')}><X size={18} /></button>}
        <button className={'filter-toggle' + (filtered ? ' active' : '')}
          aria-label={t.filters} onClick={openFilters}>
          <SlidersHorizontal size={20} />
        </button>
      </div>
    </section>
  )
}
