import { useRef, useState, type ReactNode } from 'react'
import { tools, type ToolId } from '@/data/tools'
import { ToolMockup } from '@/components/ToolMockups'
import { cn } from '@/lib/utils'

const icons: Record<ToolId, ReactNode> = {
  ooona: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M3 12h18M8 16v3m8-3v3M7 21h10" />
      <path d="M7.5 9.5h9" />
    </svg>
  ),
  zoodubs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
    </svg>
  ),
  stellar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M4 14v-3a8 8 0 0 1 16 0v3" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M12 8v5" />
    </svg>
  ),
  tradilex: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M3 6.5 12 3l9 3.5-9 3.5-9-3.5Z" />
      <path d="M7 8.5V14c0 1.5 2.2 2.8 5 2.8s5-1.3 5-2.8V8.5M21 6.5V12" />
    </svg>
  ),
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-mint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" />
    </svg>
  )
}

export function AvtTools() {
  const [active, setActive] = useState<ToolId>('ooona')
  const [ooonaView, setOoonaView] = useState<'editor' | 'review'>('editor')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeIndex = tools.findIndex((tool) => tool.id === active)
  const tool = tools[activeIndex]
  const review = tool.id === 'ooona' && ooonaView === 'review'

  const move = (index: number) => {
    const next = (index + tools.length) % tools.length
    setActive(tools[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="AVT tools"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line/60 bg-paper/[0.03] p-1 sm:grid-cols-4"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            move(activeIndex + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            move(activeIndex - 1)
          } else if (event.key === 'Home') {
            event.preventDefault()
            move(0)
          } else if (event.key === 'End') {
            event.preventDefault()
            move(tools.length - 1)
          }
        }}
      >
        {tools.map((item, index) => {
          const selected = item.id === active
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`tool-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="tool-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(item.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors',
                selected
                  ? 'bg-paper/[0.09] text-paper ring-1 ring-inset ring-accent/40'
                  : 'text-muted hover:bg-paper/[0.05] hover:text-paper',
              )}
            >
              <span className={cn('shrink-0', selected ? 'text-accent' : 'text-muted')}>{icons[item.id]}</span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-semibold leading-tight tracking-tight sm:text-[14.5px]">
                  {item.label}
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase leading-tight tracking-[0.08em] text-muted sm:text-[10.5px]">
                  {item.modality}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div
        id="tool-panel"
        role="tabpanel"
        aria-labelledby={`tool-tab-${tool.id}`}
        tabIndex={0}
        className="mt-3 grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"
      >
        <div key={`${tool.id}-${review ? 'review' : 'editor'}`} className="panel flex h-full flex-col p-4 motion-safe:animate-cue">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
            <span className="text-muted">{tool.pages}</span>
            {tool.id === 'ooona' && (
              <div
                role="group"
                aria-label="OOONA view"
                className="flex items-center gap-1 rounded-full border border-accent/30 bg-paper/[0.04] p-[3px] pr-1"
              >
                <span className="pl-2 pr-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">View</span>
                {([
                  { id: 'editor', label: 'Editor' },
                  { id: 'review', label: 'Review Pro' },
                ] as const).map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={ooonaView === view.id}
                    onClick={() => setOoonaView(view.id)}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11.5px] font-semibold tracking-[0.03em] transition-colors',
                      ooonaView === view.id
                        ? 'bg-accent/20 text-accent ring-1 ring-inset ring-accent/40'
                        : 'text-muted hover:text-paper',
                    )}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            )}
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] uppercase tracking-[0.14em] text-accent ring-1 ring-inset ring-accent/25">
              {review ? 'Review and quality check' : tool.category}
            </span>
          </div>

          <h3 className="mt-3 text-[clamp(1.2rem,1.6vw,1.45rem)] font-semibold leading-tight tracking-tight">
            {review ? 'Compare versions, then catch the small errors.' : tool.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            {review ? 'Review Pro · OOONA' : tool.maker}
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-paper/70">
            {review
              ? 'Review Pro lets translators and reviewers compare different versions of the same subtitle file.'
              : tool.description}
          </p>

          <ul className="mt-3 space-y-1.5 border-t border-line/60 pt-2.5">
            {review ? (
              <>
                {[
                  {
                    name: 'Version comparison',
                    text: 'The reviewer sees the source line, the translation and the revised subtitle together.',
                  },
                  {
                    name: 'Automatic quality check',
                    text: 'The software scans the file and flags possible mistakes, such as empty subtitles and punctuation errors.',
                  },
                ].map((feature) => (
                  <li key={feature.name} className="flex gap-2 text-[13.5px] leading-snug text-paper/80">
                    <Check />
                    <span>
                      <span className="font-semibold text-paper">{feature.name}.</span> {feature.text}
                    </span>
                  </li>
                ))}
              </>
            ) : (
              tool.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-[13.5px] leading-snug text-paper/80">
                  <Check />
                  {feature}
                </li>
              ))
            )}
          </ul>

          <div className="mt-auto pt-3">
            <div className="rounded-xl border border-amber/25 bg-amber/[0.06] px-3 py-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber">Teaching</p>
              <p className="mt-1 text-[13.5px] leading-snug text-paper/80">
                {review
                  ? 'Students compare their draft with a peer and justify each change in the review pass.'
                  : tool.teaching}
              </p>
            </div>
          </div>
        </div>

        <div key={`${tool.id}-${review ? 'review' : 'editor'}-mock`} className="min-w-0 motion-safe:animate-cue">
          <ToolMockup id={tool.id} variant={review ? 'review' : 'editor'} />
        </div>
      </div>
    </div>
  )
}
