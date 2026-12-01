import { firstDefined } from '../components/utils'
import { PAGE_SIZE } from '../constant/constant'

const get = (obj, path) => path.split('.').reduce((value, key) => value?.[key], obj)
const pick = (obj, paths) => firstDefined(...paths.map((path) => get(obj, path)))

// First array of objects anywhere in the response (works with or without a { data: ... } wrapper)
function firstArray(root) {
  const queue = [root]
  let emptyFallback = null
  while (queue.length) {
    const node = queue.shift()
    if (Array.isArray(node)) {
      if (node.length && typeof node[0] === 'object') return node
      if (!node.length && !emptyFallback) emptyFallback = node
    } else if (node && typeof node === 'object') queue.push(...Object.values(node))
  }
  return emptyFallback ?? []
}

export function normalizeDirectory(raw, page) {
  const rows = (raw?.data ?? []).map((item, index) => {
    const state = pick(item, ['state', 'stateName', 'address.state', 'location.state'])
    const district = pick(item, ['district', 'districtName', 'address.district', 'location.district'])
    return {
      id: String(firstDefined(item._id, item.id, `${page}-${index}`)),
      name: pick(item, ['name', 'instituteName', 'institute_name', 'professionalName', 'fullName', 'title']),
      role: pick(item, ['role', 'designation', 'profession', 'specialization']),
      location:
        [district, state].filter(Boolean).join(', ') ||
        (typeof item.location === 'string' ? item.location : null) ||
        (typeof item.address === 'string' ? item.address : null),
      contactPerson: pick(item, ['contactPerson', 'contact_person', 'contactPersonName', 'contactName', 'contact.name', 'spocName']),
      phone: pick(item, ['phone', 'phoneNumber', 'phone_number', 'mobile', 'mobileNumber', 'contactNumber', 'contactPhone', 'contact.phone']),
      email: pick(item, ['email', 'emailId', 'email_id', 'contactEmail', 'contact.email']),
    }
  })

//   const total = findNumber(raw, ['total', 'totalCount', 'total_count', 'totalItems', 'totalRecords', 'count'])
//   const totalPages = findNumber(raw, ['totalPages', 'total_pages', 'pages']) ?? (total !== null ? Math.max(1, Math.ceil(total / PAGE_SIZE)) : null)
  const { total = null, totalPages = null } = raw?.meta ?? {}
  const hasNext = totalPages !== null ? page < totalPages : rows.length >= PAGE_SIZE

  return { rows, total, totalPages, hasNext }
}