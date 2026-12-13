import { cn } from '@/lib/utils'

const WAVE = [
  3, 8, 5, 12, 18, 9, 6, 14, 22, 16, 7, 11, 20, 26, 15, 9, 6, 12, 19, 24, 13, 7, 10, 17, 25, 18, 8, 5, 11, 16,
  21, 12, 6, 9, 14, 20, 27, 19, 10, 6, 13, 8, 15, 21, 11, 7, 16, 22, 14, 9, 5, 12, 18, 24, 17, 10, 7, 13, 20,
  15, 8, 11, 19, 23, 12, 6, 9, 16, 21, 13, 8, 5, 14, 18, 10, 7, 15, 20, 12, 9, 6, 11, 17, 22, 14, 8,
]

const fmt = (value: number) => value.toFixed(1)

type SubtitlingLaptopProps = {
  appName: string
  fileName: string
  scene: string
  timecode: string
  subtitle: [string, string]
  image?: string
  imageAlt: string
  cps: number
  sourceCps: number
  status: 'PASS' | 'CHECK'
  avatar: string
}

/** Desktop subtitling suite: player, cue list, timeline and QC status. */
export function SubtitlingLaptop({
  appName,
  fileName,
  scene,
  timecode,
  subtitle,
  image,
  imageAlt,
  cps,
  sourceCps,
  status,
  avatar,
}: SubtitlingLaptopProps) {
  const pass = status === 'PASS'

  return (
    <div className="flex h-full flex-col bg-[#060a12] text-white">
      {/* Title bar */}
      <div className="device-widget flex h-[26px] shrink-0 items-center gap-2 border-b border-white/10 bg-[#0b1322] px-2.5">
        <div className="flex shrink-0 gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#fb7185]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#f2b455]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
        </div>
        <span className="shrink-0 font-mono text-[6.5px] tracking-[0.08em] text-white/45">{appName}</span>
        <span className="mx-auto min-w-0 truncate font-mono text-[7px] text-white/75">{fileName}</span>
        <span
          className={cn(
            'shrink-0 rounded-full border px-1.5 py-[1px] font-mono text-[6px] tracking-[0.1em]',
            pass ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-amber-400/30 bg-amber-400/10 text-amber-300',
          )}
        >
          {avatar}
        </span>
      </div>

      {/* Toolbar */}
      <div className="device-widget flex h-[24px] shrink-0 items-center gap-3 border-b border-white/10 px-2.5 font-mono text-[6px] tracking-[0.06em] text-white/40">
        {['Spot', 'Translate', 'Review', 'QC'].map((tab, index) => (
          <span key={tab} className={cn(index === 1 && 'rounded-sm bg-white/10 px-1.5 py-0.5 text-white')}>
            {tab}
          </span>
        ))}
        <span className="ml-auto tabular-nums text-white/65">{timecode}</span>
        <span className="shrink-0 text-white/30">EN → ES</span>
      </div>

      {/* Workspace */}
      <div className="flex min-h-0 flex-1">
        {/* Player */}
        <div className="device-widget relative w-[57%] overflow-hidden border-r border-white/10 bg-black">
          {image ? (
            <img src={image} alt={imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-[#0b1220]" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/40" />

          <div className="absolute inset-x-2 top-2 flex items-center justify-between font-mono text-[6px] tracking-[0.08em]">
            <span className="rounded bg-black/55 px-1.5 py-0.5 text-white/80">{scene}</span>
            <span className="rounded bg-black/55 px-1.5 py-0.5 text-white/55">SRT</span>
          </div>

          <p className="absolute inset-x-4 bottom-4 text-center text-[11px] font-medium leading-[1.3] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
            {subtitle[0]}
            <br />
            {subtitle[1]}
          </p>

          <span className="absolute bottom-1.5 right-2 font-mono text-[5.5px] tabular-nums text-white/50">{timecode}</span>
        </div>

        {/* Cue panel */}
        <div className="device-widget flex w-[43%] min-w-0 flex-col bg-[#080e1a]">
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-2 py-1 font-mono text-[5.5px] tracking-[0.1em] text-white/40">
            <span>CUES · 02</span>
            <span className="text-white/25">EN → ES</span>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 border-b border-white/5 px-2 py-[5px]">
            <span className="w-3 shrink-0 font-mono text-[6px] text-white/30">12</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[8px] leading-tight text-white/85">{subtitle[0]}</p>
              <p className="mt-0.5 truncate font-mono text-[5px] text-white/35">{timecode} · 00:01:15,200</p>
            </div>
            <span className="shrink-0 rounded bg-emerald-400/15 px-1 font-mono text-[6px] text-emerald-300">{fmt(cps)}</span>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 border-b border-white/5 px-2 py-[5px]">
            <span className="w-3 shrink-0 font-mono text-[6px] text-white/30">13</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[8px] leading-tight text-white/85">{subtitle[1]}</p>
              <p className="mt-0.5 truncate font-mono text-[5px] text-white/35">00:01:15,200 · 00:01:16,000</p>
            </div>
            <span className="shrink-0 rounded bg-white/10 px-1 font-mono text-[6px] text-white/45">24/42</span>
          </div>

          <div className="min-w-0 px-2 pt-1.5">
            <p className="font-mono text-[5px] tracking-[0.1em] text-white/30">SOURCE · EN</p>
            <p className="mt-0.5 line-clamp-2 text-[6px] leading-[1.4] text-white/55">
              I cannot shake the feeling that something terrible is approaching.
            </p>
          </div>

          <div className="mt-auto shrink-0 border-t border-white/10 px-2 py-1.5">
            <div className="flex items-center justify-between font-mono text-[5.5px]">
              <span className="text-white/40">QC · 4 checks</span>
              <span className={pass ? 'text-emerald-300' : 'text-amber-300'}>{status}</span>
            </div>
            <ul className="mt-1 space-y-[2px] font-mono text-[5px] text-white/40">
              {['CPS 13.5 ≤ 20', 'CPL 24 / 14 ≤ 42', 'overlaps 0'].map((check) => (
                <li key={check} className="flex items-center justify-between gap-1">
                  <span className="truncate">{check}</span>
                  <span className="shrink-0 text-emerald-400">ok</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="device-widget h-[70px] shrink-0 border-t border-white/10 bg-[#050a12] px-2 pt-1">
        <div className="flex justify-between font-mono text-[5px] text-white/25">
          {['12,0', '12,8', '13,6', '14,4', '15,2', '16,0'].map((tick) => (
            <span key={tick} className="tabular-nums">
              {tick}
            </span>
          ))}
        </div>

        <div className="relative mt-1 space-y-[3px]">
          <div className="relative h-[9px] rounded-[2px] bg-white/[0.035]">
            <div className="absolute inset-y-0 left-[6%] w-[54%] rounded-[2px] bg-blue-500/35 ring-1 ring-inset ring-blue-300/30" />
            <span className="absolute inset-y-0 left-[6%] w-px bg-white/20" />
          </div>

          <div className="flex h-[12px] items-center gap-[1px] overflow-hidden rounded-[2px] bg-white/[0.025] px-0.5">
            {WAVE.map((height, index) => (
              <span
                key={index}
                className={cn('w-[2px] shrink-0 rounded-full', index > 48 ? 'bg-emerald-400/60' : 'bg-blue-300/40')}
                style={{ height: `${Math.max(2, height * 0.42)}px` }}
              />
            ))}
          </div>

          <div className="relative h-[10px] rounded-[2px] bg-white/[0.035]">
            <div className="absolute inset-y-0 left-[7%] w-[37%] rounded-[2px] bg-rose-400/45 ring-1 ring-inset ring-rose-300/35" />
            <div className="absolute inset-y-0 left-[46%] w-[30%] rounded-[2px] bg-emerald-400/40 ring-1 ring-inset ring-emerald-300/35" />
            <span className="timeline-playhead absolute inset-y-0 left-[2%] w-px bg-amber-300/80" />
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="device-widget flex h-[22px] shrink-0 items-center gap-2 border-t border-white/10 bg-[#0b1322] px-2.5 font-mono text-[5.5px]">
        <span className={pass ? 'text-emerald-300' : 'text-amber-300'}>{status}</span>
        <span className="text-white/40">
          {fmt(sourceCps)} → {fmt(cps)} CPS
        </span>
        <span className="ml-auto text-white/30">2 lines · 2.8 s</span>
        <div className="h-1 w-14 overflow-hidden rounded-full bg-white/10">
          <div
            className={cn('h-full rounded-full', pass ? 'bg-emerald-400' : 'bg-amber-400')}
            style={{ width: `${Math.min(100, (cps / 25) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
