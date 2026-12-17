import { usePreferences } from '../context/Preferences.jsx'
import { findPromotion } from '../lib/pricing.js'
import { useState } from 'react'
import { X, Check } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export function Promo() {
  const { t } = usePreferences()

  const { promo, setPromo } = useShop()
  const [value, edit] = useState(''),
    [error, warn] = useState(false)
  function submit(e) {
    e.preventDefault()
    const valid = findPromotion(value)
    setPromo(valid)
    warn(!valid)
  }
  return promo ? (
    <div className="applied">
      <Check size={17} />
      {promo.code} {t('· Скидка')} {promo.percent}%
      <button
        aria-label={t('Удалить промокод')}
        onClick={() => {
          setPromo(null)
          edit('')
        }}
      >
        <X size={18} />
      </button>
    </div>
  ) : (
    <form onSubmit={submit}>
      <div className="promo">
        <input
          aria-label={t('Промокод')}
          maxLength={28}
          value={value}
          onChange={(e) => {
            edit(e.target.value)
            warn(false)
          }}
          placeholder={t('Промокод')}
        />
        <button>{t('Применить')}</button>
      </div>
      {error && (
        <small className="error" role="alert">
          {t('Промокод не найден')}
        </small>
      )}
    </form>
  )
}
