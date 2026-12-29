import { useState } from 'react'
import { Flame, Leaf } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import { initialFilters, maxPrice } from '../../utils/menu'
import Dialog from '../ui/Dialog'

export default function Filters({ filters, onApply, onClose }) {
  const [draft, setDraft] = useState(filters)
  const { t, money } = useLocale()

  return (
    <Dialog title={t.filters} onClose={onClose} variant="filters">
      <h2>{t.filters}</h2>
      {['popular', 'vegetarian'].map(key => (
        <label key={key} className="check-filter">
          {key === 'popular' ? <Flame size={21} /> : <Leaf size={21} />}
          {t[key]}
          <input type="checkbox" checked={draft[key]}
            onChange={e => setDraft({ ...draft, [key]: e.target.checked })} />
        </label>
      ))}
      <label className="budget">
        <span>{t.budget}<strong>{money(draft.budget)}</strong></span>
        <input type="range" min="1" max={maxPrice} step="0.5" value={draft.budget}
          onChange={e => setDraft({ ...draft, budget: Number(e.target.value) })} />
      </label>
      <div className="filter-actions">
        <button className="subtle" onClick={() => setDraft(initialFilters)}>{t.reset}</button>
        <button className="primary" onClick={() => onApply(draft)}>{t.apply}</button>
      </div>
    </Dialog>
  )
}
