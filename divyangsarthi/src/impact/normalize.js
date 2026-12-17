import { firstDefined, toNumber } from '../utils'
import { LABEL_KEYS, TOTAL_ALIASES, VALUE_KEYS } from '../constant/constant'

const num = (value) => toNumber(value) ?? 0 // missing / non-numeric -> 0, never NaN or undefined
const root = (raw) => (raw?.data && typeof raw.data === 'object' ? raw.data : raw ?? {})

const humanize = (key) => String(key).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim().replace(/^./, (c) => c.toUpperCase())

/* ---------- B: summary ---------- */

const ROLES = [
  { key: 'institutes', label: 'Institutes', aliases: ['institutes', 'institute', 'totalinstitutes', 'institutecount'] },
  { key: 'educators', label: 'Educators', aliases: ['educators', 'educator', 'totaleducators', 'educatorcount', 'teachers'] },
  { key: 'parents', label: 'Parents', aliases: ['parents', 'parent', 'totalparents', 'parentcount'] },
  { key: 'therapists', label: 'Therapists', aliases: ['therapists', 'therapist', 'totaltherapists', 'therapistcount'] },
]

// Merges a nested `roles` object / [{ role, count }] array into one flat, lower-cased lookup
function flattenSummary(data) {
  const out = { ...data }
  for (const key of ['roles', 'roleCounts', 'roleWise']) {
    const value = data[key]
    if (Array.isArray(value)) value.forEach((i) => { out[i.role ?? i.name ?? i.label] = i.count ?? i.total ?? i.value })
    else if (value && typeof value === 'object') Object.assign(out, value)
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [String(k).toLowerCase(), v]))
}

export function normalizeSummary(raw) {
  const map = flattenSummary(root(raw))
  const used = new Set(TOTAL_ALIASES)
  const pick = (aliases) => { aliases.forEach((a) => used.add(a)); return num(firstDefined(...aliases.map((a) => map[a]))) }

  const total = pick(TOTAL_ALIASES)
  const roles = ROLES.map(({ key, label, aliases }) => ({ key, label, value: pick(aliases) }))
  // any other numeric field the API returns becomes an extra card
  const extras = Object.entries(map)
    .filter(([key, value]) => !used.has(key) && !['roles', 'rolecounts', 'rolewise'].includes(key) && typeof value !== 'boolean' && toNumber(value) !== null)
    .map(([key, value]) => ({ key, label: humanize(key), value: num(value) }))
  return { total, roles: [...roles, ...extras] }
}

/* ---------- C: state-wise ----------
   API shape: data = { "andhra pradesh": { Institute, Educator, Parent: { parentsWithOrganisation,
   parentsWithoutOrganisation }, Student, institutes: [...], individualEducators, speechTherapists, ... } } */
const LOWER_WORDS = new Set(['and', 'of'])
const titleCase = (text) => text.trim().split(/\s+/).map((w, i) => (i && LOWER_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ')

// Everyone counted as a "professional": educators plus each kind of therapist
const PROFESSIONAL_FIELDS = ['Educator', 'individualEducators', 'speechTherapists', 'physioTherapists', 'psychologists', 'occupationalTherapists']

const phone = (value) => toNumber(value) || null // 9440931182 / "9440931182" -> number; "", null, 0 -> null
const text = (value) => String(value ?? '').trim()

// Columns of the state table
const STATE_COLUMNS = [
  { key: 'institutes', label: 'Institutes' },
  { key: 'educators', label: 'Educators' },
  { key: 'parents', label: 'Parents' },
]

export function normalizeStates(raw) {
  const rows = Object.entries(root(raw)).filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value)).map(([key, s]) => {
      const name = titleCase(key)

      // Parent is { parentsWithOrganisation, parentsWithoutOrganisation } (or a plain number)
      const withOrganisation = typeof s.Parent === 'object' ? num(s.Parent?.parentsWithOrganisation) : num(s.Parent)
      const withoutOrganisation = typeof s.Parent === 'object' ? num(s.Parent?.parentsWithoutOrganisation) : 0

      const institutes = (Array.isArray(s.institutes) ? s.institutes : []).map((item, index) => ({
        id: String(firstDefined(item._id, `${key}-${index}`)),
        name: text(item.name) || 'Unnamed institute',
        state: name,
        district: text(item.district),
        email: text(item.email),
        contactNumber: phone(item.contactNumber),
        instituteMobile: phone(item.instituteMobile),
      }))

      return {
        id: key,
        name,
        institutes,
        metrics: {
          institutes: toNumber(s.Institute) ?? institutes.length,
          educators: num(s.Educator),
          parents: withOrganisation + withoutOrganisation,
          professionals: PROFESSIONAL_FIELDS.reduce((total, field) => total + num(s[field]), 0), // Collaboration page
          pwids: num(s.Student), // Collaboration page
        },
        // extra numbers shown at the top of the institutes modal
        details: [
          { label: 'Parents with organisation', value: withOrganisation },
          { label: 'Parents without organisation', value: withoutOrganisation },
          { label: 'Individual educators', value: num(s.individualEducators) },
          { label: 'Speech therapists', value: num(s.speechTherapists) },
          { label: 'Physio therapists', value: num(s.physioTherapists) },
          { label: 'Psychologists', value: num(s.psychologists) },
          { label: 'Occupational therapists', value: num(s.occupationalTherapists) },
        ],
      }
    })

  return { rows, columns: STATE_COLUMNS }
}

