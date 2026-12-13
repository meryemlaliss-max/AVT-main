import { useEffect, useRef, useState } from 'react'
import { acronyms, concepts, platforms } from '@/data/glossary'
import { references } from '@/data/references'
import { cn } from '@/lib/utils'

type PanelId = 'glossary' | 'references'

const panelTitles: Record<PanelId, { title: string; sub: string }> = {
  glossary: {
    title: 'Glossary',
    sub: 'Every acronym, concept and platform named in the chapter, with the definition it carries in practice.',
  },
  references: { title: 'References', sub: 'The book and the studies, style guides and platforms it draws on.' },
}

function GlossaryIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 3.5h9.5A2.5 2.5 0 0 1 16 6v10.5H6A2 2 0 0 1 4 14.5v-11Z" />
      <path d="M7 7h5M7 10h5M7 13h3" />
    </svg>
  )
}

function ReferencesIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4.5h5.5A2.5 2.5 0 0 1 11 7v8.5a2 2 0 0 0-2-2H3v-9ZM17 4.5h-5.5A2.5 2.5 0 0 0 9 7v8.5a2 2 0 0 1 2-2h6v-9Z" />
    </svg>
  )
}

function GroupHeading({ children, count }: { children: string; count: number }) {
  return (
    <h3 className="mt-4 mb-2 flex items-baseline gap-2 border-b border-line/40 pb-1.5 font-mono text-[12px] uppercase tracking-[0.16em] text-accent first:mt-0">
      {children}
      <span className="text-muted/60">{count}</span>
    </h3>
  )
}

