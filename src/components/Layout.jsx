import { languages, usePreferences } from '../context/Preferences.jsx'
import { Sun, Moon } from 'lucide-react'
import { useState, useEffect, useRef, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
} from 'lucide-react'
import { logo } from '../lib/media.js'
import { Panels } from '../context/Panels.js'
import { nav, info } from '../config/content.js'
import { unique, categoryPath } from '../lib/catalog.js'
import { useShop } from '../context/ShopContext.jsx'

export function Brand() {
  const { t } = usePreferences()

  return (
    <Link to="/" aria-label={t('ARLAN — главная')}>
      <img className="logo" src={logo} alt="ARLAN" />
    </Link>
  )
}
export function Settings() {
  const { lang, setLang, dark, setDark, t } = usePreferences()
  const label = t(dark ? 'Светлая тема' : 'Тёмная тема')
  return (
    <div className="settings">
      <label className="language">
        {lang === 'kk' ? 'KZ' : lang.toUpperCase()}
        <ChevronDown size={13} />
        <select aria-label={t('Язык')} value={lang} onChange={(e) => setLang(e.target.value)}>
          {Object.entries(languages).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <button
        className="icon theme"
        title={label}
        aria-label={label}
        onClick={() => setDark(!dark)}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
    </div>
  )
}
export function Header() {
  const { t } = usePreferences()
  const { count, favorites, products } = useShop(),
    show = useContext(Panels)
  const [menu, open] = useState(false)
  const root = useRef()
  const location = useLocation()
  useEffect(() => open(false), [location])
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape' || !root.current?.contains(e.target)) open(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])
  return (
    <header>
      <div className="top wrap">
        <button className="icon mobile" aria-label={t('Меню')} onClick={() => show({ id: 'menu' })}>
          <Menu />
        </button>
        <Brand />
        <nav>
          <div className="dropWrap" ref={root}>
            <button aria-expanded={menu} onClick={() => open(!menu)}>
              {t('Каталог')}
              <ChevronDown size={15} />
            </button>
            {menu && (
              <div className="dropdown">
                <Link to="/catalog">
                  {t('Все товары')} <ArrowUpRight size={16} />
                </Link>
                {unique(products.map((p) => p.category)).map((c) => (
                  <Link key={c} to={categoryPath(c)}>
                    {t(c)}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {nav.map(([n, path]) => (
            <Link key={path} to={path}>
              {t(n)}
            </Link>
          ))}
        </nav>
        <div className="icons">
          <Settings />
          <button className="icon" aria-label={t('Поиск')} onClick={() => show({ id: 'search' })}>
            <Search />
          </button>
          <Link className="icon account" to="/orders" aria-label={t('Мои заказы')}>
            <UserRound />
          </Link>
          <Link className="icon" to="/favorites" aria-label={t('Избранное')}>
            <Heart />
            {favorites.length > 0 && <i />}
          </Link>
          <Link className="icon bag" to="/cart" aria-label={t('Корзина, товаров ') + count}>
            <ShoppingBag />
            <b>{count}</b>
          </Link>
        </div>
      </div>
    </header>
  )
}
export function Footer() {
  const { t } = usePreferences()

  return (
    <footer>
      <div className="wrap foot">
        <div>
          <Brand />
          <p>
            {t('Алматы, Казахстан')}
            <br />© ARLAN 2026
          </p>
        </div>
        <div>
          <strong>{t('Магазин')}</strong>
          <Link to="/catalog">{t('Каталог')}</Link>
          {nav.map(([n, path]) => (
            <Link key={n} to={path}>
              {t(n)}
            </Link>
          ))}
        </div>
        <div>
          <strong>{t('Покупателям')}</strong>
          {info.map(([n, path]) => (
            <Link key={n} to={path}>
              {t(n)}
            </Link>
          ))}
          <Link to="/favorites">{t('Избранное')}</Link>
        </div>
        <div>
          <strong>ARLAN Studio</strong>
          <span>hello@arlan.example</span>
          <small>
            {t('Демонстрационный магазин.')}
            <br />
            {t('Оплата и доставка имитируются.')}
          </small>
        </div>
      </div>
    </footer>
  )
}
