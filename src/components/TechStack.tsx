import { motion } from 'framer-motion'
import { Layers, Server, Database, Code2, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const MARQUEE = [
  { name: 'Node.js', color: '#8cc84b' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'React', color: '#61dafb' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'Python', color: '#3776ab' },
  { name: 'SQL', color: '#e38c00' },
  { name: 'Git', color: '#f05032' },
  { name: 'GitHub', color: '#e6edf7' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Tailwind CSS', color: '#38bdf8' },
  { name: 'Express', color: '#9f9f9f' },
  { name: 'JavaScript', color: '#f7df1e' },
  { name: 'MySQL', color: '#00758f' },
  { name: 'MongoDB', color: '#47a248' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'Linux', color: '#fcc624' },
]

const CATEGORIES = [
  {
    icon: Server,
    title: 'Backend',
    items: ['Node.js', 'Python', 'Express', 'APIs REST'],
  },
  {
    icon: Database,
    title: 'Bases de Datos',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL'],
  },
  {
    icon: Code2,
    title: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
  },
  {
    icon: Wrench,
    title: 'Herramientas',
    items: ['Git', 'GitHub', 'Docker', 'Linux'],
  },
]

function MarqueeRow() {
  return (
    <div className="flex items-center gap-4 pr-4">
      {MARQUEE.map((tech) => (
        <span
          key={tech.name}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-ink-900/70 px-6 py-3 font-mono text-sm font-semibold text-zinc-200 backdrop-blur"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: tech.color, boxShadow: `0 0 10px ${tech.color}` }}
          />
          {tech.name}
        </span>
      ))}
    </div>
  )
}

export default function TechStack() {
  return (
    <section id="tecnologias" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-aqua-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Stack tecnológico"
            icon={Layers}
            title={
              <>
                Tecnologías <span className="text-aqua-gradient">de vanguardia</span>
              </>
            }
            description="Construimos con herramientas modernas, probadas y de alto rendimiento."
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease }}
        className="relative mt-12 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="flex w-max animate-marquee">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </motion.div>

      <div className="relative mx-auto mt-14 grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category, i) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06, ease }}
              className="rounded-2xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {category.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
