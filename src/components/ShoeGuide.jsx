import { usePreferences } from '../context/Preferences.jsx'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categoryPath } from '../lib/catalog.js'
import { sizeFromLength, lengthText, shoeChart } from '../lib/footwear.js'

export function ShoeGuide({ p, selectSize }) {
  const { t } = usePreferences()

  const [length, setLength] = useState('')
  const result = sizeFromLength(length)
  const available = p.sizes.includes(result)
  const range = shoeChart.filter((row) => p.sizes.includes(row.size))
  return (
    <div className="guide shoeGuide">
      <p>
        {t(
          'Встаньте пяткой к стене и измерьте расстояние до самого длинного пальца. Для подбора используйте большую из двух стоп.',
        )}
      </p>
      <label>
        {t('Длина стопы, см')}
        <input
          type="text"
          inputMode="decimal"
          maxLength={5}
          value={length}
          placeholder={t('Например, 26,5')}
          onChange={(event) => setLength(event.target.value)}
        />
      </label>
      <div className="sizeResult" aria-live="polite">
        {result ? (
          available ? (
            <button type="button" className="btn wide" onClick={() => selectSize(result)}>
              {t('Выбрать EU')} {result} <ArrowRight size={17} />
            </button>
          ) : (
            <p>
              {t('Ваш ориентир — EU')} {result}
              {t('. У этой модели такого размера нет.')}{' '}
              <Link className="under" to={categoryPath('Обувь') + '&size=' + result}>
                {t('Показать другие пары EU')} {result}
              </Link>
            </p>
          )
        ) : (
          length.trim() && (
            <p>
              {t('Введите длину от')} {lengthText(shoeChart[0].min)} {t('до')}{' '}
              {lengthText(shoeChart.at(-1).max)} {t('см с точностью до 0,1 см.')}
            </p>
          )
        )}
      </div>
      <details>
        <summary>{t('Таблица размеров')}</summary>
        <table>
          <thead>
            <tr>
              <th>{t('Размер EU')}</th>
              <th>{t('Длина стопы, см')}</th>
            </tr>
          </thead>
          <tbody>
            {range.map(({ size, min, max }) => (
              <tr className={size === result ? 'recommended' : ''} key={size}>
                <td>{size}</td>
                <td>
                  {lengthText(min)}–{lengthText(max)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <small className="hint">
        {t('Размерная сетка примерная. Точную посадку лучше проверить при примерке.')}
      </small>
    </div>
  )
}
