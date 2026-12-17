import { usePreferences } from '../context/Preferences.jsx'
import { Grid } from '../components/Grid.jsx'
import { Empty } from '../components/Empty.jsx'
import { useShop } from '../context/ShopContext.jsx'

export function Favorites() {
  const { t } = usePreferences()

  const { byKey, favorites } = useShop()
  return (
    <main className="wrap page">
      <h1>
        {t('Избранное')} <sup>{favorites.length}</sup>
      </h1>
      {favorites.length ? (
        <Grid items={favorites.map((id) => byKey.get(id))} />
      ) : (
        <Empty
          title={t('Здесь пока пусто')}
          copy={t('Отметьте товар сердцем, чтобы вернуться к нему позже.')}
        />
      )}
    </main>
  )
}
