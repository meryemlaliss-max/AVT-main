import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type DisclosureProps = {
  label: string
  children: ReactNode
  className?: string
}

/** Native <details> so it works without JavaScript and costs nothing on load. */
export function Disclosure({ label, children, className }: DisclosureProps) {
  return (
    <details className={cn('explain', className)}>
      <summary>
        <span className="explain-mark" aria-hidden>
          +
        </span>
        {label}
      </summary>
      <div className="explain-body">{children}</div>
    </details>
  )
}
