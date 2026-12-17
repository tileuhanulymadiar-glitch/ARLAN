import { usePreferences } from './context/Preferences.jsx'
import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Panels } from './context/Panels.js'
import { Header, Footer } from './components/Layout.jsx'
import { Empty } from './components/Empty.jsx'
import { Overlay } from './components/Overlay.jsx'
import { Home } from './pages/Home.jsx'
import { Catalog } from './pages/Catalog.jsx'
import { Favorites } from './pages/Favorites.jsx'
import { Product } from './pages/Product.jsx'
import { Lookbook } from './pages/Lookbook.jsx'
import { About } from './pages/About.jsx'
import { Delivery } from './pages/Delivery.jsx'
import { Cart } from './pages/Cart.jsx'
import { Checkout } from './pages/Checkout.jsx'
import { Orders } from './pages/Orders.jsx'
import { Invoice } from './pages/Invoice.jsx'

export function App() {
  const { t } = usePreferences()

  const [panel, show] = useState(null),
    loc = useLocation()
  useEffect(() => {
    show(null)
    window.scrollTo(0, 0)
  }, [loc.pathname])
  useEffect(() => {
    show(null)
  }, [loc.key])
  return (
    <Panels.Provider value={show}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/new" element={<Catalog fresh />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/invoice/:number" element={<Invoice />} />
        <Route path="/about" element={<About />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="*" element={<Empty title={t('Страница не найдена')} />} />
      </Routes>
      <Footer />
      <Overlay state={panel} close={() => show(null)} />
    </Panels.Provider>
  )
}
