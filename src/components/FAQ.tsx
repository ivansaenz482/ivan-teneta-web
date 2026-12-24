import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { FAQ_ITEMS } from '../data'
import { useConfig } from '../lib/config'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

export default function FAQ() {
  const { waLink, recordWhatsappClick } = useConfig()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Preguntas frecuentes"
            icon={HelpCircle}
            title={
              <>
                Resolvemos tus <span className="text-aqua-gradient">dudas</span>
              </>
            }
            description="Lo que más nos preguntan antes de empezar un proyecto."
          />
        </motion.div>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04, ease }}
                className={`rounded-2xl border bg-ink-900/60 backdrop-blur transition-colors duration-200 ${
                  isOpen ? 'border-aqua-400/35' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-aqua-400 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 sm:px-6 sm:pb-6"
                >
                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease }}
          className="mt-10 flex flex-col items-center gap-3 text-center"
        >
          <p className="text-sm text-zinc-400">¿Tienes otra pregunta?</p>
          <a
            href={waLink(
              'Hola, NovaSystec. Tengo una consulta sobre sus servicios. ¿Me pueden ayudar?'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={recordWhatsappClick}
            className="pressable inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-6 py-3.5 font-semibold text-ink-950"
          >
            <MessageCircle size={18} />
            Preguntar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
