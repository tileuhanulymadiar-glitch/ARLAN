import { usePreferences } from '../context/Preferences.jsx'
import { Colors } from './Colors.jsx'
import { freeFrom, courierPrice } from '../config/shop.js'
import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ShoppingBag, Ruler, Plus } from 'lucide-react'
import { Panels } from '../context/Panels.js'
import { productPath } from '../lib/catalog.js'
import { Like } from './Like.jsx'
import { isShoe } from '../lib/footwear.js'
import { Guide } from './Guide.jsx'
import { money, sizeText } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

export function ProductInfo({ p, onColor, quick = false }) {
  const { t } = usePreferences()

  const { add } = useShop(),
    show = useContext(Panels)
  const [size, choose] = useState(p.sizes.length === 1 ? p.sizes[0] : ''),
    [guide, toggle] = useState(false),
    [error, warn] = useState(false)
  function selectSize(value) {
    choose(value)
    warn(false)
  }
  function buy() {
    if (!size) return warn(true)
    if (add(p, size) && quick) show(null)
  }
  return (
    <div className="productInfo">
      <div className="mini">ARLAN   /   {t(p.category)}</div>
      <h1>{t(p.name)}</h1>
      <strong className="price">{money(p.price)}</strong>
      <p className="toneLine">
        <b>{t('Цвет')}</b>{' '}
        <span>
          {t(p.color)} · {t(p.finish)} ARLAN
        </span>
      </p>
      <Colors p={p} onChange={onColor} />
      <div className="between">
        <b>{t(isShoe(p) ? 'Размер EU' : 'Размер')}</b>
        <button className="guideBtn" onClick={() => toggle(!guide)} aria-expanded={guide}>
          <Ruler size={17} />
          {t(isShoe(p) ? 'Подобрать размер' : 'Таблица размеров')}
        </button>
      </div>
      {guide && (
        <Guide
          p={p}
          selectSize={(s) => {
            selectSize(s)
            toggle(false)
          }}
        />
      )}
      <div className="sizes">
        {p.sizes.map((s) => (
          <button aria-pressed={s === size} key={s} onClick={() => selectSize(s)}>
            {t(isShoe(p) ? s : sizeText(s))}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="error">
          {t('Выберите размер')}
        </p>
      )}
      <div className="buy">
        <button className="btn" onClick={buy}>
          {t('Добавить в корзину')}
          <ShoppingBag size={19} />
        </button>
        <Like p={p} />
      </div>
      {quick ? (
        <Link className="more" to={productPath(p)}>
          {t('Подробнее о товаре')} <ArrowUpRight size={17} />
        </Link>
      ) : (
        <>
          <p className="description">{t(p.detail)}</p>
          <details>
            <summary>
              {t('Состав и уход')} <Plus />
            </summary>
            <p>
              {t(p.fabric)}. {t(p.care)}
            </p>
          </details>
          <details>
            <summary>
              {t('Доставка и оплата')} <Plus />
            </summary>
            <p>
              {t('Самовывоз в Алматы бесплатно. Курьер по Казахстану —')} {money(courierPrice)}
              {t(', от')} {money(freeFrom)} {t('бесплатно.')}{' '}
              <Link className="under" to="/delivery">
                {t('Условия')}
              </Link>
            </p>
          </details>
        </>
      )}
    </div>
  )
}
