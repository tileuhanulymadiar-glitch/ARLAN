import { usePreferences } from '../context/Preferences.jsx'
import { colorNames } from '../lib/colors.js'
import { Swatch } from '../components/Colors.jsx'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Search, X, SlidersHorizontal, ArrowDownUp } from 'lucide-react'
import {
  hasOption,
  unique,
  filterProducts,
  groupLabels,
  sizes,
  priceLimit,
} from '../lib/catalog.js'
import { Grid } from '../components/Grid.jsx'
import { Empty } from '../components/Empty.jsx'
import { sizeText, money } from '../lib/pricing.js'
import { useShop } from '../context/ShopContext.jsx'

export function Catalog({ fresh = false }) {
  const { t, lang } = usePreferences()

  const [params, set] = useSearchParams(),
    { products } = useShop()
  const [shown, open] = useState(false)
  const q = params.get('q') || '',
    sort = params.get('sort') || ''
  const pool = fresh ? products.filter((p) => p.fresh) : products
  const filters = Object.keys(groupLabels)
  const limit = priceLimit(params)
  const categories = params.getAll('category')
  const categoryPool = pool.filter((p) => !categories.length || categories.includes(p.category))
  const categoryTitle =
    categories.length === 1 && pool.some((p) => p.category === categories[0])
      ? categories[0]
      : 'Каталог'
  const title = fresh ? 'Новинки' : categoryTitle
  const options = (k) =>
    k === 'color'
      ? unique([
          ...categoryPool.flatMap(colorNames),
          ...params.getAll(k).filter((c) => pool.some((p) => hasOption(p, k, c))),
        ]).sort((a, b) => t(a).localeCompare(t(b), lang))
      : k === 'size'
        ? sizes.filter(
            (s) =>
              categoryPool.some((p) => p.sizes.includes(s)) || params.getAll('size').includes(s),
          )
        : unique([
            ...(k === 'category' ? pool : categoryPool).map((p) => p[k]),
            ...params.getAll(k).filter((v) => pool.some((p) => p[k] === v)),
          ])
  const selected = filters.flatMap((k) => params.getAll(k).map((v) => ({ k, v })))
  const filterCount = selected.length + Number(limit !== null)
  function update(k, v, toggle = false) {
    const next = new URLSearchParams(params)
    if (toggle) {
      if (next.getAll(k).includes(v)) next.delete(k, v)
      else next.append(k, v)
    } else if (v) next.set(k, v)
    else next.delete(k)
    if (k === 'category') {
      const chosen = next.getAll('category')
      const applicable = pool.filter((p) => !chosen.length || chosen.includes(p.category))
      for (const key of ['size', 'color', 'finish']) {
        const values = next.getAll(key)
        for (const item of values) {
          if (!applicable.some((p) => hasOption(p, key, item))) next.delete(key, item)
        }
      }
    }
    set(next, { replace: true, preventScrollReset: true })
  }
  const rows = filterProducts(pool, params, lang)
  const reset = () => set({}, { replace: true })
  return (
    <main className="wrap page">
      <div className="between catalogHead">
        <h1>
          {t(title)} <sup>{rows.length}</sup>
        </h1>
        {fresh && (
          <Link to="/catalog" className="more">
            {t('Весь каталог')} <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
      <div className="tools">
        <button
          className={'filterButton ' + (shown ? 'on' : '')}
          onClick={() => open(!shown)}
          aria-expanded={shown}
        >
          <SlidersHorizontal size={17} />
          {t('Фильтры')} {filterCount || ''}
        </button>
        <label className="searchBox">
          <Search size={19} />
          <input
            placeholder={t('Поиск по каталогу')}
            aria-label={t('Поиск по каталогу')}
            maxLength={80}
            value={q}
            onChange={(e) => update('q', e.target.value)}
          />
          {q && (
            <button onClick={() => update('q', '')} aria-label={t('Очистить поиск')}>
              <X size={18} />
            </button>
          )}
        </label>
        <label className="sort">
          <ArrowDownUp size={16} />
          <select
            aria-label={t('Сортировка')}
            value={sort}
            onChange={(e) => update('sort', e.target.value)}
          >
            <option value="">{t('По умолчанию')}</option>
            <option value="low">{t('Сначала дешевле')}</option>
            <option value="high">{t('Сначала дороже')}</option>
            <option value="name">{t('По названию')}</option>
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      {shown && (
        <div className="filterSet">
          {filters.map((k) => (
            <fieldset key={k} className={k + 'Filter'}>
              <legend>{t(groupLabels[k])}</legend>
              <div>
                {options(k).map((v) => (
                  <label key={v}>
                    <input
                      type="checkbox"
                      value={v}
                      checked={params.getAll(k).includes(v)}
                      onChange={() => update(k, v, true)}
                    />
                    {k === 'color' && <Swatch color={v} />}
                    <span>{t(k === 'size' && v !== 'OS' ? v : sizeText(v))}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <fieldset className="limitFilter">
            <legend>{t('Цена до, ₸')}</legend>
            <input
              type="text"
              inputMode="numeric"
              aria-label={t('Цена до, тенге')}
              placeholder={t('Без лимита')}
              maxLength={8}
              value={limit ?? ''}
              onChange={(e) => update('max', e.target.value.replace(/[^0-9]/g, ''))}
            />
          </fieldset>
          <div>
            <button className="btn" onClick={() => open(false)}>
              {t('Показать (')}
              {rows.length})
            </button>
            <button className="under" onClick={reset}>
              {t('Сбросить всё')}
            </button>
          </div>
        </div>
      )}
      {filterCount > 0 && (
        <div className="chips">
          {selected.map(({ k, v }) => (
            <button key={k + v} onClick={() => update(k, v, true)}>
              {t(sizeText(v))}
              <X size={14} />
            </button>
          ))}
          {limit !== null && (
            <button onClick={() => update('max', '')}>
              {t('До')} {money(limit)} <X size={14} />
            </button>
          )}
          <button onClick={reset}>{t('Сбросить всё')}</button>
        </div>
      )}
      {rows.length ? (
        <Grid items={rows} />
      ) : (
        <Empty
          title={t('Ничего не найдено')}
          copy={t('Попробуйте другой запрос или снимите часть фильтров.')}
        >
          <button className="btn" onClick={reset}>
            {t('Сбросить всё')}
          </button>
        </Empty>
      )}
    </main>
  )
}
