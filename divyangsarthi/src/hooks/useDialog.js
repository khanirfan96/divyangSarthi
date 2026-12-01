import { useEffect, useRef } from 'react'

// Focuses the close button on open, closes on Escape, restores focus on unmount. Returns the ref for the close button.
export function useDialog({ onClose, closeOnEscape = true }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    return () => previouslyFocused?.focus?.()
  }, [])

  useEffect(() => {
    if (!closeOnEscape) return
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeOnEscape, onClose])

  return closeRef
}