import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const logRocketId = import.meta.env.VITE_LOGROCKET_APP_ID
if (logRocketId && typeof window !== 'undefined') {
  const injectLogRocket = () => {
    const script = document.createElement('script')
    script.src = 'https://cdn.logr-in.com/LogRocket.min.js'
    script.crossOrigin = 'anonymous'
    script.onload = () => {
      window.LogRocket?.init?.(logRocketId)
    }
    document.head.appendChild(script)
  }

  window.addEventListener(
    'load',
    () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(injectLogRocket, { timeout: 8000 })
      } else {
        window.setTimeout(injectLogRocket, 1)
      }
    },
    { once: true },
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
