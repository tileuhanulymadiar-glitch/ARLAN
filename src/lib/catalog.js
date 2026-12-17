import { translate } from '../i18n/translate.js'
import { shoeSizes, isShoe } from './footwear.js'
import { colorNames, withColor, palette } from './colors.js'

export const unique = (rows) => [...new Set(rows)]
export const categoryPath = (c) => '/catalog?category=' + encodeURIComponent(c)
export const productPath = (p) => '/product/' + p.id + (p.tone ? '?color=' + p.tone : '')
const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'OS']
export const sizes = [...apparelSizes, ...shoeSizes]
const normalize = (text) => text.trim().toLowerCase().replaceAll('ё', 'е')
const sizeTokens = new Set(sizes.map(normalize))

const allColours = new Set(
  Object.keys(palette)
    .flatMap((c) => [c, translate(c, 'en'), translate(c, 'kk')])
    .map(normalize),
)

function matchesText(p, q) {
  if (!q) return true
  const fields = [p.name, p.category, p.finish, p.color]
  // Exact colour searches should not pick up accents mentioned in descriptions.
  const names = [p.color, translate(p.color, 'en'), translate(p.color, 'kk')].map(normalize)
  if (allColours.has(normalize(q))) return names.includes(normalize(q))
  fields.push(p.detail)
  const text = normalize(
    [
      'arlan арлан',
      p.id,
      ...fields.flatMap((value) => [value, translate(value, 'en'), translate(value, 'kk')]),
    ].join(' '),
  )
  const available = p.sizes.map(normalize)
  return normalize(q)
    .split(/\s+/)
    .every((token) => (sizeTokens.has(token) ? available.includes(token) : text.includes(token)))
}

export function match(p, q) {
  return colorNames(p).some((c) => matchesText(withColor(p, c), q))
}

export function validProducts(items) {
  const fields = ['id', 'name', 'category', 'color', 'finish', 'detail', 'fabric', 'care']
  return (
    Array.isArray(items) &&
    items.every(
      (p) =>
        p &&
        fields.every((k) => typeof p[k] === 'string' && p[k].trim()) &&
        /^[a-z0-9-]{1,32}$/.test(p.id) &&
        !('tone' in p || 'baseColor' in p) &&
        Number.isSafeInteger(p.price) &&
        p.price > 0 &&
        p.price <= 10000000 &&
        Array.isArray(p.variants) &&
        colorNames(p).every((c) => typeof c === 'string' && Object.hasOwn(palette, c)) &&
        new Set(colorNames(p)).size === colorNames(p).length &&
        Array.isArray(p.sizes) &&
        p.sizes.length > 0 &&
        p.sizes.every((s) => (isShoe(p) ? shoeSizes : apparelSizes).includes(s)) &&
        new Set(p.sizes).size === p.sizes.length,
    ) &&
    new Set(items.map((x) => x.id)).size === items.length
  )
}
export const groupLabels = {
  category: 'Категория',
  size: 'Размер',
  color: 'Цвет',
  finish: 'Декор ARLAN',
}
export const hasOption = (p, k, val) =>
  k === 'size' ? p.sizes.includes(val) : k === 'color' ? colorNames(p).includes(val) : p[k] === val
export function filterProducts(pool, params, lang = 'ru') {
  const q = params.get('q') || ''
  const sort = params.get('sort')
  const max = priceLimit(params)
  const colors = params.getAll('color')
  const groups = Object.keys(groupLabels)
    .filter((k) => k !== 'color' && params.has(k))
    .map((k) => [k, params.getAll(k)])
  const rows = []
  for (const p of pool) {
    if (max !== null && p.price > max) continue
    if (!groups.every(([k, values]) => values.some((v) => hasOption(p, k, v)))) continue
    const color = colorNames(p).find(
      (c) => (!colors.length || colors.includes(c)) && matchesText(withColor(p, c), q),
    )
    if (color) rows.push(withColor(p, color))
  }
  if (sort === 'low' || sort === 'high')
    rows.sort((a, b) => (sort === 'low' ? 1 : -1) * (a.price - b.price))
  if (sort === 'name')
    rows.sort((a, b) => translate(a.name, lang).localeCompare(translate(b.name, lang), lang))
  return rows
}
export function priceLimit(params) {
  const raw = params.get('max')
  return raw && /^\d{1,8}$/.test(raw) ? Number(raw) : null
}
