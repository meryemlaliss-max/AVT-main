import type { ReactNode } from 'react'
import { qcWord, type QcStatus, type SectionMeta } from '@/data/sections'
import { cn } from '@/lib/utils'

type SectionShellProps = {
  meta: SectionMeta
  heading: ReactNode
  intro?: ReactNode
  children: ReactNode
  tone?: 'dark' | 'paper'
  dense?: boolean
  className?: string
}

const qcDot: Record<QcStatus, string> = {
  pass: 'bg-pass shadow-[0_0_8px_rgba(52,211,153,0.75)]',
  warn: 'bg-amber shadow-[0_0_8px_rgba(242,180,85,0.75)]',
  fail: 'bg-fail shadow-[0_0_8px_rgba(251,113,133,0.75)]',
}

export function SectionShell({ meta, heading, intro, children, tone = 'dark', dense, className }: SectionShellProps) {
  const lift = tone === 'paper'

  return (
    <section
      id={meta.id}
      aria-labelledby={`${meta.id}-title`}
      className="scroll-mt-28 px-4 pb-4 sm:px-6 xl:px-8"
    >
      <div
        className={cn(
          'section-card mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12',
          dense ? 'py-4 sm:py-5' : 'py-10 sm:py-12',
          lift && 'section-card--lift',
          className,
        )}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[14px]">
          <span className="rounded-full bg-paper/5 px-3 py-1 text-[13px] tracking-[0.16em] text-accent ring-1 ring-inset ring-line/60">
            CUE {meta.index}
          </span>
          <span className="tabular-nums text-muted">
            {meta.start} --&gt; {meta.end}
          </span>
          <span className="ml-auto flex items-center gap-2 rounded-full bg-paper/[0.04] px-3 py-1 text-[13px] tracking-[0.14em] text-muted ring-1 ring-inset ring-line/60">
            <span className={cn('h-1.5 w-1.5 rounded-full', qcDot[meta.qc])} aria-hidden />
            {qcWord[meta.qc]}
          </span>
        </div>

        <div
          className={`grid border-t border-line/60 lg:grid-cols-[1.05fr_0.95fr] ${
            dense ? 'mt-2 gap-3 pt-3 lg:gap-12' : 'mt-8 gap-6 pt-8 lg:gap-16'
          }`}
        >
          <h2
            id={`${meta.id}-title`}
            className={`silver font-extrabold tracking-[-0.04em] ${
              dense
                ? 'max-w-[36ch] text-[clamp(1.55rem,2.2vw,2rem)] leading-[1.05]'
                : 'max-w-[26ch] text-[clamp(2.45rem,4.9vw,4.2rem)] leading-[0.98]'
            }`}
          >
            {heading}
          </h2>
          {intro && (
            <div className={`max-w-[52ch] space-y-3 leading-relaxed text-paper/70 ${dense ? 'text-[16.5px] lg:pt-1' : 'text-[19px] lg:pt-2'}`}>
              {intro}
            </div>
          )}
        </div>

        <div className={dense ? 'mt-2 space-y-3 sm:mt-3' : 'mt-10 space-y-10 sm:mt-14 sm:space-y-12'}>
          {children}
        </div>
      </div>
    </section>
  )
}
