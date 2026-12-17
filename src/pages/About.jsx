import { usePreferences } from '../context/Preferences.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { campaign } from '../lib/media.js'

export function About() {
  const { t } = usePreferences()

  return (
    <main className="wrap page look">
      <h1>{t('О бренде')}</h1>
      <img src={campaign[2]} alt={t('Предгорья Алатау')} />
      <div className="reading">
        <h2>{t('Алматы, Казахстан')}</h2>
        <p>
          {t(
            'Утром из окон Алматы можно увидеть снег на вершинах, а через час спуститься в жаркий город. Для таких перепадов мы собираем коллекции ARLAN слоями — от плотной футболки до лёгкой ветровки.',
          )}
        </p>
        <p>
          {t(
            'Снежный барс на наших вещах всегда в движении. На спине Irbis он вытянут в прыжке, на рукавах Shadow видны только следы когтей. Линию хребта на футболке Alatau можно узнать по дороге домой.',
          )}
        </p>
        <Link className="btn" to="/lookbook">
          {t('Перейти в лукбук')}
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  )
}
