import { usePreferences } from '../context/Preferences.jsx'
import { useState } from 'react'
import { itemKey } from '../lib/colors.js'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { nav, info } from '../config/content.js'
import { unique, categoryPath } from '../lib/catalog.js'
import { SearchPanel } from './SearchPanel.jsx'
import { Gallery } from './Gallery.jsx'
import { ProductInfo } from './ProductInfo.jsx'
import { Brand } from './Layout.jsx'
import { Dialog } from './Dialog.jsx'
import { useShop } from '../context/ShopContext.jsx'

function Quick({ state }) {
  const [p, set] = useState(state.p)
  return (
    <>
      <Gallery key={itemKey(p)} quick p={p} />
      <ProductInfo
        p={p}
        quick
        onColor={(next) => {
          set(next)
          state.select(next)
        }}
      />
    </>
  )
}
export function Overlay({ state, close }) {
  const { products } = useShop()
  const { t } = usePreferences()
  if (!state) return null
  const { id, p } = state
  return (
    <Dialog kind={id} title={p?.name || (id === 'menu' ? 'Меню' : 'Поиск')} close={close}>
      {id === 'quick' ? (
        <Quick state={state} />
      ) : id === 'search' ? (
        <SearchPanel />
      ) : (
        <div className="links">
          <Brand />
          <Link to="/catalog">
            {t('Каталог')} <ArrowUpRight />
          </Link>
          {unique(products.map((x) => x.category))
            .filter((c) => !nav.some(([, path]) => path === categoryPath(c)))
            .map((c) => (
              <Link className="sublink" key={c} to={categoryPath(c)}>
                {t(c)}
              </Link>
            ))}
          {[...nav, ...info].map(([n, path]) => (
            <Link key={path} to={path}>
              {t(n)}
            </Link>
          ))}
        </div>
      )}
    </Dialog>
  )
}
