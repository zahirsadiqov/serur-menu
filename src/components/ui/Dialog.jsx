import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useLocale } from '../../context/Locale'
import './Dialog.css'

export default function Dialog({ title, onClose, variant = '', children }) {
  const { t } = useLocale()
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} className={variant} aria-label={title} onCancel={onClose}
      onClick={event => { if (event.target === ref.current) onClose() }}>
      <div className="dialog-body">
        <button className="round close" aria-label={t.close} onClick={onClose}>
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
