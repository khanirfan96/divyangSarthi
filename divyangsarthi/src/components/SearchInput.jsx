import { Search } from 'lucide-react'

// Text input with a search icon on the left. onChange receives the new string.
// Label it with `aria-label`, or a <label htmlFor={id}> outside.
//  className       wrapper classes (width, margins)
//  inputClassName  input styling (border, padding, focus ring); keep a left padding for the icon
//  iconClassName   icon position / colour
export default function SearchInput({ value, onChange, className = '', inputClassName = '', iconSize = 16, iconClassName = 'left-3.5 text-slate-400', ...inputProps }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={iconSize} aria-hidden="true" className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${iconClassName}`} />
      <input id={inputProps.id} type="search" value={value} onChange={(event) => onChange(event.target.value)} className={inputClassName} {...inputProps} />
    </div>
  )
}
