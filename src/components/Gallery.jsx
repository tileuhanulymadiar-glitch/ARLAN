import { usePreferences } from '../context/Preferences.jsx'
import { listOptions } from '../lib/colors.js'
import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { productPhoto } from '../lib/media.js'
import { FitVideo } from './FitVideo.jsx'
import { Dialog } from './Dialog.jsx'

const views = {
  product: 'Вид целиком',
  model: 'На модели',
  detail: 'Детали',
  reverse: 'Другой ракурс',
  side: 'Дополнительное фото',
}
export function Gallery({ p, quick }) {
  const { t } = usePreferences()

  const [i, select] = useState(0),
    [zoom, expand] = useState(false),
    swipe = useRef()
  const keys = listOptions(p),
    pic = (k) => productPhoto(p, k)
  const go = (step) => select((x) => (x + step + keys.length) % keys.length)
  return (
    <div className="gallery">
      <div
        className="mainPhoto"
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - swipe.current
          if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1)
        }}
      >
        <button aria-label={t('Увеличить фото')} className="expand" onClick={() => expand(true)}>
          <img
            className={i === 0 ? 'flat' : ''}
            key={i}
            src={pic(keys[i])}
            alt={t(p.name) + ' · ' + t(p.color) + ' · ' + t(views[keys[i]])}
          />
          <Maximize2 size={18} />
        </button>
        <button className="prev" aria-label={t('Предыдущее фото')} onClick={() => go(-1)}>
          <ChevronLeft />
        </button>
        <button className="next" aria-label={t('Следующее фото')} onClick={() => go(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className={keys.length === 2 ? 'thumbs duo' : 'thumbs'}>
        {keys.map((k, n) => (
          <button key={k} aria-label={t(views[k])} aria-pressed={i === n} onClick={() => select(n)}>
            <img src={pic(k)} alt="" />
          </button>
        ))}
      </div>
      {zoom && (
        <Dialog kind="zoom" close={() => expand(false)} title={t(p.name)}>
          <img src={pic(keys[i])} alt={t(p.name)} />
        </Dialog>
      )}
      {!quick && (
        <div className={p.tone ? 'otherFit' : 'pair'}>
          {p.tone ? (
            <p>
              {t('Посадка в движении ·')} {t(p.baseColor)}
            </p>
          ) : (
            <img src={pic('detail')} alt={t('Декор · ') + t(p.finish)} />
          )}
          <FitVideo p={p} />
        </div>
      )}
    </div>
  )
}
