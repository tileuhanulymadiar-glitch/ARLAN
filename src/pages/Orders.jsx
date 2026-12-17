import { usePreferences } from '../context/Preferences.jsx'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Status } from '../components/OrderUI.jsx'
import { money } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

export function Orders() {
  const { t } = usePreferences()

  const { orders, clearOrders, advance } = useShop()
  const [confirm, ask] = useState(false)
  return (
    <main className="wrap page orders">
      <h1>{t('Мои заказы')}</h1>
      <p className="hint">
        {t(
          'История и имена клиентов видны только в этой вкладке до перезагрузки. Сохраните нужные счета заранее.',
        )}
      </p>
      {orders.length ? (
        <>
          <div className="notice">
            <ShieldCheck size={20} />
            {t('Демо-режим. Кнопка смены статуса имитирует действие менеджера магазина.')}
          </div>
          {orders.map((o) => (
            <article key={o.number} className="order">
              <div>
                <h3>{o.number}</h3>
                <p className="sub">{o.date}</p>
              </div>
              <div>
                <b>{o.name}</b>
                <p className="sub">{money(o.total)}</p>
              </div>
              <div>
                <Status order={o} />
                {o.stage < 3 && (
                  <button className="under" onClick={() => advance(o)}>
                    {t('Следующий статус')}
                  </button>
                )}
              </div>
              <Link className="more" to={'/invoice/' + o.number}>
                {t('Счёт')}
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
          {confirm ? (
            <div className="confirm">
              {t('Удалить историю?')}{' '}
              <button
                className="under"
                onClick={() => {
                  clearOrders()
                  ask(false)
                }}
              >
                {t('Да, удалить')}
              </button>
              <button onClick={() => ask(false)}>{t('Отмена')}</button>
            </div>
          ) : (
            <button className="under" onClick={() => ask(true)}>
              {t('Очистить историю')}
            </button>
          )}
        </>
      ) : (
        <div className="blank">
          <h2>{t('Пока нет заказов')}</h2>
          <Link className="btn" to="/catalog">
            {t('В каталог')}
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </main>
  )
}
