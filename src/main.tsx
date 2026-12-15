import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { preparePath } from './routes'
// Self-hosted fonts (Latin only), served with the site instead of from Google.
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './index.css'

// JS is running, so reveal/introduction start states may apply. Without JS (or if this
// never runs) all content stays visible. Elements are always revealed within 2.5s.
document.documentElement.classList.add('reveal-ready')

// Missing or blocked images fall back to their pale frame instead of showing broken-image text.
document.addEventListener('error', (e) => {
  const t = e.target as HTMLElement
  if (t instanceof HTMLImageElement) t.classList.add('img-failed')
}, true)

// Load the current page's code before the first render, so a pre-rendered page is
// replaced by the live one without a loading flash.
preparePath(window.location.pathname).finally(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
