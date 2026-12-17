import { usePreferences } from '../context/Preferences.jsx'
import { useState, useEffect } from 'react'
import { logo } from '../lib/media.js'
import { validProducts } from '../lib/catalog.js'
import { Shop } from './ShopContext.jsx'

export function CatalogLoader({ children }) {
  const { t } = usePreferences()

  const [data, load] = useState(null)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const local = location.protocol === 'file:'
    const url = local
      ? URL.createObjectURL(
          new Blob([JSON.stringify(window.ARLAN_CATALOG)], { type: 'application/json' }),
        )
      : import.meta.env.BASE_URL + 'data/catalog.json'
    async function request() {
      try {
        const result = await fetch(url, {
          signal: controller.signal,
          mode: local ? 'cors' : 'same-origin',
          redirect: 'error',
        })
        if (!result.ok) throw Error()
        const items = await result.json()
        if (!validProducts(items)) throw Error()
        if (!controller.signal.aborted) load(items)
      } catch {
        if (!controller.signal.aborted) load(false)
      } finally {
        if (local) URL.revokeObjectURL(url)
      }
    }
    request()
    return () => controller.abort()
  }, [attempt])
  if (!data?.length)
    return (
      <main className="blank" role="status">
        <img width="168" src={logo} alt="ARLAN" />
        <p>
          {t(
            data === false
              ? 'Не удалось загрузить каталог. Проверьте файлы магазина.'
              : data
                ? 'Каталог пока пуст'
                : 'Загружаем коллекцию…',
          )}
        </p>
        {data !== null && (
          <button
            className="btn"
            onClick={() => {
              load(null)
              retry((x) => x + 1)
            }}
          >
            {t('Попробовать снова')}
          </button>
        )}
      </main>
    )
  return <Shop products={data}>{children}</Shop>
}
