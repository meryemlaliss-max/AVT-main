import { cn } from '@/lib/utils'

type PlateProps = {
  src: string
  alt: string
  caption: string
  className?: string
  ratio?: string
}

export function Plate({ src, alt, caption, className, ratio = 'aspect-[16/10]' }: PlateProps) {
  return (
    <figure className={cn('panel overflow-hidden', className)}>
      <div className={cn('relative overflow-hidden bg-ink-2', ratio)}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
      </div>
      <figcaption className="flex gap-3 border-t border-line/60 px-4 py-3 text-[15px] leading-relaxed text-muted">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
        {caption}
      </figcaption>
    </figure>
  )
}
