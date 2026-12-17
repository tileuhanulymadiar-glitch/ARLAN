import { usePreferences } from '../context/Preferences.jsx'
import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { campaign } from '../lib/media.js'
import { slides } from '../config/content.js'

export function Hero() {
  const { t } = usePreferences()

  const [current, select] = useState(0),
    s = slides[current]
  const start = useRef(null)
  const go = (n) => select((current + n + slides.length) % slides.length)
  return (
    <section
      className="hero"
      aria-label={t('Коллекции')}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current
        if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1)
      }}
    >
      <picture key={current}>
        {current === 0 && <source media="(max-width:700px)" srcSet={campaign[3]} />}
        <img
          className={'scene campaign' + current}
          src={campaign[current]}
          alt={t(
            [
              'Ветровка с барсом на фоне Тянь-Шаня',
              'Худи Campus в горах',
              'Футболка Alatau на закате',
            ][current],
          )}
        />
      </picture>
      <div className="heroInside wrap">
        <div className="heroText" key={s.top} aria-live="polite">
          <div className="kicker">
            {t(s.top)}
            <span>/</span>
            {s.drop}
          </div>
          <h1>
            {t(s.lines[0])}
            <br />
            {t(s.lines[1])}
          </h1>
          <Link className="btn white" to={s.path}>
            {t(s.action)}
            <ArrowUpRight size={21} />
          </Link>
        </div>
        <div className="pager">
          <div className="track">
            <b>0{current + 1}</b>
            <div>
              {slides.map((slide, i) => (
                <button
                  key={slide.top}
                  aria-label={t('Слайд ') + (i + 1)}
                  aria-current={current === i}
                  onClick={() => select(i)}
                />
              ))}
            </div>
            <span>03</span>
          </div>
          <div className="arrows">
            <button aria-label={t('Предыдущий слайд')} onClick={() => go(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label={t('Следующий слайд')} onClick={() => go(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
