import { usePreferences } from '../context/Preferences.jsx'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { campaign } from '../lib/media.js'
import { isShoe } from '../lib/footwear.js'
import { categoryPath } from '../lib/catalog.js'
import { Hero } from '../components/Hero.jsx'
import { Grid } from '../components/Grid.jsx'
import { useShop } from '../context/ShopContext.jsx'

export function Home() {
  const { t } = usePreferences()

  const { products, recent, clearRecent } = useShop()
  const shoes = products.filter(isShoe)
  return (
    <>
      <Hero />
      {shoes.length > 0 && (
        <section className="wrap section new footwear">
          <div className="between sectionHead">
            <h2>{t('Обувь')}</h2>
            <Link className="more" to={categoryPath('Обувь')}>
              {t('Вся обувь')} <ArrowUpRight size={19} />
            </Link>
          </div>
          <Grid items={shoes.slice(0, 4)} />
        </section>
      )}
      <section className="wrap section new">
        <div className="between sectionHead">
          <h2>{t('Новинки')}</h2>
          <Link className="more" to="/catalog">
            {t('Весь каталог')} <ArrowUpRight size={19} />
          </Link>
        </div>
        <Grid items={products.filter((p) => p.fresh && !isShoe(p)).slice(0, 4)} />
      </section>
      {recent.length > 0 && (
        <section className="wrap section new recent">
          <div className="between sectionHead">
            <h2>{t('Недавно смотрели')}</h2>
            <button
              className="under"
              onClick={clearRecent}
              aria-label={t('Очистить историю просмотров')}
            >
              {t('Очистить')}
            </button>
          </div>
          <Grid items={recent} />
        </section>
      )}
      <section className="wrap features">
        {[
          [1, 'Лукбук', '/lookbook'],
          [2, 'О бренде', '/about'],
        ].map(([i, label, to]) => (
          <Link key={to} to={to}>
            <img src={campaign[i]} loading="lazy" alt="" />
            <h2>
              {t(label)}
              <ArrowUpRight />
            </h2>
          </Link>
        ))}
      </section>
    </>
  )
}
