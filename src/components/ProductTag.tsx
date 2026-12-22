import { Flame, Tag } from 'lucide-react'

export default function ProductTag({ tag }: { tag?: string }) {
  if (tag === 'Popular')
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-flame-300 to-flame-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-950">
        <Flame size={11} /> {tag}
      </span>
    )
  if (tag === 'Nuevo')
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-aqua-400 to-aqua-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-950">
        {tag}
      </span>
    )
  if (tag === 'Oferta')
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-400 to-rose-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-950">
        <Tag size={11} /> {tag}
      </span>
    )
  return null
}
