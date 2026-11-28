import { useEffect } from 'react'

/**
 * Blokuje przewijanie strony w tle (np. gdy otwarte jest menu mobilne lub modal).
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [locked])
}
