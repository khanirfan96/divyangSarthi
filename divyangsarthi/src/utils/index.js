// The first array in an API response, wherever it sits ({ data: [...] }, { result: { items: [...] } }, ...)
export function findArray(value, preferredKeys = []) {
  if (Array.isArray(value)) return value
  if (!value || typeof value !== 'object') return []
  for (const key of preferredKeys) {
    if (Array.isArray(value[key])) return value[key]
  }
  for (const key of ['data', 'result', 'results', 'records', 'items']) {
    if (Array.isArray(value[key])) return value[key]
  }
  for (const child of Object.values(value)) {
    if (Array.isArray(child)) return child
    if (child && typeof child === 'object') {
      const nested = findArray(child)
      if (nested.length) return nested
    }
  }
  return []
}

export function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '')
}

// 12, "12", "1,234" -> number; anything else -> null
export function toNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/,/g, '').trim())
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

// Indian grouping: 107897 -> "1,07,897"
const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 })
export function formatNumber(value) {
  const number = toNumber(value)
  return number === null ? 'N/A' : numberFormat.format(number)
}

// "2026-11-28T..." -> "28 Nov 2026"
export const formatDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(+date) ? '' : date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
