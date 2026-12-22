import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react'
import type { Product } from '../data'
import { useConfig } from '../lib/config'
import ResolvedImage from './ResolvedImage'
import ProductTag from './ProductTag'

const ease = [0.23, 1, 0.32, 1] as const

export default function ProductModal({
  product,
  onClose,
}: {
  product: Product
  onClose: () => void
}) {
  const { orderLink, recordOrder, categoryName } = useConfig()
  const slides = [product.image, ...(product.images ?? [])].filter(
    (src): src is string => Boolean(src)
  )
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<Element | null>(null)

  const maxIndex = Math.max(0, slides.length - 1)
  const safeIndex = Math.min(index, maxIndex)
  const currentImage = slides[safeIndex] ?? product.image
  const titleId = `product-modal-title-${product.id}`

  useEffect(() => {
    previousFocus.current = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = originalOverflow
      const el = previousFocus.current as HTMLElement | null
      el?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (zoomed) setZoomed(false)
        else onClose()
        return
      }
      if (slides.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        setIndex((i) =>
          event.key === 'ArrowLeft'
            ? (i - 1 + slides.length) % slides.length
            : (i + 1) % slides.length
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, zoomed, slides.length])

  const go = (dir: number) =>
    setIndex((i) => (i + dir + slides.length) % slides.length)

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease }}
      onClick={() => (zoomed ? setZoomed(false) : onClose())}
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.15 } }}
        transition={{ duration: 0.25, ease }}
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles del producto"
          className="pressable absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink-950/75 text-white backdrop-blur transition-colors hover:border-aqua-400/60 hover:text-aqua-300"
        >
          <X size={20} />
        </button>

        <div className="grid sm:grid-cols-[1.05fr_0.95fr]">
          <div className="relative flex flex-col bg-ink-950/70">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={`Ampliar imagen de ${product.name}`}
              className="group relative flex aspect-square w-full cursor-zoom-in items-center justify-center overflow-hidden p-4 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-aqua-400 sm:min-h-[440px] sm:p-6"
            >
              <ResolvedImage
                key={currentImage}
                src={currentImage}
                alt={product.name}
                loading="eager"
                width={640}
                height={640}
                className="max-h-[420px] w-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Maximize2 size={14} />
                Ampliar
              </span>
            </button>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Imagen anterior"
                  className="pressable absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-950/75 text-white backdrop-blur hover:border-aqua-400/60"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Imagen siguiente"
                  className="pressable absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-950/75 text-white backdrop-blur hover:border-aqua-400/60"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {slides.length > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2 px-4 pb-4">
                {slides.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Ver imagen ${i + 1} de ${product.name}`}
                    aria-current={i === safeIndex}
                    className={`pressable h-14 w-14 overflow-hidden rounded-xl border bg-ink-950/60 transition-colors ${
                      i === safeIndex
                        ? 'border-aqua-400'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <ResolvedImage
                      src={src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 pr-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-aqua-400">
                {categoryName(product.category)}
              </span>
              <ProductTag tag={product.tag} />
            </div>

            <h2
              id={titleId}
              className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-aqua-gradient">
                ${product.price}
              </span>
              {product.priceNote && (
                <span className="text-xs font-medium text-zinc-400">{product.priceNote}</span>
              )}
            </div>

            <div className="mt-5 border-t border-white/10 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Descripción
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300 sm:text-base">
                {product.description}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Precio referencial en USD; no incluye IVA (15%). Coordina entrega o instalación por
              WhatsApp.
            </p>

            <div className="mt-auto pt-6">
              <a
                href={orderLink(product)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => recordOrder(product.id)}
                className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-6 py-3.5 font-semibold text-ink-950"
              >
                <MessageCircle size={19} />
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Imagen ampliada de ${product.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease }}
            onClick={(event) => {
              event.stopPropagation()
              setZoomed(false)
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setZoomed(false)
              }}
              aria-label="Cerrar imagen ampliada"
              className="pressable absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-950/70 text-white backdrop-blur hover:border-aqua-400/60"
            >
              <X size={22} />
            </button>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    go(-1)
                  }}
                  aria-label="Imagen anterior"
                  className="pressable absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink-950/70 text-white backdrop-blur hover:border-aqua-400/60 sm:left-6"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    go(1)
                  }}
                  aria-label="Imagen siguiente"
                  className="pressable absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink-950/70 text-white backdrop-blur hover:border-aqua-400/60 sm:right-6"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-[min(86vh,820px)] w-[min(92vw,1100px)] items-center justify-center"
            >
              <ResolvedImage
                src={currentImage}
                alt={product.name}
                loading="eager"
                className="h-full w-full object-contain"
              />
            </motion.div>

            {slides.length > 1 && (
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                {safeIndex + 1} / {slides.length}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  )
}
