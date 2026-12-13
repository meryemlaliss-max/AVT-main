import { useRef, useState } from 'react'
import { Disclosure } from '@/components/Disclosure'
import { MacroTable } from '@/components/MacroTable'
import { comparisonRows } from '@/data/comparison'
import { cn } from '@/lib/utils'

const failures = [
  {
    n: '01',
    title: 'Timecode loss',
    line: 'Bard and Copilot deleted every timecode.',
    detail:
      'Both returned unsegmented prose with no start or end frame, destroying the temporal map of the source file.',
    mark: '00:01:12,400 → 00:01:15,200',
  },
  {
    n: '02',
    title: 'Hallucination',
    line: 'ChatGPT invented a line that was never spoken.',
    detail:
      'It kept the timecodes but added a second line, inflating the event to 104 characters at 37.1 CPS, well past the 15-20 CPS band.',
    mark: '“Pero es una visión basada en algo más que simple imaginación.”',
  },
  {
    n: '03',
    title: 'Multimodal blindness',
    line: 'No engine saw the frame or measured density.',
    detail:
      'No tool detected shot cuts, checked character density against duration, or segmented lines syntactically.',
    mark: 'shot cuts · CPS / CPL · line segmentation',
  },
]

const returns = [
  {
    engine: 'ChatGPT',
    result: 'Kept numbering and timecodes',
    note: 'Added one invented line',
    tone: 'text-coral',
  },
  {
    engine: 'Bard / Copilot',
    result: 'Returned unsegmented prose',
    note: 'Timecodes removed',
    tone: 'text-coral',
  },
  {
    engine: 'All three',
    result: 'Plausible Spanish',
    note: 'CPL and CPS never checked',
    tone: 'text-amber',
  },
]

const steps = ['The ask', 'The return', 'The gap']

export function LlmCue() {
  const [step, setStep] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (index: number) => {
    const next = (index + steps.length) % steps.length
    setStep(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="From the prompt to the gap"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line/60 bg-paper/[0.03] p-1.5"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            select(step + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            select(step - 1)
          } else if (event.key === 'Home') {
            event.preventDefault()
            select(0)
          } else if (event.key === 'End') {
            event.preventDefault()
            select(steps.length - 1)
          }
        }}
      >
        {steps.map((label, index) => {
          const selected = index === step
          return (
            <button
              key={label}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`llm-tab-${index}`}
              aria-selected={selected}
              aria-controls="llm-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setStep(index)}
              className={cn(
                'flex items-center justify-center gap-2 rounded-xl px-2 py-2 transition-colors',
                selected ? 'bg-paper/[0.09] text-paper ring-1 ring-inset ring-accent/40' : 'text-muted hover:bg-paper/[0.05] hover:text-paper',
              )}
            >
              <span className={cn('font-mono text-[11.5px] tabular-nums', selected ? 'text-accent' : 'text-muted/70')}>
                0{index + 1}
              </span>
              <span className="text-[14px] font-semibold tracking-tight">{label}</span>
            </button>
          )
        })}
      </div>

      <div
        id="llm-panel"
        role="tabpanel"
        aria-labelledby={`llm-tab-${step}`}
        tabIndex={0}
        className="mt-3 min-h-[18rem]"
      >
        <div key={step} className="motion-safe:animate-cue">
          {step === 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="panel p-4">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">The instruction</p>
                <blockquote className="mt-3 border-l-2 border-accent/60 pl-3.5 text-[17px] leading-relaxed text-paper/85">
                  “Translate this subtitle file into Spanish. Keep numbering, timecodes and line breaks.”
                </blockquote>
                <p className="mt-3 border-t border-line/60 pt-2.5 font-mono text-[12px] text-muted">
                  The same instruction went to every engine.
                </p>
              </div>
              <div className="panel p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">The English template</p>
                  <span className="font-mono text-[12px] text-amber">2.8 s · 22.5 CPS</span>
                </div>
                <p className="mt-3 font-mono text-[12.5px] tabular-nums text-paper/70">
                  12 <span className="text-muted">00:01:12,400 --&gt; 00:01:15,200</span>
                </p>
                <p className="mt-1 border-l-2 border-line/70 pl-3.5 text-[17px] leading-relaxed text-paper/85">
                  I cannot shake the feeling that
                  <br />
                  something terrible is approaching.
                </p>
                <p className="mt-3 border-t border-line/60 pt-2.5 font-mono text-[12px] text-muted">
                  Only the language was supposed to change.
                </p>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-3 md:grid-cols-3">
              {returns.map((row) => (
                <div key={row.engine} className="panel flex flex-col p-4">
                  <p className="text-[16px] font-semibold tracking-tight">{row.engine}</p>
                  <p className="mt-2 text-[15px] leading-snug text-paper/70">{row.result}</p>
                  <p className={`mt-auto border-t border-line/60 pt-2 font-mono text-[12px] ${row.tone}`}>{row.note}</p>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-coral">Where it falls short</p>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">three failures</span>
              </div>
              <div className="mt-2 grid gap-3 md:grid-cols-3">
                {failures.map((failure) => (
                  <article key={failure.n} className="panel flex flex-col p-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11.5px] text-coral">{failure.n}</span>
                      <h3 className="text-[16px] font-semibold tracking-tight">{failure.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-snug text-paper/70">{failure.line}</p>
                    <p className="mt-2 truncate font-mono text-[11px] text-muted" title={failure.mark}>
                      {failure.mark}
                    </p>
                    <Disclosure label="What went wrong" className="mt-auto pt-2">
                      <p>{failure.detail}</p>
                    </Disclosure>
                  </article>
                ))}
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
                <p className="rounded-xl border border-amber/30 bg-amber/[0.07] px-4 py-2.5 text-[14.5px] leading-snug text-amber">
                  LLM output needs human post-editing.
                </p>
                <Disclosure label="Compare 2023 with 2026" className="sm:max-w-[18rem]">
                  <MacroTable rows={comparisonRows} />
                  <p>
                    The left column paraphrases the book’s 2023-24 evaluation; the right column reflects the document’s
                    2026 reality check.
                  </p>
                </Disclosure>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
