import { Search, X } from 'lucide-react'
import { useDebouncedField } from '../hooks/useDebouncedField'
import { useDirectoryFilters } from '../hooks/useDirectoryFilters'
import { fieldClass } from '../constant/constant'


function Field({ id, label, children, hint }) {
    return (
        <div>
            <label htmlFor={id} className="mb-1 block text-xs font-medium text-slate-500">{label}</label>
            {children}
            {hint && <p className="mt-1 text-xs text-amber-600">{hint}</p>}
        </div>
    )
}

// Text input that commits to the URL 400ms after typing stops
function TextFilter({ id, label, value, onCommit, placeholder, minLength = 0, withIcon = false }) {
    const { draft, setDraft, tooShort } = useDebouncedField(value, onCommit, { delay: 400, minLength })
    return (
        <Field id={id} label={label} hint={tooShort ? `Type at least ${minLength} characters to search` : null}>
            <div className="relative">
                {withIcon && <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />}
                <input
                    id={id}
                    type="search"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={placeholder}
                    className={`${fieldClass} ${withIcon ? 'pl-10' : ''}`}
                />
            </div>
        </Field>
    )
}

// onChange(patch, options) -> patch is merged into the URL search params
export default function DirectoryFilters({ type, values, onChange }) {
    const hasFilters = Boolean(values.state || values.district || values.role || values.search)
    const typed = { replace: true }
    const filters = useDirectoryFilters({ type, state: values.state, district: values.district })

    return (
        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                <Field id="dir-state" label="State" hint={filters.statesError ? 'Could not load states' : null}>
                    <select
                        id="dir-state"
                        value={values.state}
                        disabled={filters.statesLoading}
                        onChange={(event) => onChange({ state: event.target.value, district: '' })}
                        className={fieldClass}
                    >
                        <option value="">{filters.statesLoading ? 'Loading states…' : 'All states'}</option>
                        {filters.states.map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                </Field>

                <Field id="dir-district" label="District" hint={filters.districtsError ? 'Could not load districts' : null}>
                    <select
                        id="dir-district"
                        value={values.district}
                        disabled={filters.districtsLoading}
                        onChange={(event) => onChange({ district: event.target.value })}
                        className={fieldClass}
                    >
                        <option value="">{filters.districtsLoading ? 'Loading districts…' : 'All districts'}</option>
                        {filters.districts.map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                </Field>

                {type === 'professionals' && (
                    <TextFilter id="dir-role" label="Role" value={values.role} placeholder="Any role" onCommit={(role) => onChange({ role }, typed)} />
                )}

                <TextFilter
                    id="dir-search"
                    label="Search"
                    value={values.search}
                    placeholder={type === 'institutes' ? 'Search institutes…' : 'Search professionals…'}
                    minLength={2}
                    withIcon
                    onCommit={(search) => onChange({ search }, typed)}
                />
            </div>

            {hasFilters && (
                <button
                    type="button"
                    onClick={() => onChange({ state: '', district: '', role: '', search: '' })}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                    <X size={14} />Clear all filters
                </button>
            )}
        </div>
    )
}