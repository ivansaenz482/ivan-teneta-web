import { motion } from 'framer-motion'
import {
  ArrowRight,
  Calculator,
  Check,
  Globe,
  MessageCircle,
  PackageOpen,
  ReceiptText,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import { PLANS } from '../data'
import { useConfig } from '../lib/config'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const ICONS: Record<string, LucideIcon> = {
  receipt: ReceiptText,
  calculator: Calculator,
  globe: Globe,
  smartphone: Smartphone,
}

export default function Plans() {
  const { waLink, recordWhatsappClick } = useConfig()

  return (
    <section id="planes" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-[360px] w-[360px] rounded-full bg-aqua-500/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Planes y paquetes"
            icon={PackageOpen}
            title={
              <>
                Elige por dónde <span className="text-aqua-gradient">empezar</span>
              </>
            }
            description="Precios de lanzamiento en Guayaquil y todo Ecuador, en USD. Cada plan se adapta al tamaño y las necesidades de tu negocio; el valor final se confirma en la cotización."
          />
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {PLANS.map((plan, i) => {
            const Icon = ICONS[plan.icon]
            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07, ease }}
                className="flex flex-col rounded-3xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                    <Icon size={24} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {plan.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{plan.tagline}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-xs font-medium text-zinc-500">Desde</span>
                  <span className="font-display text-3xl font-bold tracking-tight text-white">
                    ${plan.price}
                  </span>
                  <span className="text-xs font-medium text-zinc-500">USD · {plan.priceNote}</span>
                </div>

                <ul className="mt-5 grid gap-2.5 border-t border-white/10 pt-5 lg:grid-cols-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua-500/10 text-aqua-400">
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-6 xl:flex-row xl:items-center xl:justify-between">
                  <span className="text-xs font-medium text-zinc-500">
                    Cotización según alcance
                  </span>
                  <a
                    href={waLink(plan.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={recordWhatsappClick}
                    className="pressable inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-aqua-500/10 px-5 py-3 text-sm font-semibold text-aqua-200 transition-colors hover:bg-aqua-500/15 hover:text-white"
                  >
                    <MessageCircle size={17} />
                    Cotizar este plan
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="mt-8 space-y-1.5 text-center text-sm text-zinc-500"
        >
          <p>
            Precios referenciales en USD; no incluyen IVA (15%). El valor final depende del alcance
            de tu negocio.
          </p>
          <p>
            ¿No sabes qué plan elegir? Escríbenos y te orientamos según lo que necesitas.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
