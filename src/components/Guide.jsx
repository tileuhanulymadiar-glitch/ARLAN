import { usePreferences } from '../context/Preferences.jsx'
import { isShoe } from '../lib/footwear.js'
import { ShoeGuide } from './ShoeGuide.jsx'

export function Guide({ p, selectSize }) {
  const { t } = usePreferences()

  if (isShoe(p)) return <ShoeGuide p={p} selectSize={selectSize} />
  const cap = p.sizes.includes('OS')
  return (
    <div className="guide">
      {cap ? (
        <p>{t('Единый размер на обхват головы 54–60 см. Длину ремешка можно отрегулировать.')}</p>
      ) : (
        <>
          <p>
            {t(
              'Измерьте обхват груди по самой широкой части. Значения указаны в сантиметрах для тела. Свободный крой уже учтён.',
            )}
          </p>
          <table>
            <thead>
              <tr>
                <th>{t('Размер')}</th>
                <th>{t('Грудь')}</th>
                <th>{t('Талия')}</th>
              </tr>
            </thead>
            <tbody>
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(
                (s, i) =>
                  p.sizes.includes(s) && (
                    <tr key={s}>
                      <td>{s}</td>
                      <td>
                        {80 + i * 6}–{85 + i * 6}
                      </td>
                      <td>
                        {64 + i * 6}–{69 + i * 6}
                      </td>
                    </tr>
                  ),
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}
