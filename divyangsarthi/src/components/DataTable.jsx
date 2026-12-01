// Reusable table. columns: [{ key, header, cell?: (row) => node, className? }]
export default function DataTable({ caption, columns, rows = [], loading = false, skeletonRows = 6 }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-175 text-left text-sm" aria-busy={loading}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
            {columns.map((column) => <th key={column.key} scope="col" className="px-5 py-3">{column.header}</th>)}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: skeletonRows }, (_, i) => (
                <tr key={i} className="animate-pulse border-b border-slate-100 last:border-0">
                  {columns.map((column) => <td key={column.key} className="px-5 py-4"><div className="h-4 w-4/5 rounded bg-slate-200" /></td>)}
                </tr>
              ))
            : rows.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-indigo-50/40">
                  {columns.map((column) => (
                    <td key={column.key} className={`px-5 py-3.5 text-slate-600 ${column.className ?? ''}`}>
                      {column.cell ? column.cell(row) : row[column.key] ?? <span className="text-slate-300">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  )
}