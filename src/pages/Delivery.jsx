import { usePreferences } from '../context/Preferences.jsx'
import { pickupAddress, freeFrom, courierPrice } from '../config/shop.js'
import { money } from '../lib/pricing.js'

export function Delivery() {
  const { t } = usePreferences()

  return (
    <main className="wrap page reading">
      <h1>{t('Доставка и оплата')}</h1>
      <h3>{t('Курьер по Казахстану')}</h3>
      <p>
        {t('2–5 рабочих дней. Стоимость')} {money(courierPrice)}
        {t('. Если после применения промокода сумма товаров достигает')} {money(freeFrom)}
        {t(', доставим бесплатно.')}
      </p>
      <h3>{t('Самовывоз')}</h3>
      <p>
        {t('Бесплатно на следующий день. Учебный пункт выдачи —')} {t(pickupAddress)}
        {t('. Приходите после статуса «Готов к выдаче».')}
      </p>
      <h3>{t('Оплата')}</h3>
      <p>
        {t(
          'Выберите оплату по счёту, картой или при получении. Это учебная витрина. Списаний и реальных отправлений нет. Не вводите настоящие личные или банковские данные.',
        )}
      </p>
    </main>
  )
}
