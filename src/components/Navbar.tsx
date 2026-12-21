import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, MessageCircle, ShoppingCart } from 'lucide-react'
import { useConfig } from '../lib/config'
import { PROFILE } from '../data'
import ResolvedImage from './ResolvedImage'
import BrandWordmark from './BrandWordmark'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#planes', label: 'Planes' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#portafolio', label: 'Portafolio' },
  { href: '#acerca', label: 'Nosotros' },
  { href: '#tienda', label: 'Tienda' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const { config, waLink, recordWhatsappClick } = useConfig()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const whatsappLink = waLink()

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-b border-aqua-500/20 bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <a href="#inicio" className="flex shrink-0 items-center gap-3">
          <ResolvedImage
            src={config.logoImage || PROFILE.logo}
            alt={`Logo de ${config.brandName}`}
            className="h-11 w-11 rounded-2xl object-cover ring-1 ring-aqua-400/25"
          />
          <BrandWordmark
            name={config.brandName}
            className="font-display text-lg font-bold tracking-tight sm:text-xl"
          />
        </a>

        <div className="hidden items-center gap-5 xl:flex">
          {links.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left bg-aqua-400 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
                />
              </a>
            )
          })}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={recordWhatsappClick}
            className="pressable neon-border inline-flex items-center gap-2 rounded-xl bg-aqua-500/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-aqua-500/15"
          >
            <MessageCircle size={16} className="text-aqua-400" />
            Contactar
          </a>
        </div>

        <div className="hidden items-center gap-2 lg:flex xl:hidden">
          <a
            href="#tienda"
            className="pressable inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-4 py-2.5 text-sm font-semibold text-ink-950"
          >
            <ShoppingCart size={15} />
            Tienda
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={recordWhatsappClick}
            aria-label="Contactar por WhatsApp"
            className="pressable neon-border inline-flex items-center gap-2 rounded-xl bg-aqua-500/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-aqua-500/15"
          >
            <MessageCircle size={16} className="text-aqua-400" />
          </a>
        </div>

        <button
          type="button"
          className="pressable rounded-xl border border-white/15 p-2.5 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-aqua-400 via-aqua-300 to-flame-400"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99, transition: { duration: 0.16 } }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="border-t border-white/10 bg-ink-950/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setOpen(false)
                  recordWhatsappClick()
                }}
                className="pressable mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-3.5 font-semibold text-ink-950"
              >
                <MessageCircle size={18} />
                Cotizar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
