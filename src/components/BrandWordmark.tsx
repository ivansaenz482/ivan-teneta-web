export default function BrandWordmark({
  name,
  className = '',
  baseClassName = 'text-white',
  accentClassName = 'text-aqua-gradient',
}: {
  name: string
  className?: string
  baseClassName?: string
  accentClassName?: string
}) {
  const trimmed = name.trim()
  const joined = trimmed.match(/^(Nova)(Systec)$/i)

  if (joined) {
    return (
      <span className={className}>
        <span className={baseClassName}>{joined[1]}</span>
        <span className={accentClassName}>{joined[2]}</span>
      </span>
    )
  }

  const parts = trimmed.split(/\s+/)
  if (parts.length < 2) {
    return <span className={`${className} ${baseClassName}`}>{trimmed}</span>
  }

  return (
    <span className={className}>
      <span className={baseClassName}>{parts[0]}</span>{' '}
      <span className={accentClassName}>{parts.slice(1).join(' ')}</span>
    </span>
  )
}
