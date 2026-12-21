import { motion } from 'framer-motion'
import {
  ReceiptText,
  Calculator,
  Globe,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import { SERVICES } from '../data'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const ICONS: Record<string, LucideIcon> = {
  receipt: ReceiptText,
  calculator: Calculator,
  globe: Globe,
  smartphone: Smartphone,
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Servicios"
            title={
              <>
                Soluciones <span className="text-aqua-gradient">tecnológicas</span> de alto nivel
              </>
            }
            description="Todo lo que tu negocio necesita para crecer, automatizado y con calidad profesional."
          />
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon]
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07, ease }}
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur transition-colors duration-200 hover:border-aqua-400/40 sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                  <Icon size={24} strokeWidth={2.2} />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
