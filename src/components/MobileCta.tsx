import { MessageCircle, Phone } from 'lucide-react'
import { useConfig } from '../lib/config'

export default function MobileCta() {
  const { config, waLink, recordWhatsappClick } = useConfig()
  const phone = config.whatsappIntl.replace(/[^0-9+]/g, '')

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-aqua-500/20 bg-ink-950/90 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={`tel:${phone}`}
          aria-label={`Llamar a ${config.brandName}`}
          className="pressable inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white"
        >
          <Phone size={17} className="text-aqua-400" />
          Llamar
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={recordWhatsappClick}
          className="pressable inline-flex flex-[1.6] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-4 py-3 text-[13px] font-bold text-ink-950 sm:text-sm"
        >
          <MessageCircle size={17} />
          Cotizar por WhatsApp
        </a>
      </div>
    </div>
  )
}
