import { usePreferences } from '../context/Preferences.jsx'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { campaign } from '../lib/media.js'
import { slides } from '../config/content.js'
import { productPath } from '../lib/catalog.js'
import { useShop } from '../context/ShopContext.jsx'

export function Lookbook() {
  const { t } = usePreferences()

  const { products } = useShop()
  return (
    <main className="wrap page look">
      <h1>{t('Лукбук')}</h1>
      {slides.map((slide, i) => {
        const p = products.find((x) => x.id === slide.item)
        return (
          p && (
            <article key={slide.top}>
              <Link to={productPath(p)}>
                <img src={campaign[i]} alt={t(p.name)} />
              </Link>
              <div className="between">
                <h2>{slide.lines.map(t).join(' ')}</h2>
                <Link className="more" to={productPath(p)}>
                  {t(p.name)} <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          )
        )
      })}
    </main>
  )
}
