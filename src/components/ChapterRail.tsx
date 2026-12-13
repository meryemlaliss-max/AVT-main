import { useEffect, useRef, useState } from 'react'
import { qcWord, sections, type QcStatus } from '@/data/sections'
import { scrollToId } from '@/lib/smooth-scroll'
import { cn } from '@/lib/utils'

const qcDot: Record<QcStatus, string> = {
  pass: 'bg-pass',
  warn: 'bg-amber',
  fail: 'bg-fail',
}

export function ChapterRail({ activeId }: { activeId: string }) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const focusOpened = useRef(false)

  const keepOpen = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setOpen(true)
  }

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 260)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  return (
    <>
      <div
        aria-hidden
        className="fixed right-0 top-1/4 z-40 hidden h-1/2 w-3 [@media(hover:hover)]:block"
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleClose}
      />

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="chapter-panel"
        aria-label={open ? 'Close chapters' : 'Open chapters'}
        onClick={() => {
          // A pointer click focuses the trigger first; do not treat that
          // focus as a second toggle. The next click toggles closed.
          if (focusOpened.current) {
            focusOpened.current = false
            return
          }
          setOpen((value) => !value)
        }}
        onFocus={() => {
          focusOpened.current = true
          keepOpen()
        }}
        onBlur={(event) => {
          if (!panelRef.current?.contains(event.relatedTarget as Node | null)) scheduleClose()
        }}
        onMouseEnter={keepOpen}
        className="fixed right-0 top-1/2 z-40 flex h-24 w-6 -translate-y-1/2 items-center justify-center rounded-l-lg border border-r-0 border-line/60 bg-panel/90 font-mono text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur transition-colors hover:text-paper"
      >
        <span className="[writing-mode:vertical-rl] rotate-180">Chapters</span>
      </button>

      <nav
        id="chapter-panel"
        aria-label="Chapters"
        inert={!open}
        ref={panelRef}
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleClose}
        onFocus={keepOpen}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) scheduleClose()
        }}
        className={cn(
          'fixed top-1/2 z-40 w-[15.5rem] max-h-[calc(100vh-7rem)] -translate-y-1/2 overflow-y-auto rounded-2xl transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none',
          'glass',
          open ? 'right-12' : 'right-3',
          open ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-[calc(100%+1rem)] opacity-0',
        )}
      >
        <p className="px-3 pt-3 pb-1.5 font-mono text-[12px] uppercase tracking-[0.18em] text-muted/70">chapters</p>
        {sections.map((section) => {
          const active = section.id === activeId
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                scrollToId(section.id)
                setOpen(false)
              }}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'group flex w-full items-center justify-end gap-2.5 px-3 py-1.5 text-right transition-colors',
                active ? 'bg-paper/[0.07] text-paper' : 'text-muted/75 hover:bg-paper/[0.04] hover:text-paper',
              )}
            >
              <span className="font-mono text-[13px] tabular-nums">{section.index}</span>
              <span className="max-w-[10rem] truncate text-[14px] tracking-tight">{section.rail}</span>
              <span
                aria-hidden
                className={cn(
                  'h-1.5 w-1.5 shrink-0 rounded-full',
                  active ? qcDot[section.qc] : 'bg-paper/25 group-hover:bg-paper/45',
                )}
              />
            </button>
          )
        })}
        <p className="px-3 pt-2 pb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-muted/60">
          {qcWord[sections.find((section) => section.id === activeId)?.qc ?? 'pass']}
        </p>
      </nav>
    </>
  )
}
