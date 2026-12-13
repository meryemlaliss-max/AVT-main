import type { CueStatus } from '@/data/subtitles'
import { Disclosure } from '@/components/Disclosure'
import { cn } from '@/lib/utils'

type SubtitleEventProps = {
  label: string
  timecode: string
  lines: string[]
  status?: CueStatus
  note?: string
  missingTimecode?: boolean
  rtl?: boolean
}

const statusText: Record<CueStatus, string> = {
  source: 'source',
  pass: 'pass',
  warn: 'check',
  fail: 'fail',
}

const statusDot: Record<CueStatus, string> = {
  source: 'bg-muted',
  pass: 'bg-mint',
  warn: 'bg-amber',
  fail: 'bg-coral',
}

const statusInk: Record<CueStatus, string> = {
  source: 'text-muted',
  pass: 'text-mint',
  warn: 'text-amber',
  fail: 'text-coral',
}

export function SubtitleEvent({
  label,
  timecode,
  lines,
  status = 'source',
  note,
  missingTimecode,
  rtl,
}: SubtitleEventProps) {
  return (
    <article className={cn('panel', status === 'fail' && 'ring-1 ring-inset ring-coral/30')}>
      <div className="flex items-center justify-between gap-2 border-b border-line/60 px-3 py-1.5">
        <h3 className="min-w-0 font-mono text-[12px] font-normal leading-tight text-muted">{label}</h3>
        <p className={cn('flex shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.12em]', statusInk[status])}>
          <span className={cn('h-1.5 w-1.5', statusDot[status])} aria-hidden />
          {statusText[status]}
        </p>
      </div>

      <div className="px-3 py-2.5">
        {missingTimecode ? (
          <p className="font-mono text-[11px] leading-tight text-coral/80">
            <span className="line-through">00:00:00,000 --&gt; 00:00:00,000</span>
            <span className="mt-0.5 block">timecode removed</span>
          </p>
        ) : (
          <p className="whitespace-nowrap font-mono text-[11px] tabular-nums tracking-tight text-muted">
            {timecode}
          </p>
        )}

        <div
          dir={rtl ? 'rtl' : undefined}
          lang={rtl ? 'ar' : undefined}
          className={cn('mt-2.5 space-y-0.5 text-[17px] leading-snug', rtl && 'text-right')}
          style={
            rtl
              ? { fontFamily: '"Helvetica Neue", Helvetica, Arial, "Noto Naskh Arabic", "Segoe UI", "Geeza Pro", sans-serif' }
              : undefined
          }
        >
          {lines.map((line, index) => (
            <p key={index} className={cn('max-w-[46ch]', rtl && 'ml-auto')}>
              {line}
            </p>
          ))}
        </div>

        {note && (
          <Disclosure label="Why this matters" className="mt-2">
            <p>{note}</p>
          </Disclosure>
        )}
      </div>
    </article>
  )
}
