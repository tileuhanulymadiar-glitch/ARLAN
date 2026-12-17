import { usePreferences } from '../context/Preferences.jsx'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Dialog({ kind, title, close, children }) {
  const { t } = usePreferences()

  const ref = useRef()
  useEffect(() => {
    const el = ref.current,
      prev = document.body.style.overflow
    el.showModal()
    document.body.style.overflow = 'hidden'
    el.querySelector('input')?.focus()
    return () => {
      el.close()
      document.body.style.overflow = prev
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={kind}
      aria-label={t(title)}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialogBody">
        <button className="close icon" onClick={close} aria-label={t('Закрыть')}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
