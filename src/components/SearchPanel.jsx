import { usePreferences } from '../context/Preferences.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Search } from 'lucide-react'
import { productPhoto } from '../lib/media.js'
import { filterProducts, productPath } from '../lib/catalog.js'
import { money } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

export function SearchPanel() {
  const { t } = usePreferences()

  const [q, set] = useState(''),
    { products } = useShop()
  const filtered = filterProducts(products, new URLSearchParams({ q })),
    go = useNavigate()
  return (
    <>
      <h2>{t('Поиск')}</h2>
      <form
        className="searchBox"
        onSubmit={(e) => {
          e.preventDefault()
          go('/catalog?q=' + encodeURIComponent(q.trim()))
        }}
      >
        <Search />
        <input
          autoFocus
          value={q}
          maxLength={80}
          aria-label={t('Найти товар')}
          placeholder={t('Товар, цвет или бренд')}
          onChange={(e) => set(e.target.value)}
        />
        <button aria-label={t('Искать')}>
          <ArrowRight />
        </button>
      </form>
      <p className="sub">
        {q ? t('Найдено товаров — ') + filtered.length : t('Новинки коллекции')}
      </p>
      {(q ? filtered : products.filter((x) => x.fresh).slice(0, 6)).map((p) => (
        <Link className="result" key={p.id} to={productPath(p)}>
          <img width="72" src={productPhoto(p)} alt="" />
          <div>
            {t(p.name)}
            <p className="sub">
              {t(p.color)} · {money(p.price)}
            </p>
          </div>
          <ChevronRight size={18} />
        </Link>
      ))}
      {filtered.length > 0 ? (
        <Link className="btn wide" to={'/catalog?q=' + encodeURIComponent(q.trim())}>
          {t('Все результаты')}
          <ArrowRight size={18} />
        </Link>
      ) : (
        <p>{t('Попробуйте другой запрос или проверьте написание.')}</p>
      )}
    </>
  )
}
