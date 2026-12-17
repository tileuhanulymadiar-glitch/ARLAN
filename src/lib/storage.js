export function saved(key, validate) {
  try {
    const raw = JSON.parse(localStorage.getItem('arlan.' + key) || '[]')
    if (!Array.isArray(raw)) return []
    const rows = raw.filter(validate)
    if (new Set(rows.map((x) => x.id || x)).size === rows.length) return rows
  } catch {}
  return []
}
export function persist(key, value) {
  try {
    localStorage.setItem('arlan.' + key, JSON.stringify(value))
  } catch {}
}
export const validQty = (q) => Number.isInteger(q) && q > 0 && q <= 99

export function recentList(list, id) {
  return [id, ...list.filter((item) => item.split('~')[0] !== id.split('~')[0])].slice(0, 4)
}
