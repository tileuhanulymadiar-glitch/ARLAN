import { usePreferences } from '../context/Preferences.jsx'
import { useEffect } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { categoryPath, productPath } from '../lib/catalog.js'
import { itemKey } from '../lib/colors.js'
import { Grid } from '../components/Grid.jsx'
import { Empty } from '../components/Empty.jsx'
import { Gallery } from '../components/Gallery.jsx'
import { ProductInfo } from '../components/ProductInfo.jsx'
import { useShop } from '../context/ShopContext.jsx'

export function Product() {
  const { t } = usePreferences()

  const { id } = useParams()
  const [params] = useSearchParams()
  const go = useNavigate()
  const { products, byKey, remember } = useShop()
  const p = byKey.get(id + '~' + params.get('color')) || byKey.get(id)
  useEffect(() => {
    if (p) remember(itemKey(p))
  }, [p, remember])
  if (!p) return <Empty title={t('Товар не найден')} />
  function changeColor(next) {
    go(productPath(next), { replace: true, preventScrollReset: true })
  }
  const suggested = products.filter((x) => x.id !== p.id)
  const score = (x) => Number(x.category === p.category)
  return (
    <main className="wrap product" key={p.id}>
      <div className="crumb">
        <Link to="/catalog">{t('Каталог')}</Link> /{' '}
        <Link to={categoryPath(p.category)}>{t(p.category)}</Link> / {t(p.name)}
      </div>
      <div className="detailGrid">
        <Gallery key={itemKey(p)} p={p} />
        <ProductInfo p={p} onColor={changeColor} />
      </div>
      <section className="section">
        <h2>{t('Вам может понравиться')}</h2>
        <Grid items={suggested.sort((a, b) => score(b) - score(a)).slice(0, 4)} />
      </section>
    </main>
  )
}
