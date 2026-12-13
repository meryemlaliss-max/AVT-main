import type { CpsDatum, CueStatus } from '@/data/subtitles'
import { cn } from '@/lib/utils'

const barFill: Record<CueStatus, string> = {
  pass: 'bg-mint',
  warn: 'bg-amber',
  fail: 'bg-coral',
  source: 'bg-muted',
}

const valueInk: Record<CueStatus, string> = {
  pass: 'text-mint',
  warn: 'text-amber',
  fail: 'text-coral',
  source: 'text-paper',
}

type CpsBarsProps = {
  data: CpsDatum[]
  band?: [number, number]
  max?: number
  caption: string
  stacked?: boolean
}

export function CpsBars({ data, band = [15, 20], max = 40, caption, stacked }: CpsBarsProps) {
  const ticks = Array.from({ length: max / 10 + 1 }, (_, index) => index * 10)

  return (
    <figure className="panel p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-mono text-[12px] tracking-[0.12em] text-muted">
          Reading speed · characters per second
        </figcaption>
        <span className="flex items-center gap-2 font-mono text-[13px] text-muted">
          <span className="h-2 w-5 bg-mint/20 ring-1 ring-inset ring-mint/40" aria-hidden />
          {band[0]}-{band[1]} CPS target
        </span>
      </div>

      <div className={stacked ? 'mt-4 grid gap-y-3' : 'mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2'}>
        {data.map((datum) => (
          <div key={datum.label} className="grid grid-cols-[minmax(0,7rem)_1fr] items-center gap-3">
            <div className="min-w-0">
              <p className="text-[13.5px] leading-tight text-paper/75">{datum.label}</p>
              <p className={cn('font-mono text-[12.5px] tabular-nums', valueInk[datum.status])}>
                {datum.cps === null ? 'not measurable' : `${datum.cps.toFixed(1)} CPS`}
              </p>
            </div>
            <div className="relative h-5 border border-line/50 bg-ink/50">
              <div
                className="absolute inset-y-0 bg-mint/15"
                style={{ left: `${(band[0] / max) * 100}%`, width: `${((band[1] - band[0]) / max) * 100}%` }}
                aria-hidden
              />
              {ticks.slice(1, -1).map((tick) => (
                <span
                  key={tick}
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-line/50"
                  style={{ left: `${(tick / max) * 100}%` }}
                />
              ))}
              {datum.cps !== null ? (
                <div
                  className={cn('absolute inset-y-1 left-0', barFill[datum.status])}
                  style={{ width: `${Math.min(100, (datum.cps / max) * 100)}%` }}
                  aria-hidden
                />
              ) : (
                <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[13px] text-coral/80">
                  timecodes removed
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 border-t border-line/50 pt-2.5 text-[13.5px] leading-relaxed text-muted">{caption}</p>
    </figure>
  )
}

type Ruler = {
  label: string
  ceiling: number
  optimum?: [number, number]
  note: string
}

const rulers: Ruler[] = [
  { label: 'Latin scripts (EN-ESP)', ceiling: 42, note: '42 characters per line' },
  { label: 'Arabic script (EN-AR)', ceiling: 34, optimum: [30, 34], note: '30-34 characters per line' },
]

export function CplScale() {
  const scaleMax = 50
  const ticks = Array.from({ length: scaleMax / 10 + 1 }, (_, index) => index * 10)

  return (
    <figure className="panel p-5">
      <figcaption className="font-mono text-[13px] tracking-[0.12em] text-muted">
        Line-length ceilings · characters per line
      </figcaption>

      <div className="mt-6 space-y-6">
        {rulers.map((ruler) => (
          <div key={ruler.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[15px] text-paper/80">{ruler.label}</p>
              <p className="font-mono text-[13px] text-muted">{ruler.note}</p>
            </div>
            <div className="relative mt-2 h-6 border border-line/50 bg-ink/50">
              <div
                className="absolute inset-y-0 left-0 bg-paper/10"
                style={{ width: `${(ruler.ceiling / scaleMax) * 100}%` }}
                aria-hidden
              />
              {ruler.optimum && (
                <div
                  className="absolute inset-y-0 bg-mint/20"
                  style={{
                    left: `${(ruler.optimum[0] / scaleMax) * 100}%`,
                    width: `${((ruler.optimum[1] - ruler.optimum[0]) / scaleMax) * 100}%`,
                  }}
                  aria-hidden
                />
              )}
              {ticks.slice(1, -1).map((tick) => (
                <span
                  key={tick}
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-line/50"
                  style={{ left: `${(tick / scaleMax) * 100}%` }}
                />
              ))}
              <span
                aria-hidden
                className="absolute inset-y-0 w-0.5 bg-amber"
                style={{ left: `${(ruler.ceiling / scaleMax) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 ml-0 grid font-mono text-[12px] text-muted" aria-hidden>
        <div className="relative h-3">
          {ticks.map((tick) => (
            <span key={tick} className="absolute -translate-x-1/2" style={{ left: `${(tick / scaleMax) * 100}%` }}>
              {tick}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 border-t border-line/50 pt-3 text-[15px] leading-relaxed text-muted">
        Netflix timed-text guidance cited in the source: two lines maximum, with reading speeds capped between 15 and 20
        CPS depending on language and audience.
      </p>
    </figure>
  )
}

const rythmoLine = 'We have to move before the storm breaks.'

export function RythmoBand() {
  return (
    <figure className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-mono text-[13px] tracking-[0.12em] text-muted">
          Virtual rythmo-band · pacing cue
        </figcaption>
        <span className="font-mono text-[13px] text-amber">playhead</span>
      </div>

      <svg viewBox="0 0 960 250" className="mt-4 w-full" role="img" aria-label="Two rythmo-band strips: the same line compressed at 14 characters per second and stretched at 9 characters per second.">
        <defs>
          <clipPath id="rythmo-strip-a">
            <rect x="32" y="44" width="896" height="62" />
          </clipPath>
          <clipPath id="rythmo-strip-b">
            <rect x="32" y="146" width="896" height="62" />
          </clipPath>
        </defs>

        <text x="32" y="34" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="10" fill="var(--chart-dim)">
          take 01 · 14 CPS
        </text>
        <text x="32" y="136" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="10" fill="var(--chart-dim)">
          take 02 · 9 CPS · utterance extended on the timeline
        </text>

        <rect x="32" y="44" width="896" height="62" fill="var(--chart-well)" stroke="var(--chart-line)" />
        <rect x="32" y="146" width="896" height="62" fill="var(--chart-well)" stroke="var(--chart-line)" />

        <g clipPath="url(#rythmo-strip-a)">
          <text x="44" y="82" fontSize="16" fill="var(--chart-ink)" lengthAdjust="spacingAndGlyphs" textLength="560">
            {rythmoLine}
          </text>
        </g>
        <g clipPath="url(#rythmo-strip-b)">
          <text x="44" y="184" fontSize="16" fill="var(--chart-ink)" lengthAdjust="spacingAndGlyphs" textLength="860">
            {rythmoLine}
          </text>
        </g>

        <line x1="480" y1="30" x2="480" y2="216" stroke="#ffb020" strokeWidth="1.5" />
        <polygon points="474,22 486,22 480,32" fill="#ffb020" />
        <text x="488" y="236" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="var(--chart-dim)">
          now
        </text>
      </svg>

      <p className="mt-3 border-t border-line/50 pt-3 text-[15px] leading-relaxed text-muted">
        Extending an utterance on the timeline lowers its display rate, from 14 CPS down to 9 CPS, which tells the
        voice actor to slow the delivery rather than cram the line.
      </p>
    </figure>
  )
}

const waveformBars = Array.from({ length: 148 }, (_, index) => {
  const x = 16 + index * 6.3
  const dialogueOn = (x > 24 && x < 332) || (x > 650 && x < 944)
  const jitter = Math.abs(Math.sin(index * 0.9) * Math.cos(index * 0.31))
  const inAd = x > 360 && x < 620
  return {
    x,
    inAd,
    dialogue: dialogueOn ? 0.18 + 0.82 * jitter : 0.015,
    music: (0.24 + 0.2 * Math.abs(Math.sin(index * 0.37))) * (inAd ? 0.3 : 1),
  }
})

export function WaveformAD() {
  return (
    <figure className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-mono text-[13px] tracking-[0.12em] text-muted">
          Audio description · waveform placement
        </figcaption>
        <span className="font-mono text-[13px] text-muted">schematic · illustrative</span>
      </div>

      <svg viewBox="0 0 960 262" className="mt-4 w-full" role="img" aria-label="Waveform schematic: dialogue, a silent gap where the audio description cue is placed, and a music bed that dips while narration plays.">
        <text x="16" y="16" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="var(--chart-dim)">
          dialogue
        </text>
        <text x="16" y="132" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="var(--chart-dim)">
          music bed
        </text>

        <rect x="360" y="24" width="260" height="168" fill="#ffb020" fillOpacity="0.06" stroke="#ffb020" strokeOpacity="0.35" strokeDasharray="4 4" />
        <text x="370" y="188" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="#ffb020">
          silent gap → AD cue
        </text>

        {waveformBars.map((bar) => {
          const dialogueHeight = Math.max(2, bar.dialogue * 54)
          const musicHeight = Math.max(2, bar.music * 40)
          return (
            <g key={bar.x}>
              <rect x={bar.x} y={88 - dialogueHeight / 2} width="4" height={dialogueHeight} fill="var(--chart-ink)" fillOpacity="0.5" />
              <rect x={bar.x} y={174 - musicHeight / 2} width="4" height={musicHeight} fill="var(--chart-dim)" fillOpacity="0.55" />
            </g>
          )
        })}

        <rect x="360" y="208" width="260" height="16" fill="#3ddc97" fillOpacity="0.85" />
        <text x="372" y="220" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="#0a0c10">
          AD narration
        </text>
        <text x="16" y="220" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif" fontSize="9" fill="var(--chart-dim)">
          auto-dip active
        </text>
      </svg>

      <p className="mt-3 border-t border-line/50 pt-3 text-[15px] leading-relaxed text-muted">
        Describers read the decibel-calibrated waveform to find gaps between dialogue lines, place the narration there,
        and let auto-dipping attenuate the music bed until the cue ends.
      </p>
    </figure>
  )
}
