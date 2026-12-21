import { useResolvedImage } from '../lib/resolveImages'

export default function ResolvedImage({
  src,
  alt = '',
  className,
  loading,
  width,
  height,
  fetchPriority,
}: {
  src: string
  alt?: string
  className?: string
  loading?: 'lazy' | 'eager'
  width?: number
  height?: number
  fetchPriority?: 'high' | 'low' | 'auto'
}) {
  const resolved = useResolvedImage(src)
  return (
    <img
      src={resolved}
      alt={alt}
      className={className}
      loading={loading}
      width={width}
      height={height}
      fetchPriority={fetchPriority}
      decoding="async"
    />
  )
}
