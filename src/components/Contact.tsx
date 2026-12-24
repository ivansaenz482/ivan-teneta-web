import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Mail, MapPin, Clock, Send, Headset } from 'lucide-react'
import { useConfig } from '../lib/config'
import { TikTokIcon, InstagramIcon } from './icons'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

const inputClass =
  'w-full rounded-xl border border-white/10 bg-ink-950/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus:border-aqua-400'

const SERVICE_OPTIONS = [
  'Facturación electrónica',
  'Sistema contable',
  'Página web profesional',
  'Aplicación móvil',
  'Soporte técnico',
  'Otro servicio',
]

export default function Contact() {
  const { config, waLink, recordWhatsappClick } = useConfig()
  const [name, setName] = useState('')
  const [service, setService] = useState(SERVICE_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [opened, setOpened] = useState(false)

  const channels = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: config.whatsapp,
      href: waLink(),
      note: 'Respuesta rápida',
    },
    {
      icon: Mail,
      label: 'Correo electrónico',
      value: config.email,
      href: `mailto:${config.email}`,
      note: 'Cotizaciones y proyectos',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: config.location,
      href: null,
      note: 'Servicio en todo el país',
    },
    {
      icon: Clock,
      label: 'Horario',
      value: 'Lun a Sáb · 08:00 - 20:00',
      href: null,
      note: 'Atención personalizada',
    },
  ]

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const sender = name.trim() || 'un cliente'
    const detail = message.trim()
    const text = `Hola, NovaSystec. Soy ${sender} y me interesa: ${service}.${
      detail ? `\n\n${detail}` : ''
    }`
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
    recordWhatsappClick()
    setOpened(true)
  }

  return (
    <section id="contacto" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-aqua-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Contacto"
            icon={Headset}
            title={
              <>
                ¿Listo para <span className="text-aqua-gradient">digitalizar</span> tu negocio?
              </>
            }
            description="Cuéntanos qué necesitas y recibe una cotización sin compromiso. Tu proyecto merece calidad profesional desde el primer momento."
          />
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {channels.map((channel) => {
              const Icon = channel.icon
              const inner = (
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-ink-900/70 p-5 backdrop-blur transition-colors duration-200 hover:border-aqua-400/35">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-aqua-500/10 text-aqua-400">
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-zinc-400">{channel.label}</div>
                    <div className="mt-0.5 break-words font-display text-base font-semibold text-white">
                      {channel.value}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500">{channel.note}</div>
                  </div>
                </div>
              )
              return channel.href ? (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="pressable block h-full rounded-2xl"
                  onClick={channel.label === 'WhatsApp' ? recordWhatsappClick : undefined}
                >
                  {inner}
                </a>
              ) : (
                <div key={channel.label} className="h-full">
                  {inner}
                </div>
              )
            })}

            {(config.tiktok || config.instagram) && (
              <div className="flex items-center gap-3 sm:col-span-2">
                <span className="text-xs font-medium text-zinc-500">Síguenos</span>
                {config.tiktok && (
                  <a
                    href={config.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="pressable neon-border flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.02] text-aqua-400 transition-colors hover:text-white"
                  >
                    <TikTokIcon size={18} />
                  </a>
                )}
                {config.instagram && (
                  <a
                    href={config.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="pressable neon-border flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.02] text-aqua-400 transition-colors hover:text-white"
                  >
                    <InstagramIcon size={18} />
                  </a>
                )}
              </div>
            )}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Cuéntanos qué necesitas
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Completa los datos y te llevaremos a WhatsApp con el mensaje listo para enviar.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-400">Tu nombre</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    setOpened(false)
                  }}
                  placeholder="Ej. María Pérez"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Servicio de interés
                </span>
                <select
                  name="service"
                  value={service}
                  onChange={(event) => {
                    setService(event.target.value)
                    setOpened(false)
                  }}
                  className={inputClass}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-ink-900">
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Cuéntanos un poco más
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value)
                    setOpened(false)
                  }}
                  placeholder="Ej. Tengo una tienda y necesito facturación electrónica e inventario."
                  className={`${inputClass} resize-y`}
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="pressable inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-6 py-3.5 font-semibold text-ink-950"
              >
                <Send size={18} />
                Enviar por WhatsApp
              </button>
              <p className="text-xs text-zinc-500" aria-live="polite">
                {opened
                  ? 'Listo. Revisa WhatsApp y pulsa enviar.'
                  : 'Se abrirá WhatsApp con tu mensaje listo.'}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
