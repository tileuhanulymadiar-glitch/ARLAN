import { usePreferences } from '../context/Preferences.jsx'
import { itemKey } from '../lib/colors.js'
import { Heart } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export function Like({ p }) {
  const { t } = usePreferences()

  const { favorites, favorite } = useShop(),
    on = favorites.includes(itemKey(p))
  return (
    <button
      className="icon like"
      onClick={() => favorite(itemKey(p))}
      aria-label={(on ? t('Убрать из избранного · ') : t('В избранное · ')) + t(p.name)}
      aria-pressed={on}
    >
      <Heart fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}
