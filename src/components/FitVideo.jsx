import { usePreferences } from '../context/Preferences.jsx'
import { useState, useRef } from 'react'
import { Play, Pause } from 'lucide-react'
import { fitVideo, productPhoto } from '../lib/media.js'

export function FitVideo({ p }) {
  const { t } = usePreferences()

  const video = useRef()
  const [playing, set] = useState(false),
    [error, failed] = useState(false)
  function toggle() {
    const v = video.current
    if (v.paused) v.play().catch(() => failed(true))
    else v.pause()
  }
  return (
    <div className="videoTile">
      <video
        autoPlay
        muted
        playsInline
        loop
        ref={video}
        onError={() => failed(true)}
        aria-label={t('Посадка в движении · ') + t(p.name)}
        poster={productPhoto({ id: p.id }, 'model')}
        src={fitVideo(p.id)}
        onPlay={() => set(true)}
        onPause={() => set(false)}
      />
      <div>
        <span>{t(error ? 'Видео недоступно' : 'В движении')}</span>
        {!error && (
          <button aria-label={t(playing ? 'Пауза' : 'Воспроизвести')} onClick={toggle}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
      </div>
    </div>
  )
}
