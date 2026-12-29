import { useEffect, useState } from 'react'

export function useSavedState(key, fallback, validate) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      return saved == null ? fallback : validate(saved)
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Keep the menu usable during this visit even when storage is disabled.
    }
  }, [key, value])

  return [value, setValue]
}