/* ---------- D: demographics -> [{ label, value }] ---------- */

/* ---------- D: demographics -> { gender: [{ label, value }], age: [{ label, value }] } ---------- */
function toSeries(node) {
  if (Array.isArray(node)) {
    return node.flatMap((item) => {
      if (!item || typeof item !== 'object') return []
      const label = firstDefined(...LABEL_KEYS.map((k) => item[k]))
      const value = toNumber(firstDefined(...VALUE_KEYS.map((k) => item[k])))
      return label !== undefined && value !== null ? [{ label: String(label), value }] : []
    })
  }
  if (node && typeof node === 'object') {
    return Object.entries(node).flatMap(([key, value]) => {
      const n = typeof value === 'boolean' ? null : toNumber(value)
      // keep keys with digits as they are ("0-5", "50+"), humanize the rest ("male" -> "Male")
      return n !== null ? [{ label: /\d/.test(key) ? key : humanize(key), value: n }] : []
    })
  }
  return []
}

// Finds a group by key name; looks one level deeper if the group wraps its data
function findGroup(data, pattern) {
  const entry = Object.entries(data).find(([key]) => pattern.test(key))
  if (!entry) return []
  const direct = toSeries(entry[1])
  return direct.length ? direct : Object.values(entry[1] ?? {}).map(toSeries).find((s) => s.length) ?? []
}

const byLeadingNumber = (a, b) => (parseInt(a.label, 10) || 0) - (parseInt(b.label, 10) || 0)

export function normalizeDemographics(raw) {
  const data = root(raw)
  return {
    gender: findGroup(data, /gender|sex/i).sort((a, b) => b.value - a.value), // largest first: Male, Female, Other
    age: findGroup(data, /^age|age[_\s-]?group/i).sort(byLeadingNumber),
  }
}
/* ---------- Collaboration page: the five totals ---------- */

// /api/analytics/public/summary -> { institutes, professionals, parents, pwids, assessments }
// API shape: data = { totalStudents, roles: { Institute, Educator, IndividualEducator, SpeechTherapist, PhysioTherapist,
// Psychologist, OccupationalTherapist, Parent, ... }, assessments: { disha, entryLevel, ... } }
const PROFESSIONAL_ROLES = ['Educator', 'IndividualEducator', 'SpeechTherapist', 'PhysioTherapist', 'Psychologist', 'OccupationalTherapist']

export function normalizeCollaborationTotals(raw) {
  const data = root(raw)
  const roles = data.roles ?? {}
  return {
    institutes: num(roles.Institute ?? data.institutes),
    professionals: PROFESSIONAL_ROLES.reduce((total, role) => total + num(roles[role]), 0),
    parents: num(roles.Parent ?? data.parents),
    pwids: num(data.totalStudents ?? data.students),
    // "Baseline assessments, IEPs created and learning in progress" (same sum as the old site)
    assessments: num(data.assessments?.disha) + num(data.assessments?.entryLevel),
  }
}

/* ---------- landing page: state collaboration cards ---------- */

// { "punjab": { Institute, Educator, Parent: {...}, Student, ... } } -> [{ id, name, pwids, institutions, professionals, parents }]
export function normalizeStateCards(raw) {
  return Object.entries(root(raw))
    .filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value))
    .map(([key, s]) => ({
      id: key,
      name: titleCase(key),
      pwids: num(s.Student),
      institutions: toNumber(s.Institute) ?? (Array.isArray(s.institutes) ? s.institutes.length : 0),
      professionals: PROFESSIONAL_FIELDS.reduce((sum, field) => sum + num(s[field]), 0),
      parents: typeof s.Parent === 'object'
        ? num(s.Parent?.parentsWithOrganisation) + num(s.Parent?.parentsWithoutOrganisation)
        : num(s.Parent),
    }))
}
