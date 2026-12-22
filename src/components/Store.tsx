import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart, MessageCircle, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import { useConfig } from '../lib/config'
import SpotlightCard from './reactbits/SpotlightCard'
import ShinyText from './reactbits/ShinyText'
import ResolvedImage from './ResolvedImage'
import SectionHeading from './SectionHeading'
import ProductModal from './ProductModal'
import ProductTag from './ProductTag'
import { TikTokIcon, InstagramIcon } from './icons'
import type { Product } from '../data'

type Filter = string

const filters = (categories: { id: string; name: string }[]) => [
  { key: 'todos', label: 'Todos' },
  ...categories.map((c) => ({ key: c.id, label: c.name })),
]

function ProductCard({
  product,
  index,
  onOpen,
}: {
  product: Product
  index: number
  onOpen: () => void
}) {
  const { orderLink, recordProductView, recordOrder, categoryName } = useConfig()
  const ref = useRef<HTMLDivElement>(null)
  const tracked = useRef(false)

  const slides = [product.image, ...(product.images ?? [])]
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !tracked.current) {
          tracked.current = true
          recordProductView(product.id)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [product.id, recordProductView])

  useEffect(() => {
    if (current >= slides.length) setCurrent(0)
  }, [slides.length, current])

  useEffect(() => {
    if (paused || slides.length <= 1) return
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % slides.length), 3500)
    return () => window.clearInterval(id)
  }, [paused, slides.length])

  const go = (dir: number) =>
    setCurrent((c) => (c + dir + slides.length) % slides.length)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="h-full"
    >
      <SpotlightCard className="group flex h-full flex-col">
        <div
          className="relative flex min-h-40 cursor-pointer items-center justify-center overflow-hidden rounded-t-2xl bg-ink-950/60 sm:min-h-48"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onClick={onOpen}
        >
          {slides.map((src, i) => (
            <ResolvedImage
              key={`${src}-${i}`}
              src={src}
              alt={product.name}
              loading="lazy"
              className={`absolute h-full w-full object-contain transition-opacity duration-500 ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="pointer-events-none absolute left-2 top-2 z-[2]">
            <ProductTag tag={product.tag} />
          </div>
          <span className="pointer-events-none absolute bottom-2 right-2 z-[2] inline-flex items-center gap-1 rounded-full border border-white/15 bg-ink-950/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur sm:text-xs">
            <Eye size={12} />
            Ver detalle
          </span>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  go(-1)
                }}
                aria-label="Imagen anterior"
                className="absolute left-1.5 top-1/2 z-[2] -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/70"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  go(1)
                }}
                aria-label="Imagen siguiente"
                className="absolute right-1.5 top-1/2 z-[2] -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/70"
              >
                <ChevronRight size={16} />
              </button>
              <div className="absolute bottom-2 left-1/2 z-[2] flex -translate-x-1/2 gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      setCurrent(i)
                    }}
                    aria-label={`Ir a la imagen ${i + 1}`}
                    className={`h-1.5 rounded-full transition-[width,background-color] ${
                      i === current ? 'w-4 bg-aqua-400' : 'w-1.5 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div
          className="flex flex-1 cursor-pointer flex-col gap-2 p-3 sm:p-4"
          onClick={onOpen}
        >
          <div className="text-[10px] font-bold uppercase tracking-widest text-aqua-400">
            {categoryName(product.category)}
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onOpen()
            }}
            className="text-left font-display text-sm font-semibold leading-snug text-white transition-colors hover:text-aqua-200 sm:text-base"
          >
            {product.name}
          </button>
          <p className="line-clamp-2 text-xs text-zinc-400 sm:text-sm">
            {product.description}
          </p>
          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <div className="flex items-baseline gap-1">
              <span className="font-display text-lg font-bold text-aqua-gradient">
                ${product.price}
              </span>
              {product.priceNote && (
                <span className="text-[11px] font-medium text-zinc-400">
                  {product.priceNote}
                </span>
              )}
            </div>
            <a
              href={orderLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                event.stopPropagation()
                recordOrder(product.id)
              }}
              className="pressable inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-aqua-400 to-aqua-600 px-3 py-2 text-xs font-semibold text-ink-950 sm:text-sm"
            >
              <MessageCircle size={14} />
              Pedir
            </a>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}

export default function Store() {
  const { config, waLink } = useConfig()
  const [filter, setFilter] = useState<Filter>('todos')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const products = config.products.filter(
    (p) => filter === 'todos' || p.category === filter
  )
  const filterOptions = filters(config.categories)

  return (
    <section id="tienda" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/4 h-[360px] w-[360px] rounded-full bg-aqua-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-flame-500/[0.05] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <SectionHeading
            label="Tienda virtual"
            icon={ShoppingCart}
            title={
              <>
                <ShinyText text={config.storeName} className="text-[1em]" />{' '}
                <span className="text-aqua-gradient">{config.storeTagline}</span>
              </>
            }
            description={config.storeSubtitle}
          />
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {filterOptions.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`pressable rounded-full px-5 py-2.5 text-sm font-semibold ${
                filter === f.key
                  ? 'bg-gradient-to-r from-aqua-400 to-aqua-600 text-ink-950 shadow-[0_8px_24px_rgba(34,211,238,0.22)]'
                  : 'neon-border bg-white/[0.02] text-zinc-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-zinc-500">
          Toca un producto para ver su descripción completa y ampliar la imagen.
        </p>

        {products.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onOpen={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-2xl border border-white/10 bg-ink-900/60 px-6 py-10 text-center text-sm text-zinc-400">
            No hay productos en esta categoría por ahora. Escríbenos por WhatsApp para consultar
            disponibilidad.
          </p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex flex-col items-center gap-3 text-center"
        >
          <p className="text-sm text-zinc-400">
            ¿Buscas otro producto o venta por mayor? Escríbenos y te ayudamos. Precios
            referenciales en USD; no incluyen IVA (15%).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-8 py-3.5 font-semibold text-ink-950"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp
            </a>
            {config.tiktok && (
              <a
                href={config.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="pressable neon-border flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.02] text-aqua-400 transition-colors hover:text-white"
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
                className="pressable neon-border flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.02] text-aqua-400 transition-colors hover:text-white"
              >
                <InstagramIcon size={20} />
              </a>
            )}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            key={selectedProduct.id}
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}