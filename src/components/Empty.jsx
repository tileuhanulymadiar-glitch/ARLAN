import { usePreferences } from '../context/Preferences.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function Empty({ title, copy, children }) {
  const { t } = usePreferences()

  return (
    <div className="blank">
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
      {children || (
        <Link className="btn" to="/catalog">
          {t('В каталог')}
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  )
}
