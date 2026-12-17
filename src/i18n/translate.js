import labels from './interface.js'
import goods from './products.js'
const dictionary = { ...labels, ...goods }
// Keep stable Russian values in the catalog, URLs and saved cart.
export function translate(text, lang) {
  if (lang === 'ru' || typeof text !== 'string') return text
  const key = text.trim()
  const index = lang === 'kk' ? 1 : 0
  if (Object.hasOwn(dictionary, key)) return text.replace(key, () => dictionary[key][index])
  const order = key.match(/^Заказ (AR-\d+) принят$/)
  if (order) return [translate('Заказ', lang), order[1], translate('принят', lang)].join(' ')
  const status = key.match(/^(AR-\d+) · (.*)$/)
  if (status) return status[1] + ' · ' + translate(status[2], lang)
  return text
}
