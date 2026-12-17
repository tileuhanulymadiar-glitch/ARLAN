import { usePreferences } from '../context/Preferences.jsx'
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { productPhoto } from '../lib/media.js'
import { pickupAddress, pay, courierPrice } from '../config/shop.js'
import { Summary, EmptyBag, Back } from '../components/OrderUI.jsx'
import { validate } from '../lib/validation.js'
import { money, sizeText, delivery } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

const initial = {
  name: '',
  phone: '',
  email: '',
  pickup: false,
  address: '',
  comment: '',
  method: pay[0],
}
export function Checkout() {
  const { t } = usePreferences()

  const { rows, sum, discount, promo, count, createOrder } = useShop(),
    go = useNavigate(),
    lock = useRef(false)
  const [form, set] = useState(initial),
    [errors, warn] = useState({})
  if (!count) return <EmptyBag />
  function update(k, v) {
    set((old) => ({ ...old, [k]: v }))
    warn((old) => ({ ...old, [k]: undefined }))
  }
  function field(k, label, placeholder, type = 'text', limit = 96) {
    const props = {
      name: k,
      id: k,
      placeholder: t(placeholder),
      type,
      maxLength: limit,
      autoComplete: 'off',
      value: form[k],
      onChange: (e) => update(k, e.target.value),
      required: k !== 'comment',
      'aria-invalid': !!errors[k],
      'aria-describedby': errors[k] ? k + '-error' : undefined,
    }
    return (
      <label className="field">
        {t(label)}
        {k === 'comment' ? <textarea {...props} rows="3" /> : <input {...props} />}
        {errors[k] && (
          <small role="alert" className="error" id={k + '-error'}>
            {t(errors[k])}
          </small>
        )}
      </label>
    )
  }
  function submit(e) {
    e.preventDefault()
    const problems = validate(form),
      first = Object.keys(problems)[0]
    warn(problems)
    if (first) {
      document.getElementById(first).focus()
      return
    }
    if (lock.current) return
    lock.current = true
    const data = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
    )
    if (data.pickup) data.address = pickupAddress
    const number = createOrder(data)
    go('/invoice/' + number, { replace: true })
  }
  const shipping = delivery(sum - discount, form.pickup)
  return (
    <main className="wrap page checkout">
      <Back to="/cart" label={t('В корзину')} />
      <h1>{t('Оформление заказа')}</h1>
      <form noValidate onSubmit={submit} autoComplete="off" className="columns">
        <div className="formPart">
          <div className="notice">
            <ShieldCheck size={22} />
            <span>
              {t(
                'Учебный заказ. Укажите вымышленные данные. Они останутся в этой вкладке до перезагрузки. Деньги не списываются.',
              )}
            </span>
          </div>
          <fieldset>
            <legend>{t('01 Контакты')}</legend>
            {field('name', 'ФИО', 'Фамилия Имя Отчество')}
            <div className="twoFields">
              {field('phone', 'Телефон', '+7 (___) ___-__-__', 'tel', 24)}
              {field('email', 'Email', 'name@example.com', 'email', 120)}
            </div>
          </fieldset>
          <fieldset>
            <legend>{t('02 Доставка')}</legend>
            {[false, true].map((pick) => (
              <label className="choice" key={String(pick)}>
                <input
                  name="shipping"
                  type="radio"
                  checked={pick === form.pickup}
                  onChange={() => update('pickup', pick)}
                />
                {t(pick ? 'Самовывоз в Алматы' : 'Курьер по Казахстану')}
                <b>
                  {t(!pick && delivery(sum - discount, false) ? money(courierPrice) : 'Бесплатно')}
                </b>
              </label>
            ))}
            {form.pickup ? (
              <p className="hint">
                {t(pickupAddress)} {t('· На следующий день')}
              </p>
            ) : (
              field('address', 'Адрес доставки', 'Город, улица, дом, квартира', 'text', 200)
            )}
            {field(
              'comment',
              'Комментарий · необязательно',
              'Например, позвонить за час до доставки',
              'text',
              400,
            )}
          </fieldset>
          <fieldset>
            <legend>{t('03 Способ оплаты')}</legend>
            {pay.map((method) => (
              <label className="choice" key={method}>
                <input
                  type="radio"
                  name="payment"
                  checked={form.method === method}
                  onChange={() => update('method', method)}
                />
                {t(method)}
              </label>
            ))}
            <p className="hint">
              {t(
                form.method === pay[1]
                  ? 'Имитируем успешную оплату без ввода данных карты.'
                  : 'Сформируем учебный счёт. Переводить деньги не нужно.',
              )}
            </p>
          </fieldset>
        </div>
        <aside className="bill">
          <h2>{t('Ваш заказ')}</h2>
          {rows.map((r) => (
            <div className="result" key={r.id}>
              <img src={productPhoto(r.p)} alt="" width="64" />
              <div>
                {t(r.p.name)}
                <p className="sub">
                  {t(r.p.color)} · {t(sizeText(r.size))} · {r.qty} {t('шт.')}
                </p>
              </div>
              <b>{money(r.qty * r.p.price)}</b>
            </div>
          ))}
          <Summary sum={sum} discount={discount} promo={promo} shipping={shipping} />
          <button className="btn wide" type="submit">
            {t('Подтвердить заказ')}
            <ArrowRight size={18} />
          </button>
        </aside>
      </form>
    </main>
  )
}
