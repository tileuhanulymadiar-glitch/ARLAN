import { usePreferences } from '../context/Preferences.jsx'
import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Download, Printer } from 'lucide-react'
import { logo } from '../lib/media.js'
import { pay } from '../config/shop.js'
import { Summary, Back, Status } from '../components/OrderUI.jsx'
import { money, sizeText } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'
import { saveInvoice } from '../lib/saveInvoice.js'

export function Invoice() {
  const { t } = usePreferences()

  const { number } = useParams(),
    { orders } = useShop(),
    o = orders.find((x) => x.number === number)
  const sheet = useRef()
  if (!o)
    return (
      <main className="blank">
        <h2>{t('Счёт недоступен')}</h2>
        <p>{t('Заказы хранятся только до перезагрузки страницы.')}</p>
        <Link className="btn" to="/orders">
          {t('Мои заказы')}
        </Link>
      </main>
    )
  function download() {
    saveInvoice(sheet.current, o.number)
  }
  return (
    <main className="wrap page invoicePage">
      <Back to="/orders" label={t('Все заказы')} />
      <div className="between">
        <h1>{t('Заказ оформлен')}</h1>
        <Status order={o} />
      </div>
      <div className="notice">
        <Check size={20} />
        <span>
          {t(
            'Учебный заказ. Сохраните счёт до обновления страницы. Для PDF выберите «Сохранить как PDF» в окне печати.',
          )}
        </span>
      </div>
      <div className="actions">
        <button className="btn" onClick={() => window.print()}>
          <Printer size={18} />
          {t('Печать / PDF')}
        </button>
        <button className="btn light" onClick={download}>
          <Download size={18} />
          {t('Скачать счёт')}
        </button>
      </div>
      <article className="invoice" ref={sheet}>
        <img src={logo} width="155" alt="ARLAN" />
        <h2>
          {t('Счёт на оплату №')} {o.number}
        </h2>
        <p>
          {t('Заказ №')} {o.number} {t('от')} {o.date}
        </p>
        <div className="requisites">
          <div>
            <b>{t('Получатель')}</b>
            <p>
              {t('ТОО «ARLAN Studio»')}
              <br />
              {t('БИН 000 000 000 000')}
              <br />
              {t('Банк «Пример» · БИК DEMOKZ00')}
              <br />
              {t('ИИК KZ00 0000 0000 0000 0000')}
              <br />
              hello@arlan.example
            </p>
          </div>
          <div>
            <b>{t('Покупатель')}</b>
            <p>
              {o.name}
              <br />
              {o.phone}
              <br />
              {o.email}
              <br />
              {t(o.pickup ? 'Самовывоз' : 'Курьер')} · {o.pickup ? t(o.address) : o.address}
            </p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>{t('Товар / размер')}</th>
              <th>{t('Цена')}</th>
              <th>{t('Шт.')}</th>
              <th>{t('Сумма')}</th>
            </tr>
          </thead>
          <tbody>
            {o.rows.map((r) => (
              <tr key={r.id}>
                <td>
                  {t(r.p.name)} · {t(r.p.color)} · {t(sizeText(r.size))}
                </td>
                <td>{money(r.p.price)}</td>
                <td>{r.qty}</td>
                <td>{money(r.qty * r.p.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Summary {...o} />
        <p>
          <b>{t('Оплата')}</b> · {t(o.method)}{' '}
          {t(o.method === pay[1] ? '· Оплачено (имитация)' : '')}
        </p>
        {o.comment && (
          <p>
            <b>{t('Комментарий')}</b> · {o.comment}
          </p>
        )}
        <p className="hint">{t('Учебный счёт. Реквизиты вымышлены. Не переводите деньги.')}</p>
      </article>
    </main>
  )
}
