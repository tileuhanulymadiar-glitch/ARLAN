import { freeFrom, courierPrice, promotions } from '../config/shop.js'

export const money = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₸'
export const sizeText = (size) =>
  size === 'OS' ? 'Единый' : /^\d{2}$/.test(size) ? 'EU ' + size : size
export const delivery = (amount, pickup) => (pickup || amount >= freeFrom ? 0 : courierPrice)
export const statuses = ['Принят', 'Собирается', 'В пути', 'Получен']
export const orderStatus = (order) =>
  order.pickup && order.stage === 2 ? 'Готов к выдаче' : statuses[order.stage]

export function findPromotion(value) {
  if (typeof value !== 'string') return null
  const code = value.trim().toUpperCase()
  return promotions.find((item) => item.code === code) ?? null
}
export function totals(rows, promo = null) {
  const count = rows.reduce((n, x) => n + x.qty, 0)
  const sum = rows.reduce((n, x) => n + x.qty * x.p.price, 0)
  return { count, sum, discount: promo ? Math.round((sum * promo.percent) / 100) : 0 }
}
