const text = (value) => (value == null ? '' : String(value).trim())

export function validateDirectorySearch(raw) {
  const page = Number(raw.page)
  return {
    tab: raw.tab === 'professionals' ? 'professionals' : undefined,
    state: text(raw.state) || undefined,
    district: text(raw.district) || undefined,
    role: text(raw.role) || undefined,
    search: text(raw.search) || undefined,
    page: Number.isInteger(page) && page > 1 ? page : undefined,
  }
}