import { useEffect, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, FolderOpen, ArrowUpRight, Layers } from 'lucide-react'
import { PROJECTS } from '../data'
import { useConfig } from '../lib/config'
import { ParallaxImage } from './Parallax'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

export default function Gallery() {
  const { waLink, recordWhatsappClick } = useConfig()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = (dir: number) => {
    setDirection(dir)
    setIndex((i) => (i + dir + PROJECTS.length) % PROJECTS.length)
  }

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % PROJECTS.length)
    }, 6500)
    return () => window.clearInterval(id)
  }, [paused])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const project = PROJECTS[index]

  return (
    <section id="portafolio" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Portafolio"
            icon={FolderOpen}
            title={
              <>
                Ejemplos de <span className="text-aqua-gradient">soluciones</span>
              </>
            }
            description="Estos son ejemplos de los sistemas y sitios que desarrollamos. Muy pronto publicaremos casos reales con resultados de clientes."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Portafolio de proyectos"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-ink-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua-400"
        >
          <div className="relative h-[420px] sm:h-[520px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={project.id}
                custom={direction}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.45, ease }, scale: { duration: 7, ease: 'linear' } }}
                className="absolute inset-0"
              >
                <ParallaxImage
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full"
                  speed={0.8}
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/45 to-transparent" />

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Proyecto anterior"
              className="pressable absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-ink-950/60 text-white backdrop-blur hover:border-aqua-400/60 hover:text-aqua-400"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Proyecto siguiente"
              className="pressable absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-ink-950/60 text-white backdrop-blur hover:border-aqua-400/60 hover:text-aqua-400"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-11" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-aqua-400/30 bg-ink-950/75 px-3.5 py-1.5 text-xs font-semibold text-aqua-300 backdrop-blur">
                    <Layers size={12} />
                    {project.category}
                  </span>
                  <h3 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-zinc-300 sm:text-base">
                    {project.description}
                  </p>
                  <a
                    href={waLink(
                      'Hola, NovaSystec. Vi su página web y quisiera cotizar un proyecto similar. ¿Me pueden ayudar?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={recordWhatsappClick}
                    className="pressable mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-3 font-semibold text-ink-950"
                  >
                    Cotizar este proyecto
                    <ArrowUpRight size={18} />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute left-1/2 top-5 z-10 flex -translate-x-1/2 gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setDirection(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Ver ${p.title}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  i === index ? 'w-8 bg-aqua-400' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
