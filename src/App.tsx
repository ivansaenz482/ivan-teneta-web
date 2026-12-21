import { useEffect, useState, lazy, Suspense } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Plans from './components/Plans'
import Process from './components/Process'
import TechStack from './components/TechStack'
import Gallery from './components/Gallery'
import About from './components/About'
import Mission from './components/Mission'
import Store from './components/Store'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import QRCode from './components/QRCode'
import Footer from './components/Footer'
import MobileCta from './components/MobileCta'
import LegalPage from './components/LegalPage'
import BlobCursor from './components/reactbits/BlobCursor'
import SparksOverlay from './components/reactbits/SparksOverlay'
import { useConfig } from './lib/config'

const Admin = lazy(() => import('./components/Admin'))

function MainSite() {
  const { config, waLink, recordWhatsappClick } = useConfig()

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const id = window.setTimeout(refresh, 600)
    return () => {
      window.removeEventListener('load', refresh)
      window.clearTimeout(id)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <BlobCursor />
      <SparksOverlay />
      <main>
        <Hero />
        <Services />
        <Plans />
        <Process />
        <TechStack />
        <Gallery />
        <About />
        <Mission />
        <Store />
        <FAQ />
        <Contact />
        <QRCode />
      </main>
      <Footer />
      <MobileCta />

      <motion.a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={recordWhatsappClick}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 22 }}
        aria-label={`WhatsApp de ${config.brandName}`}
        className="pressable fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] md:flex"
      >
        <MessageCircle size={26} strokeWidth={2.2} />
      </motion.a>
    </div>
  )
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const isAdmin = hash === '#admin'
  const legal = hash === '#privacidad' ? 'privacidad' : hash === '#terminos' ? 'terminos' : null

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (isAdmin || legal) window.scrollTo(0, 0)
  }, [isAdmin, legal])

  // Enlaces directos del tipo https://web.novasystec.pro/#planes o #faq
  useEffect(() => {
    const raw = window.location.hash
    if (!raw || raw === '#admin' || raw === '#privacidad' || raw === '#terminos') return
    const id = decodeURIComponent(raw.slice(1))
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 200)
    return () => window.clearTimeout(timer)
  }, [])

  if (isAdmin)
    return (
      <Suspense
        fallback={
          <div className="grid min-h-screen place-items-center bg-ink-950 text-sm text-zinc-400">
            Cargando panel…
          </div>
        }
      >
        <Admin />
      </Suspense>
    )

  if (legal) return <LegalPage kind={legal} />

  return (
    <MotionConfig reducedMotion="user">
      <MainSite />
    </MotionConfig>
  )
}