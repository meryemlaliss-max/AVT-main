import { useEffect, useRef } from 'react'
import { formatTimecode } from '@/lib/hooks'
import { runtimeSeconds, sections, type QcStatus } from '@/data/sections'
import { scrollToId } from '@/lib/smooth-scroll'
import { setMotionEnabled, useMotionEnabled } from '@/lib/motion'
import { toggleTheme, useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

const qcDot: Record<QcStatus, string> = {
  pass: 'bg-pass',
  warn: 'bg-amber',
  fail: 'bg-fail',
}

const presenters = 'Mohammed Amine Morhli - Bouada Meryem - Ounaha Nour El Houda'

export function CueHud({ activeId }: { activeId: string }) {
  const active = sections.find((section) => section.id === activeId) ?? sections[0]
  const motion = useMotionEnabled()
  const theme = useTheme()
  const timeRef = useRef<HTMLSpanElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0

      if (timeRef.current) timeRef.current.textContent = formatTimecode(progress * runtimeSeconds)
      if (percentRef.current) percentRef.current.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`
      if (barRef.current) barRef.current.style.width = `${progress * 100}%`
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="glass relative mx-auto flex h-16 max-w-[1400px] items-center gap-2 overflow-hidden rounded-2xl px-3 sm:gap-4 sm:px-5">
        <img
          src="/logos/nav-tdc-mark.png"
          alt="Translation and Digital Communication"
          className="h-6 w-auto max-w-[68px] shrink-0 object-contain md:h-8 md:max-w-none"
        />

        <span aria-hidden className="h-7 w-px shrink-0 bg-line/70" />

        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="flex shrink-0 items-center gap-2.5 text-left"
          aria-label="Back to the opening frame"
        >
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[15px] tracking-[0.14em] text-paper">AVT</span>
            <span className="mt-1 font-mono text-[13px] text-muted">Routledge 2025</span>
          </span>
        </button>

        <span aria-hidden className="hidden h-7 w-px bg-line/70 lg:block" />

        <p
          className="hidden shrink-0 font-mono text-[14px] tabular-nums text-paper/90 sm:block"
          title="Scroll position, shown as a cue timecode"
        >
          <span className="text-muted">TC</span> <span ref={timeRef}>00:00:00,000</span>
        </p>

        <p className="hidden min-w-0 truncate font-mono text-[13px] tracking-[0.08em] text-muted 2xl:block">
          {presenters}
        </p>

        <p className="ml-auto hidden truncate font-mono text-[13px] text-muted md:block">
          <span className={cn('mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle', qcDot[active.qc])} aria-hidden />
          {active.index} · {active.rail}
        </p>

        <p className="ml-auto hidden font-mono text-[13px] tabular-nums text-muted sm:block md:ml-0">
          <span ref={percentRef}>00%</span>
        </p>

        <button
          type="button"
          onClick={() => setMotionEnabled(!motion)}
          aria-pressed={motion}
          title={motion ? 'Turn scroll animations off' : 'Turn scroll animations on'}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-line/70 bg-paper/5 px-2.5 py-1.5 font-mono text-[13px] tracking-[0.14em] text-muted transition-colors hover:text-paper"
        >
          <span
            className={cn('h-1.5 w-1.5 rounded-full', motion ? 'bg-mint shadow-[0_0_6px_rgba(52,211,153,0.8)]' : 'bg-paper/30')}
            aria-hidden
          />
          <span className="hidden sm:inline">MOTION</span>
          {motion ? 'ON' : 'OFF'}
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === 'light'}
          title={theme === 'light' ? 'Switch to the dark theme' : 'Switch to the light theme'}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-line/70 bg-paper/5 px-2.5 py-1.5 font-mono text-[13px] tracking-[0.14em] text-muted transition-colors hover:text-paper"
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              theme === 'light' ? 'bg-amber shadow-[0_0_6px_rgba(242,180,85,0.8)]' : 'bg-paper/30',
            )}
            aria-hidden
          />
          <span className="hidden lg:inline">THEME</span>
          {theme === 'light' ? 'LIGHT' : 'DARK'}
        </button>

        <span aria-hidden className="hidden h-8 w-px shrink-0 bg-line/70 sm:block" />

        <img
          src="/logos/nav-ump-mark.png"
          alt="Université Mohammed Premier Oujda"
          className="hidden h-11 w-11 shrink-0 object-contain sm:block"
        />

        <div className="absolute inset-x-0 bottom-0 h-px bg-line/70" aria-hidden>
          <div ref={barRef} className="h-px bg-accent shadow-[0_0_8px_rgba(91,140,255,0.9)]" style={{ width: '0%' }} />
        </div>
      </div>
    </header>
  )
}
