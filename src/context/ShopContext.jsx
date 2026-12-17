import { usePreferences } from '../context/Preferences.jsx'
import { indexProducts, itemKey } from '../lib/colors.js'
import { useState, useEffect, createContext, useContext, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X, Check } from 'lucide-react'
import { delivery, orderStatus, totals, findPromotion } from '../lib/pricing.js'
import { saved, persist, validQty, recentList } from '../lib/storage.js'

const ShopContext = createContext(null)
export const useShop = () => useContext(ShopContext)
export function Shop({ products, children }) {
  const { t } = usePreferences()

  const byKey = useMemo(() => indexProducts(products), [products])
  const variants = useMemo(
    () =>
      new Map(
        [...byKey].flatMap(([id, p]) => p.sizes.map((size) => [id + ':' + size, { p, size }])),
      ),
    [byKey],
  )
  const [basket, setBasket] = useState(() =>
    saved('bag', (x) => x && variants.has(x.id) && validQty(x.qty)).map(({ id, qty }) => ({
      id,
      qty,
    })),
  )
  const [favorites, setFav] = useState(() => saved('favorites', (id) => byKey.has(id)))
  const [promo, setPromo] = useState(() =>
    basket.length ? findPromotion(saved('promo', (code) => !!findPromotion(code))[0]) : null,
  )
  const [recent, setRecent] = useState(() => saved('recent', (id) => byKey.has(id)).slice(0, 4))
  const remember = useCallback((id) => setRecent((old) => recentList(old, id)), [])
  const [orders, setOrders] = useState([])
  const [toast, setToast] = useState(null)
  const notify = useCallback((text, to, action) => setToast({ text, to, action }), [])
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000)
      return () => clearTimeout(t)
    }
  }, [toast])
  useEffect(() => persist('bag', basket), [basket])
  useEffect(() => persist('favorites', favorites), [favorites])
  useEffect(() => persist('promo', promo ? [promo.code] : []), [promo])
  useEffect(() => persist('recent', recent), [recent])
  const value = useMemo(() => {
    const rows = basket.map((x) => ({ ...x, ...variants.get(x.id) }))
    const { count, sum, discount } = totals(rows, promo)
    function quantity(id, qty) {
      if (qty === 0) {
        setBasket((old) => old.filter((r) => r.id !== id))
        if (rows.length === 1) setPromo(null)
      } else if (validQty(qty)) setBasket((old) => old.map((r) => (r.id === id ? { id, qty } : r)))
    }
    function add(p, size) {
      const id = itemKey(p) + ':' + size
      if (!variants.has(id)) return false
      const row = rows.find((r) => r.id === id)
      if (row?.qty === 99) {
        notify('В корзине уже 99 штук этого размера')
        return false
      }
      if (row) quantity(id, row.qty + 1)
      else setBasket((old) => [...old, { id, qty: 1 }])
      notify('Добавлено в корзину', '/cart', 'Перейти')
      return true
    }
    function favorite(id) {
      const exists = favorites.includes(id)
      setFav(exists ? favorites.filter((x) => x !== id) : [id, ...favorites])
      notify(
        exists ? 'Удалено из избранного' : 'Добавлено в избранное',
        exists ? null : '/favorites',
        'Открыть',
      )
    }
    function createOrder(form) {
      const number = 'AR-' + Date.now().toString().slice(-8)
      const shipping = delivery(sum - discount, form.pickup)
      const order = {
        ...form,
        number,
        rows,
        sum,
        discount,
        promo,
        shipping,
        total: sum - discount + shipping,
        stage: 0,
        date: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }),
      }
      setOrders((current) => [order, ...current])
      setBasket([])
      setPromo(null)
      notify('Заказ ' + number + ' принят', '/orders', 'Все заказы')
      return number
    }
    function advance(order) {
      if (order.stage >= 3) return
      const next = { ...order, stage: order.stage + 1 }
      setOrders((old) => old.map((o) => (o.number === order.number ? next : o)))
      notify(order.number + ' · ' + orderStatus(next), '/invoice/' + order.number, 'Счёт')
    }
    return {
      products,
      byKey,
      rows,
      sum,
      count,
      discount,
      promo,
      setPromo,
      recent: recent.map((id) => byKey.get(id)).filter(Boolean),
      clearRecent: () => setRecent([]),
      remember,
      favorites,
      orders,
      add,
      quantity,
      favorite,
      createOrder,
      advance,
      notify,
      clearOrders: () => setOrders([]),
    }
  }, [basket, products, byKey, variants, favorites, promo, orders, notify, recent, remember])
  return (
    <ShopContext.Provider value={value}>
      {children}
      <div role="status" className="alerts">
        {toast && (
          <div className="toast">
            <Check size={18} />
            <span>{t(toast.text)}</span>
            {toast.to && (
              <Link onClick={() => setToast(null)} to={toast.to}>
                {t(toast.action)}
                <ArrowUpRight size={15} />
              </Link>
            )}
            <button aria-label={t('Скрыть уведомление')} onClick={() => setToast(null)}>
              <X size={17} />
            </button>
          </div>
        )}
      </div>
    </ShopContext.Provider>
  )
}
