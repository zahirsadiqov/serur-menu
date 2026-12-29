import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Choice({ icon: Icon, label, title, options, value, onChange }) {
  const [open, setOpen] = useState(false)
  const wrapper = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const closeOutside = event => {
      if (!wrapper.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  function close() {
    setOpen(false)
    toggle.current.focus()
  }

  return (
    <div className="choice" ref={wrapper} onKeyDown={e => {
      if (e.key === 'Escape') close()
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <button className="choice-toggle" ref={toggle} aria-expanded={open}
        aria-label={title + ', ' + options[value]} onClick={() => setOpen(!open)}>
        <Icon size={20} />
        {label}
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className="choice-options">
          {Object.entries(options).map(([key, text]) => (
            <button key={key} aria-pressed={key === value}
              onClick={() => { onChange(key); close() }}>
              {text}
              {key === value && <Check size={17} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
