import { FIREBASE_CONFIG } from './firebaseConfig'
import { shouldTrackStats } from './cloud'

type GtagFn = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: GtagFn
  }
}

const envGaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
const GA_ID = envGaId !== undefined ? envGaId : FIREBASE_CONFIG.measurementId

let initialized = false

// Carga Google Analytics 4 solo en producción (nunca en localhost/desarrollo).
// Puedes cambiar el ID con la variable de entorno VITE_GA_MEASUREMENT_ID.
export function initAnalytics(): void {
  if (initialized || !shouldTrackStats()) return
  if (!GA_ID || !/^G-[A-Z0-9]+$/i.test(GA_ID)) return
  initialized = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: true })

  let lastPath = window.location.pathname + window.location.hash
  window.addEventListener('hashchange', () => {
    const path = window.location.pathname + window.location.hash
    if (path === lastPath) return
    lastPath = path
    window.gtag?.('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    })
  })
}
