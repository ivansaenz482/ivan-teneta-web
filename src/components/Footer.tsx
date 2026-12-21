import { MessageCircle, Mail, ArrowUp } from 'lucide-react'
import { useConfig } from '../lib/config'
import { PROFILE } from '../data'
import { TikTokIcon, InstagramIcon } from './icons'
import ResolvedImage from './ResolvedImage'
import BrandWordmark from './BrandWordmark'

export default function Footer() {
  const { config, waLink, recordWhatsappClick } = useConfig()
  const domain = PROFILE.domain.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <footer className="border-t border-aqua-500/15 bg-ink-950 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <a href="#inicio" className="flex items-center gap-3">
            <ResolvedImage
              src={config.logoImage || PROFILE.logo}
              alt={`Logo de ${config.brandName}`}
              width={44}
              height={44}
              className="h-11 w-11 rounded-2xl object-cover ring-1 ring-aqua-400/25"
            />
            <span className="flex flex-col">
              <BrandWordmark
                name={config.brandName}
                className="font-display text-lg font-bold tracking-tight"
              />
              <span className="text-xs text-zinc-500">{domain}</span>
            </span>
          </a>

          <p className="text-center text-sm text-zinc-400">
            © {new Date().getFullYear()} {config.brandName}. Todos los derechos reservados.
          </p>

          <a
            href="#admin"
            className="text-xs font-medium text-zinc-600 transition-colors hover:text-aqua-400"
          >
            Acceso administrador
          </a>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={recordWhatsappClick}
              aria-label="WhatsApp"
              className="pressable neon-border flex h-11 w-11 items-center justify-center rounded-xl text-aqua-400"
            >
              <MessageCircle size={20} />
            </a>
            {config.tiktok && (
              <a
                href={config.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="pressable neon-border flex h-11 w-11 items-center justify-center rounded-xl text-aqua-400"
              >
                <TikTokIcon size={20} />
              </a>
            )}
            {config.instagram && (
              <a
                href={config.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="pressable neon-border flex h-11 w-11 items-center justify-center rounded-xl text-aqua-400"
              >
                <InstagramIcon size={20} />
              </a>
            )}
            <a
              href={`mailto:${config.email}`}
              aria-label="Correo"
              className="pressable neon-border flex h-11 w-11 items-center justify-center rounded-xl text-aqua-400"
            >
              <Mail size={20} />
            </a>
            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="pressable flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950"
            >
              <ArrowUp size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
