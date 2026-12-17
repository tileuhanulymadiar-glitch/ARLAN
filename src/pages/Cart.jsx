import { usePreferences } from '../context/Preferences.jsx'
import { productPath } from '../lib/catalog.js'
import { freeFrom } from '../config/shop.js'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus, Minus, Trash2 } from 'lucide-react'
import { productPhoto } from '../lib/media.js'
import { Summary, EmptyBag, Back } from '../components/OrderUI.jsx'
import { Promo } from '../components/Promo.jsx'
import { money, sizeText, delivery } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

export function Cart() {
  const { t } = usePreferences()

  const { rows, sum, discount, promo, count, quantity } = useShop()
  if (!count) return <EmptyBag />
  const shipping = delivery(sum - discount, false)
  return (
    <main className="wrap page">
      <h1>
        {t('Корзина')} <sup>{count}</sup>
      </h1>
      <div className="columns">
        <section>
          {rows.map(({ p, id, qty, size }) => (
            <article key={id} className="lineItem">
              <Link className="lineImage" to={productPath(p)}>
                <img src={productPhoto(p)} alt={t(p.name)} />
              </Link>
              <div>
                <Link className="lineName" to={productPath(p)}>
                  {t(p.name)}
                </Link>
                <p className="sub">
                  {t(p.color)} · {t(sizeText(size))}
                </p>
                <div className="quantity">
                  <button
                    disabled={qty <= 1}
                    aria-label={t('Уменьшить количество')}
                    onClick={() => quantity(id, qty - 1)}
                  >
                    <Minus size={15} />
                  </button>
                  {qty}
                  <button
                    disabled={qty >= 99}
                    aria-label={t('Увеличить количество')}
                    onClick={() => quantity(id, qty + 1)}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <div className="lineEnd">
                <b>{money(p.price * qty)}</b>
                <button aria-label={t('Удалить · ') + t(p.name)} onClick={() => quantity(id, 0)}>
                  <Trash2 size={19} />
                </button>
              </div>
            </article>
          ))}
          <Back to="/catalog" label={t('Продолжить покупки')} />
        </section>
        <aside className="bill">
          <h2>{t('Ваш заказ')}</h2>
          <Promo />
          <Summary sum={sum} discount={discount} promo={promo} shipping={shipping} />
          <Link to="/checkout" className="btn wide">
            {t('Оформить заказ')}
            <ArrowRight size={19} />
          </Link>
          <p className="hint">
            {shipping
              ? t('До бесплатной доставки ещё ') +
                money(freeFrom - sum + discount) +
                t('. При самовывозе доставка бесплатна.')
              : t('Курьерская доставка и самовывоз бесплатно.')}
          </p>
        </aside>
      </div>
    </main>
  )
}
