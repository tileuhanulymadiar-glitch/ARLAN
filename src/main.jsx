import { PreferencesProvider } from './context/Preferences.jsx'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from './App.jsx'
import { CatalogLoader } from './context/CatalogLoader.jsx'

createRoot(document.getElementById('root')).render(
  <HashRouter useTransitions={false}>
    <PreferencesProvider>
      <CatalogLoader>
        <App />
      </CatalogLoader>
    </PreferencesProvider>
  </HashRouter>,
)
