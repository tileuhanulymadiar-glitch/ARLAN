import { usePreferences } from '../context/Preferences.jsx'
import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import { productPhoto } from '../lib/media.js'
import { Panels } from '../context/Panels.js'
import { productPath } from '../lib/catalog.js'
import { itemKey } from '../lib/colors.js'
import { Like } from './Like.jsx'
import { Colors } from './Colors.jsx'
import { money } from '../lib/pricing.js'

function Card({ item }) {
  const { t } = usePreferences()

  const show = useContext(Panels)
  const [p, select] = useState(item)
  return (
    <article className="card">
      <div className={'photo art-' + p.id}>
        <Link className="cardImage" aria-label={t(p.name)} to={productPath(p)}>
          <img
            className="flat"
            src={productPhoto(p)}
            alt={t(p.name) + ' · ' + t(p.color)}
            loading="lazy"
          />
          <img className="worn" src={productPhoto(p, 'model')} alt="" loading="lazy" />
        </Link>
        {p.fresh && <span className="badge">{t('Новинка')}</span>}
        <Like p={p} />
        <button
          className="quick"
          aria-label={t('Быстрый просмотр · ') + t(p.name)}
          onClick={() => show({ id: 'quick', p, select })}
        >
          <Eye size={18} />
          <span>{t('Быстрый просмотр')}</span>
        </button>
      </div>
      <Link className="caption" to={productPath(p)}>
        <span>{t(p.name)}</span>
        <strong>{money(p.price)}</strong>
      </Link>
      <Colors p={p} compact onChange={select} />
    </article>
  )
}
export function Grid({ items }) {
  return (
    <div className="products">
      {items.map((p) => (
        <Card item={p} key={itemKey(p)} />
      ))}
    </div>
  )
}
