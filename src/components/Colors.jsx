import { usePreferences } from '../context/Preferences.jsx'
import { colorNames, palette, withColor } from '../lib/colors.js'

export function Swatch({ color }) {
  return (
    <svg className="paint" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="11"
        fill={palette[color][1]}
        stroke="#102234"
        strokeOpacity=".16"
        strokeWidth="1"
      />
    </svg>
  )
}

export function Colors({ p, onChange, compact = false }) {
  const { t } = usePreferences()

  return (
    <div
      className={'colorOptions' + (compact ? ' compact' : '')}
      role="group"
      aria-label={t('Цвет · ') + t(p.name)}
    >
      {colorNames(p).map((color) => (
        <button
          type="button"
          key={color}
          title={t(color)}
          aria-label={t(color)}
          aria-pressed={p.color === color}
          onClick={() => onChange(withColor(p, color))}
        >
          <Swatch color={color} />
        </button>
      ))}
      {compact && (
        <span>
          {t(p.color)} · {t(p.finish)}
        </span>
      )}
    </div>
  )
}
