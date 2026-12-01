export const PERIODS = [
  { key: 'all', label: 'Today', param: 'all' },
  { key: 'yesterday', label: 'Yesterday', param: 'last_1_day' },
  { key: 'week', label: 'This Week', param: 'last_7_days' },
]

export const fieldClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'

export const buttonClass = 'inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700'

export const tones = {
  indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
  emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  sky: 'bg-sky-50 text-sky-600 ring-sky-100',
}

export const PAGE_SIZE = 10

export const DIRECTORY_TABS = [
  { id: 'institutes', label: 'Institutes' },
  { id: 'professionals', label: 'Professionals' },
]

export const LANGUAGES = ['English', 'Hindi']

export const TOTAL_ALIASES = ['totalstudents', 'total_students', 'students', 'studentcount', 'totalstudent', 'total']

export const LABEL_KEYS = ['label', 'name', 'category', 'type', 'gender', 'ageGroup', 'age_group', 'disability', '_id', 'key']
export const VALUE_KEYS = ['count', 'value', 'total', 'students', 'totalStudents']