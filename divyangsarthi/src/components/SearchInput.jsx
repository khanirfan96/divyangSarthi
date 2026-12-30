import { Search } from 'lucide-react'

// The site's standard search box (Resource Hub, Content Analytics)
const SEARCH_BOX = 'w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100'

// Text input with a search icon on the left. onChange receives the new string.
// Label it with `aria-label`, or a <label htmlFor={id}> outside.
//  className       wrapper classes (width, margins)
//  inputClassName  input styling (border, padding, focus ring); defaults to the site's search box. Keep a left padding for the icon
//  iconClassName   icon position / colour
export default function SearchInput({ value, onChange, className = '', inputClassName = SEARCH_BOX, iconSize = 16, iconClassName = 'left-3.5 text-slate-400', ...inputProps }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={iconSize} aria-hidden="true" className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${iconClassName}`} />
      <input id={inputProps.id} type="search" value={value} onChange={(event) => onChange(event.target.value)} className={inputClassName} {...inputProps} />
    </div>
  )
}
