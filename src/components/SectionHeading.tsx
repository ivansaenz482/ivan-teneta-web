import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export default function SectionHeading({
  label,
  title,
  description,
  icon: Icon,
  align = 'center',
}: {
  label: string
  title: ReactNode
  description?: ReactNode
  icon?: LucideIcon
  align?: 'center' | 'left'
}) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-aqua-400">
        {Icon && <Icon size={16} strokeWidth={2.2} />}
        {label}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
