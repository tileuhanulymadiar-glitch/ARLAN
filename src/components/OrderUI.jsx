import { usePreferences } from '../context/Preferences.jsx'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { money, orderStatus } from '../lib/pricing.js'

export function Summary({ sum, discount, shipping, promo }) {
  const { t } = usePreferences()

  return (
    <div className="summary">
      <p>
        <span>{t('Товары')}</span>
        {money(sum)}
      </p>
      {!!discount && promo && (
        <p>
          <span>
            {t('Скидка')} {promo.code} · {promo.percent}%
          </span>
          −{money(discount)}
        </p>
      )}
      <p>
        <span>{t('Доставка')}</span>
        {t(shipping ? money(shipping) : 'Бесплатно')}
      </p>
      <p>
        <strong>{t('Итого')}</strong>
        <strong>{money(sum - discount + shipping)}</strong>
      </p>
    </div>
  )
}
export function EmptyBag() {
  const { t } = usePreferences()

  return (
    <main className="blank">
      <h1>{t('Корзина пуста')}</h1>
      <p>{t('Здесь появятся вещи, которые вы добавите.')}</p>
      <Link className="btn" to="/catalog">
        {t('Перейти в каталог')}
        <ArrowRight size={18} />
      </Link>
    </main>
  )
}
export const Back = ({ to, label }) => (
  <Link className="back" to={to}>
    <ArrowLeft size={16} />
    {label}
  </Link>
)
export function Status({ order }) {
  const { t } = usePreferences()

  return <span className="status">{t(orderStatus(order))}</span>
}
