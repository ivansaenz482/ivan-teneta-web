import { useRef } from 'react'
import { motion } from 'framer-motion'
import { QRCodeCanvas } from 'qrcode.react'
import { Download, Printer, QrCode } from 'lucide-react'
import { PROFILE } from '../data'
import { useConfig } from '../lib/config'
import ResolvedImage from './ResolvedImage'
import BrandWordmark from './BrandWordmark'
import SectionHeading from './SectionHeading'

const ease = [0.23, 1, 0.32, 1] as const

export default function QRCode() {
  const { config } = useConfig()
  const qrRef = useRef<HTMLCanvasElement>(null)
  const url = PROFILE.domain

  const downloadPng = () => {
    const canvas = qrRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'novasystec-qr.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <section id="qr" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease }}
        >
          <SectionHeading
            label="Código QR"
            icon={QrCode}
            title={
              <>
                Comparte <span className="text-aqua-gradient">nuestra página</span>
              </>
            }
            description="Escanea el código QR y visita nuestro sitio al instante. Imprímelo en tu tarjeta de presentación, volantes o vitrina para que tus clientes te encuentren fácilmente."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          className="mt-12 flex justify-center"
        >
          <div
            id="qr-print-card"
            className="qr-print w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center justify-center gap-2.5">
              <ResolvedImage
                src={config.logoImage || PROFILE.logo}
                alt={`Logo de ${config.brandName}`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl object-cover"
              />
              <BrandWordmark
                name={config.brandName}
                className="font-display text-xl font-bold tracking-tight"
                baseClassName="text-ink-950"
                accentClassName="text-aqua-600"
              />
            </div>

            <div className="mt-6 flex justify-center">
              <QRCodeCanvas
                ref={qrRef}
                value={url}
                size={224}
                level="H"
                bgColor="#ffffff"
                fgColor="#05070d"
                title={config.brandName}
                imageSettings={{
                  src: PROFILE.logo,
                  width: 44,
                  height: 44,
                  excavate: true,
                }}
              />
            </div>

            <div className="mt-5 break-all font-mono text-xs font-medium text-zinc-500">
              {url.replace(/^https?:\/\//, '')}
            </div>

            <div className="mt-5 border-t border-zinc-200 pt-4 text-sm font-semibold text-zinc-700">
              Escanea y conoce nuestros servicios
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.14, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={downloadPng}
            className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-8 py-4 font-semibold text-ink-950 sm:w-auto"
          >
            <Download size={20} />
            Descargar QR (PNG)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-8 py-4 font-semibold text-white hover:border-aqua-400/50 hover:bg-aqua-500/10 sm:w-auto"
          >
            <Printer size={20} />
            Imprimir QR
          </button>
        </motion.div>
      </div>
    </section>
  )
}
