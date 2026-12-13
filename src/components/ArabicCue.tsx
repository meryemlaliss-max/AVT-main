import { useRef, useState } from 'react'
import { Disclosure } from '@/components/Disclosure'
import { CpsBars, CplScale } from '@/components/charts'
import { enArCps, enArExamples, farModel, type ArabicExample } from '@/data/subtitles'
import { cn } from '@/lib/utils'

const tabs = ['Raw vs post-edited', 'Reading metrics'] as const

function ArabicCase({ example }: { example: ArabicExample }) {
  return (
    <article className="panel">
      <header className="border-b border-line/60 px-3.5 py-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[16px] font-semibold tracking-tight">{example.title}</h3>
          <span className="font-mono text-[11.5px] text-muted">{example.duration}</span>
        </div>
        <p className="mt-1 text-[13.5px] leading-snug text-paper/70">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">source </span>“{example.source}”
        </p>
      </header>
      <div className="grid divide-y divide-line/60 md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="p-3">
          <p className="font-mono text-[10.5px] tracking-[0.12em] text-coral">raw LLM · fail</p>
          <p dir="rtl" lang="ar" className="font-arabic mt-2 text-right text-[18px] leading-relaxed text-paper/85">
            {example.raw}
          </p>
          <Disclosure label="Why it fails" className="mt-2">
            <p>{example.rawNote}</p>
          </Disclosure>
        </div>
        <div className="p-3">
          <p className="font-mono text-[10.5px] tracking-[0.12em] text-mint">post-edited · pass</p>
          <p dir="rtl" lang="ar" className="font-arabic mt-2 text-right text-[18px] leading-relaxed text-paper/90">
            {example.edited}
          </p>
          <Disclosure label="What changed" className="mt-2">
            <p>{example.editedNote}</p>
          </Disclosure>
        </div>
      </div>
    </article>
  )
}

export function ArabicCue() {
  const [tab, setTab] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length
    setTab(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        {farModel.map((item) => (
          <div key={item.key} className="panel flex gap-2.5 p-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-amber/30 bg-amber/[0.08] font-mono text-[12px] text-amber">
              {item.key}
            </span>
            <div className="min-w-0">
              <h3 className="text-[14.5px] font-semibold leading-tight tracking-tight">{item.name}</h3>
              <p className="mt-0.5 text-[13px] leading-snug text-paper/65">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 border-l-2 border-amber/60 pl-3 text-[13.5px] leading-relaxed text-muted">
        Al Sawi and Allam (2024) compared human and ChatGPT Arabic subtitles for <em>Birdman</em> through Jan
        Pedersen’s FAR model. A subtitle has to survive all three tests at once.
      </p>

      <div
        role="tablist"
        aria-label="Arabic subtitle evidence"
        className="mt-3 flex gap-1.5 rounded-2xl border border-line/60 bg-paper/[0.03] p-1.5"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            select(tab + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            select(tab - 1)
          } else if (event.key === 'Home') {
            event.preventDefault()
            select(0)
          } else if (event.key === 'End') {
            event.preventDefault()
            select(tabs.length - 1)
          }
        }}
      >
        {tabs.map((label, index) => {
          const selected = index === tab
          return (
            <button
              key={label}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`arabic-tab-${index}`}
              aria-selected={selected}
              aria-controls="arabic-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setTab(index)}
              className={cn(
                'flex-1 rounded-xl px-3 py-1.5 text-[13.5px] font-semibold tracking-tight transition-colors sm:flex-none',
                selected ? 'bg-paper/[0.09] text-paper ring-1 ring-inset ring-accent/40' : 'text-muted hover:bg-paper/[0.05] hover:text-paper',
              )}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div id="arabic-panel" role="tabpanel" aria-labelledby={`arabic-tab-${tab}`} tabIndex={0} className="mt-3">
        <div key={tab} className="motion-safe:animate-cue">
          {tab === 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              {enArExamples.map((example) => (
                <ArabicCase key={example.id} example={example} />
              ))}
            </div>
          )}
          {tab === 1 && (
            <div className="grid gap-3 md:grid-cols-2">
              <CpsBars
                stacked
                data={enArCps}
                caption="The raw output crams 76 characters into 2.5 seconds. The human revision drops filler and lands at 43 characters, 17.2 CPS."
              />
              <CplScale />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
