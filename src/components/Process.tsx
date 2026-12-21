import { motion } from 'framer-motion'
import { FileText, Headset, Layers, MessageCircle, Wrench, type LucideIcon } from 'lucide-react'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageCircle,
    title: 'Conversamos',
    text: 'Nos cuentas qué necesita tu negocio por WhatsApp o en una llamada breve, sin compromiso.',
  },
  {
    icon: FileText,
    title: 'Propuesta clara',
    text: 'Definimos el alcance, el tiempo y el precio antes de empezar. Sabes exactamente qué incluye.',
  },
  {
    icon: Wrench,
    title: 'Implementación',
    text: 'Configuramos o desarrollamos tu solución y la probamos contigo hasta que quede funcionando.',
  },
  {
    icon: Headset,
    title: 'Acompañamiento',
    text: 'Te apoyamos en la puesta en marcha y seguimos disponibles para soporte después de la entrega.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Cómo trabajamos"
            icon={Layers}
            title={
              <>
                De la idea al sistema <span className="text-aqua-gradient">funcionando</span>
              </>
            }
            description="Un proceso claro y acompañado, desde la primera conversación hasta el soporte."
          />
        </motion.div>

        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-aqua-400/30 to-transparent lg:block"
          />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease }}
                className="relative rounded-2xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                  <Icon size={23} strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
