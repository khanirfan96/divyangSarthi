import { useEffect, useRef, useState } from 'react'
import { useDebounce } from './useDebounce'

export function useDebouncedField(urlValue, onCommit, { delay = 400, minLength = 0 } = {}) {
  const [draft, setDraft] = useState(urlValue)
  const [seen, setSeen] = useState(urlValue)

  // URL changed from outside (Back/Forward, "Clear filters"): sync the input
  if (urlValue !== seen) {
    setSeen(urlValue)
    setDraft(urlValue)
  }

  const trimmed = draft.trim()
  const effective = trimmed.length >= minLength ? trimmed : ''
  const debounced = useDebounce(effective, delay)

  const latest = useRef({ urlValue, onCommit })
  useEffect(() => { latest.current = { urlValue, onCommit } })

  useEffect(() => {
    if (debounced !== latest.current.urlValue) latest.current.onCommit(debounced)
  }, [debounced])

  return { draft, setDraft, tooShort: trimmed.length > 0 && trimmed.length < minLength }
}