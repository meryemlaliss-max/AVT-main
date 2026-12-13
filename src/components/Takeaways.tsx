import { useState } from 'react'
import { qcWord, sections } from '@/data/sections'
import { cn } from '@/lib/utils'

type Takeaway = {
  n: string
  title: string
  explanation: string
  reference: string
}

const takeaways: Takeaway[] = [
  {
    n: '01',
    title: 'The image is part of the meaning.',
    explanation:
      'A text-only model translates words alone. It can contradict a gesture, an on-screen sign or a speaker it cannot see. The image carries meaning, so the subtitler reads it.',
    reference: 'Chapter 4, pp. 182-183, 201',
  },
  {
    n: '02',
    title: 'Timing is a constraint, not a detail.',
    explanation:
      'An event has a fixed window on screen, and reading speed limits how many characters fit. A translation that ignores timecodes and character limits stays a draft. Condensation is part of the task.',
    reference: 'Chapter 4, p. 183',
  },
  {
    n: '03',
    title: 'A file that cannot be imported is not a subtitle.',
    explanation:
      'Subtitle software needs event numbers, timecodes and line breaks. A chatbot that returns prose gives back a paragraph, not a file. Every event must then be re-spotted by hand.',
    reference: 'Chapter 4, pp. 183, 186-187',
  },
  {
    n: '04',
    title: 'AI drafts; a human decides.',
    explanation:
      'A model can produce a first version fast. A subtitler then checks meaning, line breaks, reading speed and register, and decides what the audience reads.',
    reference: 'Chapter 4, p. 183',
  },
  {
    n: '05',
    title: 'Automation absorbs preparation, not judgement.',
    explanation:
      'Speech recognition and machine translation remove much of the typing. They do not decide what a line means or how it should sound. Preparation shrinks; editorial judgement stays human.',
    reference: 'Chapter 4, pp. 203-204',
  },
]

const meta = sections.find((section) => section.id === 'conclusion')!

export function Takeaways() {
  const [active, setActive] = useState(0)
  const last = takeaways.length - 1
  const current = takeaways[active]

  return (
    <section
      id="conclusion"
      aria-labelledby="conclusion-title"
      className="scroll-mt-28 px-4 pb-4 sm:px-6 xl:px-8"
    >
      <div className="section-card mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[14px]">
          <span className="rounded-full bg-paper/5 px-3 py-1 text-[13px] tracking-[0.16em] text-accent ring-1 ring-inset ring-line/60">
            CUE {meta.index}
          </span>
          <span className="tabular-nums text-muted">
            {meta.start} --&gt; {meta.end}
          </span>
          <span className="ml-auto flex items-center gap-2 rounded-full bg-paper/[0.04] px-3 py-1 text-[13px] tracking-[0.14em] text-muted ring-1 ring-inset ring-line/60">
            <span className="h-1.5 w-1.5 rounded-full bg-pass shadow-[0_0_8px_rgba(52,211,153,0.75)]" aria-hidden />
            {qcWord.pass}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-line/60 pt-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/[0.07] px-3 py-1 font-mono text-[11.5px] uppercase tracking-[0.16em] text-amber">
              <svg viewBox="0 0 20 20" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                <path d="M10 1.5 12.3 7l5.7.5-4.4 3.8 1.4 5.6L10 13.6 5 16.9l1.4-5.6L2 7.5 7.7 7 10 1.5Z" />
              </svg>
              If you remember nothing else
            </span>
            <h2
              id="conclusion-title"
              className="silver mt-3 text-[clamp(2.3rem,4.2vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]"
            >
              Five takeaways
            </h2>
          </div>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Select a takeaway</p>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[0.98fr_1.02fr]">
          <div
            role="tablist"
            aria-label="Five takeaways"
            aria-orientation="vertical"
            className="overflow-hidden rounded-2xl border border-line/60 bg-paper/[0.02]"
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                event.preventDefault()
                setActive((index) => (index + 1) % takeaways.length)
              } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                event.preventDefault()
                setActive((index) => (index - 1 + takeaways.length) % takeaways.length)
              } else if (event.key === 'Home') {
                event.preventDefault()
                setActive(0)
              } else if (event.key === 'End') {
                event.preventDefault()
                setActive(last)
              }
            }}
          >
            {takeaways.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.n}
                  type="button"
                  role="tab"
                  id={`takeaway-tab-${item.n}`}
                  aria-selected={selected}
                  aria-controls="takeaway-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={cn(
                    'flex w-full items-center gap-3 border-b border-line/50 px-3.5 py-2.5 text-left transition-colors last:border-0',
                    selected ? 'bg-paper/[0.07] text-paper' : 'text-paper/65 hover:bg-paper/[0.04] hover:text-paper',
                  )}
                >
                  <span className={cn('font-mono text-[12px] tabular-nums', selected ? 'text-accent' : 'text-muted/70')}>
                    {item.n}
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug tracking-tight">{item.title}</span>
                  <svg
                    viewBox="0 0 20 20"
                    className={cn('h-3.5 w-3.5 shrink-0', selected ? 'text-accent' : 'text-muted/40')}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m7 4 6 6-6 6" />
                  </svg>
                </button>
              )
            })}
          </div>

          <div
            id="takeaway-panel"
            role="tabpanel"
            aria-labelledby={`takeaway-tab-${current.n}`}
            className="panel flex min-h-[16rem] flex-col p-5"
          >
            <div key={current.n} className="flex flex-1 flex-col motion-safe:animate-cue">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[3.25rem] font-semibold leading-none tracking-tight text-accent">
                  {current.n}
                </span>
                <span className="max-w-[18ch] text-right font-mono text-[11.5px] leading-relaxed text-muted">
                  {current.reference}
                </span>
              </div>
              <h3 className="mt-4 text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-tight tracking-tight">
                {current.title}
              </h3>
              <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-paper/70">{current.explanation}</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/60 pt-3">
              <span className="font-mono text-[12px] tabular-nums text-muted">
                {current.n} / {takeaways[last].n}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setActive((index) => Math.max(0, index - 1))}
                  disabled={active === 0}
                  className="flex items-center gap-1 rounded-full border border-line/70 bg-paper/5 px-3 py-1.5 font-mono text-[12px] text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-paper/5"
                >
                  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m13 4-6 6 6 6" />
                  </svg>
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActive((index) => Math.min(last, index + 1))}
                  disabled={active === last}
                  className="flex items-center gap-1 rounded-full border border-line/70 bg-paper/5 px-3 py-1.5 font-mono text-[12px] text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-paper/5"
                >
                  Next
                  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m7 4 6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
