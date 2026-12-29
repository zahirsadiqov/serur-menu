import { Minus, Plus } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import { maxQuantity } from '../../utils/cart'

export default function Quantity({ name, value, onChange, min = 0, max = maxQuantity }) {
  const { t } = useLocale()
  if (value === 0) {
    return (
      <button className="add round primary" aria-label={t.add + ', ' + name}
        onClick={() => onChange(1)}><Plus size={23} /></button>
    )
  }

  return (
    <div className="quantity" role="group" aria-label={name}>
      <button disabled={value <= min} aria-label={t.decrease + ', ' + name}
        onClick={() => onChange(-1)}><Minus size={17} /></button>
      <span aria-live="polite">{value}</span>
      <button disabled={value >= max} aria-label={t.increase + ', ' + name}
        onClick={() => onChange(1)}><Plus size={17} /></button>
    </div>
  )
}
