import { motion } from 'framer-motion'
import { Eye, Rocket, ShieldCheck, Cpu, HeartHandshake, BadgeCheck, Target } from 'lucide-react'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const pillars = [
  {
    icon: Eye,
    title: 'Visión',
    text: 'Ser la empresa de referencia en digitalización de negocios en Ecuador y Latinoamérica, reconocida por la calidad, la innovación y el impacto real de cada proyecto que entregamos.',
  },
  {
    icon: Rocket,
    title: 'Misión',
    text: 'Digitalizar y automatizar los procesos de nuestros clientes mediante sistemas de facturación, contabilidad, páginas web y aplicaciones móviles, con soluciones impecables que ahorran tiempo y generan crecimiento.',
  },
]

const values = [
  { icon: ShieldCheck, label: 'Calidad' },
  { icon: Cpu, label: 'Innovación' },
  { icon: HeartHandshake, label: 'Compromiso' },
  { icon: BadgeCheck, label: 'Transparencia' },
]

export default function Mission() {
  return (
    <section id="vision" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/4 h-[360px] w-[360px] rounded-full bg-aqua-500/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Visión y Misión"
            icon={Target}
            title={
              <>
                Nuestra <span className="text-aqua-gradient">razón de ser</span>
              </>
            }
            description="Construimos tecnología con propósito: cada sistema deja una empresa más simple, moderna y rentable."
          />
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease }}
                className="relative flex flex-col rounded-3xl border border-white/10 bg-ink-900/70 p-8 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35 sm:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                  <Icon size={24} strokeWidth={2.2} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{pillar.text}</p>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.12, ease }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          {values.map((value) => {
            const Icon = value.icon
            return (
              <span
                key={value.label}
                className="inline-flex items-center gap-2 rounded-full border border-aqua-500/20 bg-aqua-500/[0.06] px-5 py-2.5 text-sm font-semibold text-zinc-200"
              >
                <Icon size={16} className="text-aqua-400" />
                {value.label}
              </span>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
