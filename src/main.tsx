import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/source-sans-3/index.css'
import '@fontsource-variable/source-serif-4/index.css'
import './app/global.css'
import App from './app/App'

import { initialize, dashboard, retry } from './storage/client'
import { register } from './app/catalog'
const root = createRoot(document.getElementById('root')!)
async function start() {
  root.render(<p className="wrap">Yuklanmoqda…</p>)
  try {
    await initialize()
    register(dashboard.catalog)
    window.addEventListener('online', retry)
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  } catch {
    root.render(
      <main className="wrap">
        <h1>Darslar yuklanmadi</h1>
        <p>Server bilan aloqa o‘rnatilmadi.</p>
        <button className="primary" onClick={() => location.reload()}>
          Qayta urinish
        </button>
      </main>,
    )
  }
}
void start()