export function ReaderPanels() {
  const [panel, setPanel] = useState<PanelId | null>(null)
  const [shown, setShown] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!panel) return
    const frame = requestAnimationFrame(() => setShown(true))
    closeRef.current?.focus()
    return () => cancelAnimationFrame(frame)
  }, [panel])

  useEffect(() => {
    if (!panel) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // The hero's Glossary button and any old #glossary / #references anchor now
  // open the matching panel instead of scrolling to a removed section.
  useEffect(() => {
    const openFromHash = (hash: string) => {
      if (hash !== 'glossary' && hash !== 'references') return false
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
      setPanel(hash)
      return true
    }

    const sync = () => openFromHash(window.location.hash.replace('#', ''))
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.('a[href="#glossary"], a[href="#references"]')
      const hash = anchor?.getAttribute('href')?.replace('#', '') ?? ''
      if (openFromHash(hash)) event.preventDefault()
    }

    sync()
    window.addEventListener('hashchange', sync)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const open = (id: PanelId, event: React.MouseEvent<HTMLButtonElement>) => {
    if (panel === id) {
      close()
      return
    }
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    lastTrigger.current = event.currentTarget
    setPanel(id)
  }

  function close() {
    setShown(false)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setPanel(null)
      lastTrigger.current?.focus()
    }, 240)
  }

  return (
    <>
      <div className="mb-2 flex justify-center gap-2 xl:fixed xl:bottom-6 xl:right-6 xl:z-[70] xl:mb-0 xl:justify-start" role="group" aria-label="Reader panels">
        <button
          type="button"
          onClick={(event) => open('references', event)}
          aria-expanded={panel === 'references'}
          aria-controls="reader-panel"
          className={cn(
            'liquid-glass flex h-9 items-center gap-1.5 rounded-full px-2.5 font-mono text-[11.5px] tracking-[0.1em] text-paper transition-transform hover:-translate-y-0.5',
            panel === 'references' && 'ring-1 ring-accent/60',
          )}
        >
          <ReferencesIcon />
          REFERENCES
        </button>
        <button
          type="button"
          onClick={(event) => open('glossary', event)}
          aria-expanded={panel === 'glossary'}
          aria-controls="reader-panel"
          className={cn(
            'liquid-glass flex h-9 items-center gap-1.5 rounded-full px-2.5 font-mono text-[11.5px] tracking-[0.1em] text-paper transition-transform hover:-translate-y-0.5',
            panel === 'glossary' && 'ring-1 ring-accent/60',
          )}
        >
          <GlossaryIcon />
          GLOSSARY
        </button>
      </div>

      {panel && (
        <div
          className={cn(
            'fixed inset-0 z-[60] flex items-end justify-center bg-ink/55 p-3 backdrop-blur-sm transition-opacity duration-[240ms] motion-reduce:transition-none sm:items-center sm:p-6',
            shown ? 'opacity-100' : 'opacity-0',
          )}
          onClick={close}
        >
          <div
            id="reader-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-panel-title"
            onClick={(event) => event.stopPropagation()}
            className={cn(
              'liquid-glass liquid-glass--panel flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl transition-[opacity,transform] duration-[240ms] ease-out motion-reduce:transition-none',
              shown ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-[0.97] opacity-0',
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line/50 px-5 py-4">
              <div>
                <h2 id="reader-panel-title" className="text-[22px] font-semibold tracking-tight text-paper">
                  {panelTitles[panel].title}
                </h2>
                <p className="mt-0.5 text-[14px] leading-snug text-muted">{panelTitles[panel].sub}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={`Close ${panelTitles[panel].title}`}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line/70 bg-paper/5 text-muted transition-colors hover:text-paper"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="m5 5 10 10M15 5 5 15" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 py-4">
              {panel === 'glossary' ? (
                <div>
                  <GroupHeading count={acronyms.length}>Acronyms</GroupHeading>
                  <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {acronyms.map((entry) => (
                      <div key={entry.term} className="border-b border-line/40 pb-2.5">
                        <dt className="text-[13.5px] font-semibold text-paper">
                          <span className="font-mono uppercase tracking-[0.1em] text-accent">{entry.term}</span>
                          <span className="text-paper/70"> · {entry.name}</span>
                        </dt>
                        <dd className="mt-1 text-[13.5px] leading-snug text-paper/75">{entry.definition}</dd>
                      </div>
                    ))}
                  </dl>

                  <GroupHeading count={concepts.length}>Concepts</GroupHeading>
                  <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {concepts.map((entry) => (
                      <div key={entry.term} className="border-b border-line/40 pb-2.5">
                        <dt className="text-[13.5px] font-semibold text-paper">{entry.term}</dt>
                        <dd className="mt-1 text-[13.5px] leading-snug text-paper/75">{entry.definition}</dd>
                      </div>
                    ))}
                  </dl>

                  <GroupHeading count={platforms.length}>Platforms</GroupHeading>
                  <dl className="space-y-3">
                    {platforms.map((entry) => (
                      <div key={entry.name} className="border-b border-line/40 pb-2.5 last:border-0">
                        <dt className="text-[13.5px] font-semibold text-paper">{entry.name}</dt>
                        <dd className="mt-0.5 font-mono text-[11.5px] text-muted">{entry.architecture}</dd>
                        <dd className="mt-1 text-[13.5px] leading-snug text-paper/75">{entry.role}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : (
                <div>
                  <ol className="space-y-3">
                    {references.map((reference, index) => (
                      <li key={reference.id} className="grid grid-cols-[1.6rem_1fr] gap-2 border-b border-line/40 pb-2.5 last:border-0">
                        <span className="font-mono text-[11px] text-muted/60">{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <p className="text-[14px] leading-snug text-paper/80">
                            <span className="font-semibold text-paper">{reference.authors}</span> ({reference.year}).{' '}
                            <span className="italic">{reference.title}</span>. {reference.source}.
                          </p>
                          <a
                            href={reference.href}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 inline-block font-mono text-[11.5px] text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                          >
                            {reference.linkLabel}
                          </a>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 max-w-[66ch] text-[13.5px] leading-relaxed text-paper/55">
                    Quotations, figures and subtitle examples are reproduced from the attached chapter summary. The
                    five-modality ring shows equal shares because the source reports an even distribution without
                    per-modality counts; the waveform is a schematic, not a measurement.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
