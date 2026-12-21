import { motion } from 'framer-motion'
import { GraduationCap, Award, Target, HeartHandshake, Sparkles } from 'lucide-react'
import { useConfig } from '../lib/config'
import BrandWordmark from './BrandWordmark'

const ease = [0.23, 1, 0.32, 1] as const

const highlights = [
  {
    icon: GraduationCap,
    title: 'Formación de Ingeniería',
    text: 'Base técnica sólida en ingeniería de software y arquitectura de sistemas modernos.',
  },
  {
    icon: Award,
    title: 'Enfoque en calidad',
    text: 'Cada proyecto se entrega pulido, probado y con estándares de nivel profesional.',
  },
  {
    icon: Target,
    title: 'Orientado a resultados',
    text: 'Soluciones que optimizan procesos y generan ahorro real de tiempo y dinero.',
  },
  {
    icon: HeartHandshake,
    title: 'Acompañamiento real',
    text: 'Soporte cercano antes, durante y después de cada implementación.',
  },
]

export default function About() {
  const { config } = useConfig()

  return (
    <section id="acerca" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease }}
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-aqua-400">
              <Sparkles size={16} strokeWidth={2.2} />
              Sobre nosotros
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              <BrandWordmark name={config.brandName} />
            </h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-aqua-400/25 bg-aqua-500/10 px-4 py-2 text-sm font-semibold text-aqua-200">
              <GraduationCap size={18} />
              Liderado por un Ingeniero en Tecnología de la Información
            </div>
            <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
              En {config.brandName} transformamos negocios a través de soluciones digitales hechas
              a la medida. Diseñamos sistemas de facturación y contabilidad que eliminan el
              trabajo manual, y desarrollamos páginas web y aplicaciones móviles que posicionan a
              las empresas en el mundo digital.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Nuestro compromiso: entregar soluciones impecables, con bordes claros, funcionalidad
              precisa y una experiencia de usuario que hable por sí sola.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="pressable inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-7 py-3.5 font-semibold text-ink-950"
              >
                Hablemos de tu proyecto
              </a>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {highlights.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease }}
                  className="rounded-2xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
