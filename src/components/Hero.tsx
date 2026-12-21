import { motion } from 'framer-motion'
import {
  ArrowRight,
  Calculator,
  Check,
  Globe,
  MessageCircle,
  ReceiptText,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import { useConfig } from '../lib/config'
import { PROFILE } from '../data'
import ResolvedImage from './ResolvedImage'

const ease = [0.23, 1, 0.32, 1] as const

const capabilities: { icon: LucideIcon; label: string }[] = [
  { icon: ReceiptText, label: 'Facturación' },
  { icon: Calculator, label: 'Contabilidad' },
  { icon: Globe, label: 'Páginas web' },
  { icon: Smartphone, label: 'Apps móviles' },
]

const facts = [
  'Facturación electrónica y reportes fiscales',
  'Implementación y soporte técnico',
  'Atención remota y presencial en Ecuador',
]

export default function Hero() {
  const { config, waLink, recordWhatsappClick } = useConfig()

  return (
    <section id="inicio" className="relative overflow-hidden bg-grid scroll-mt-0">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 right-[-12%] h-[520px] w-[520px] rounded-full bg-aqua-500/10 blur-[130px]" />
        <div className="absolute bottom-[-18%] left-[-12%] h-[420px] w-[420px] rounded-full bg-flame-500/[0.06] blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/20 via-transparent to-ink-950" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28 lg:pt-36">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
            Software y soporte técnico en Ecuador
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-6 font-display text-[clamp(2.15rem,7.4vw,4.35rem)] font-extrabold leading-[1.05] tracking-tight text-white"
          >
            Facturación, contabilidad{' '}
            <span className="block">
              y software <span className="whitespace-nowrap text-aqua-gradient">a medida.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Instalamos y configuramos sistemas de facturación electrónica y contabilidad, y
            desarrollamos páginas web y aplicaciones móviles para negocios en Ecuador.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={recordWhatsappClick}
              className="pressable inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-7 py-4 font-semibold text-ink-950 shadow-[0_12px_36px_rgba(34,211,238,0.18)]"
            >
              <MessageCircle size={20} />
              Cotizar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="pressable inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-4 font-semibold text-white hover:border-aqua-400/50 hover:bg-aqua-500/10"
            >
              Ver servicios
              <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease }}
            className="mt-8 grid gap-2.5 text-sm text-zinc-300"
          >
            {facts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua-500/15 text-aqua-400">
                  <Check size={13} strokeWidth={2.6} />
                </span>
                {fact}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-aqua-500/10 blur-3xl" />

          <div className="neon-border relative rounded-[2rem] bg-gradient-to-b from-ink-900/95 to-ink-950/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-6">
            <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
              <span className="font-medium tracking-wide text-zinc-300">
                {PROFILE.shortName} · Tecnología aplicada
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Atención en Ecuador
              </span>
            </div>

            <ResolvedImage
              src={config.logoImage || PROFILE.logo}
              alt={`Logo de ${config.brandName}`}
              width={512}
              height={512}
              fetchPriority="high"
              loading="eager"
              className="mx-auto my-5 aspect-square w-full max-w-[330px] rounded-[1.75rem] object-cover"
            />

            <div className="grid grid-cols-2 gap-2.5">
              {capabilities.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.035] px-3.5 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-aqua-500/10 text-aqua-400">
                      <Icon size={17} strokeWidth={2.2} />
                    </span>
                    <span className="text-sm font-medium text-zinc-200">{item.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
