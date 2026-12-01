import { getRouteApi } from '@tanstack/react-router'
import { useDirectory } from '../hooks/useDirectory'
import DataTable from '../components/DataTable'
import DirectoryFilters from '../components/DirectoryFilters'
import Pagination from '../components/Pagination'
import StatusPanel from '../components/StatusPanel'
import { DIRECTORY_TABS } from '../constant/constant'
import PageHeader from '../components/PageHeader'

const route = getRouteApi('/directory')
const dash = <span className="text-slate-300">—</span>

const columnsByType = {
    institutes: [
        { key: 'name', header: 'Institute', cell: (r) => <span className="font-medium text-slate-900">{r.name ?? dash}</span> },
        { key: 'location', header: 'Location' },
        { key: 'contactPerson', header: 'Contact person' },
        { key: 'phone', header: 'Phone', cell: (r) => (r.phone ? <a href={`tel:${r.phone}`} className="text-indigo-600 hover:underline">{r.phone}</a> : dash) },
        { key: 'email', header: 'Email', cell: (r) => (r.email ? <a href={`mailto:${r.email}`} className="break-all text-indigo-600 hover:underline">{r.email}</a> : dash) },
    ],
}
columnsByType.professionals = [
    { ...columnsByType.institutes[0], header: 'Professional' },
    { key: 'role', header: 'Role', cell: (r) => (r.role ? <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">{r.role}</span> : dash) },
    ...columnsByType.institutes.slice(1),
]

// '' -> undefined removes the key from the URL
const clean = (patch) => Object.fromEntries(Object.entries(patch).map(([key, value]) => [key, value === '' ? undefined : value]))

export default function Directory() {
    const search = route.useSearch() // validated URL params: tab, state, district, role, search, page
    const navigate = route.useNavigate()

    const type = search.tab ?? 'institutes'
    const query = {
        type,
        state: search.state ?? '',
        district: search.district ?? '',
        role: type === 'professionals' ? search.role ?? '' : '',
        search: search.search ?? '',
        page: search.page ?? 1,
    }

    const directory = useDirectory(query)
    const loading = directory.status === 'loading'
    const rows = directory.data?.rows ?? []

    // Any filter change resets to page 1 (page is removed from the URL)
    const onFilterChange = (patch, options) =>
        navigate({ search: (prev) => ({ ...prev, ...clean(patch), page: undefined }), replace: options?.replace })
    const onTabChange = (id) =>
        navigate({ search: (prev) => ({ ...prev, tab: id === 'institutes' ? undefined : id, role: undefined, page: undefined }) })
    const onPageChange = (page) => navigate({ search: (prev) => ({ ...prev, page: page > 1 ? page : undefined }) })

    return (
        <section className="space-y-6">
            <div>
                <PageHeader eyebrow="Directory" title="Institute and professional directory" subtitle="Find institutes and professionals by location, role or name." />
            </div>

            <div role="tablist" aria-label="Directory type" className="inline-flex gap-1 rounded-xl bg-slate-200/60 p-1">
                {DIRECTORY_TABS.map(({ id, label }) => (
                    <button
                        key={id}
                        role="tab"
                        id={`dir-tab-${id}`}
                        aria-selected={type === id}
                        aria-controls="dir-panel"
                        onClick={() => onTabChange(id)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${type === id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <DirectoryFilters type={type} values={query} onChange={onFilterChange} />

            <div id="dir-panel" role="tabpanel" aria-labelledby={`dir-tab-${type}`} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                {directory.status === 'error' ? (
                    <div className="p-5"><StatusPanel status="error" error={directory.error} onRetry={directory.retry} /></div>
                ) : directory.status === 'success' && rows.length === 0 ? (
                    <div className="p-5"><StatusPanel status="success" empty /></div>
                ) : (
                    <>
                        <DataTable caption={`${type} directory`} columns={columnsByType[type]} rows={rows} loading={loading} />
                        <Pagination
                            page={query.page}
                            totalPages={directory.data?.totalPages}
                            hasNext={Boolean(directory.data?.hasNext)}
                            disabled={loading}
                            onChange={onPageChange}
                        />
                    </>
                )}
            </div>
        </section>
    )
}