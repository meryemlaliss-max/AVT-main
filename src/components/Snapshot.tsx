import type { ReactNode } from 'react'
import { qcWord, sections } from '@/data/sections'

type Dimension = {
  label: string
  icon: ReactNode
  baseline: string
  reality: string
}

const iconClass = 'h-[1.05em] w-[1.05em] shrink-0'

const dimensions: Dimension[] = [
  {
    label: 'Multimodal context',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
        <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
    ),
    baseline: 'Text-only models translate without seeing the scene.',
    reality: 'Multimodal models read frames, gesture and on-screen text.',
  },
  {
    label: 'Timecodes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 1.8" />
      </svg>
    ),
    baseline: 'Chatbots stripped timecodes and returned paragraphs.',
    reality: 'Pipelines parse the file, check CPL and CPS, then refine.',
  },
  {
    label: 'Automatic dubbing',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
        <path d="M3 12h1.5M7 8v8M10.5 5v14M14 8.5v7M17.5 10.5v3M21 12h.5" />
      </svg>
    ),
    baseline: 'AI voices arrived as finished, uneditable audio.',
    reality: 'Synthetic voice sits inside an editable timeline.',
  },
  {
    label: 'Cloud platforms',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
        <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.3 9.2 3.9 3.9 0 0 1 17 18H7Z" />
      </svg>
    ),
    baseline: 'Single-language views, manual AI setup.',
    reality: 'Multilingual QC, apply-to-all, orchestrated engines.',
  },
  {
    label: 'Pedagogy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
        <circle cx="7" cy="12" r="3.2" />
        <circle cx="17" cy="12" r="3.2" />
        <path d="M10.2 12h3.6M4 9.5 2.5 8.8M20 9.5l1.5-.7" />
      </svg>
    ),
    baseline: 'Manual spotting and basic MT post-editing.',
    reality: 'Prompt design, pipeline supervision, metric evaluation.',
  },
]

const dubbingSteps = [
  { n: '01', title: 'Source video', text: 'Programme enters the cloud suite.', tag: 'AUTO' },
  { n: '02', title: 'ASR and NMT', text: 'Speech becomes a translated draft.', tag: 'AUTO' },
  { n: '03', title: 'Editorial timeline', text: 'A human adjusts timing and tone.', tag: 'HUMAN' },
  { n: '04', title: 'Voice and lip-sync', text: 'The performance is rendered.', tag: 'AUTO' },
]

const pipelineSteps = [
  { title: 'Ingest', text: 'Keeps the file structure' },
  { title: 'Translate', text: 'Uses scene context' },
  { title: 'Critique', text: 'Checks CPL and CPS' },
  { title: 'Refine', text: 'Rewrites what fails' },
]

const meta = sections.find((section) => section.id === 'snapshot')!

export function Snapshot() {
  return (
    <section
      id="snapshot"
      aria-labelledby="snapshot-title"
      className="scroll-mt-20 px-4 pb-4 sm:px-6 xl:px-8"
    >
      <div className="section-card section-card--lift mx-auto flex w-full max-w-[1320px] flex-col px-5 py-[clamp(1rem,2.4vh,1.75rem)] sm:px-8 lg:min-h-[calc(100dvh-5.5rem)] lg:justify-center lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px]">
          <span className="rounded-full bg-paper/5 px-3 py-1 text-[12.5px] tracking-[0.16em] text-accent ring-1 ring-inset ring-line/60">
            CUE {meta.index}
          </span>
          <span className="tabular-nums text-muted">
            {meta.start} --&gt; {meta.end}
          </span>
          <span className="ml-auto flex items-center gap-2 rounded-full bg-paper/[0.04] px-3 py-1 text-[12.5px] tracking-[0.14em] text-muted ring-1 ring-inset ring-line/60">
            <span className="h-1.5 w-1.5 rounded-full bg-pass shadow-[0_0_8px_rgba(52,211,153,0.75)]" aria-hidden />
            {qcWord[meta.qc]}
          </span>
        </div>

        <div className="mt-[clamp(0.75rem,1.8vh,1.4rem)] border-t border-line/60 pt-[clamp(0.6rem,1.5vh,1.1rem)]">
          <h2
            id="snapshot-title"
            className="silver max-w-[26ch] text-[clamp(1.7rem,4.6vh,2.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em]"
          >
            The chapter is a snapshot. The industry kept moving.
          </h2>
          <p className="mt-[clamp(0.35rem,0.9vh,0.7rem)] max-w-[70ch] text-[clamp(0.85rem,1.85vh,1.15rem)] leading-snug text-paper/70">
            Five constraints described in 2023 and 2024 have partial answers by 2026.
          </p>
        </div>

        <div className="mt-[clamp(0.75rem,1.8vh,1.5rem)] grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[clamp(0.6rem,1.2vh,0.9rem)] lg:grid-cols-[1.45fr_1fr] lg:items-stretch">
          <div className="panel flex min-w-0 flex-col overflow-hidden">
            <div className="hidden grid-cols-[1.05fr_1.3fr_1.35fr] gap-3 border-b border-line/60 px-[clamp(0.7rem,1.2vw,1.15rem)] py-[clamp(0.5rem,1.1vh,0.75rem)] font-mono text-[clamp(0.55rem,1.1vh,0.68rem)] uppercase tracking-[0.16em] text-muted md:grid">
              <span>Dimension</span>
              <span>2025 baseline</span>
              <span className="text-accent/90">2026 reality</span>
            </div>
            <ul className="flex flex-1 flex-col divide-y divide-line/50">
              {dimensions.map((row) => (
                <li
                  key={row.label}
                  className="flex flex-1 flex-col gap-2 px-[clamp(0.7rem,1.2vw,1.15rem)] py-[clamp(0.45rem,1.2vh,0.85rem)] md:grid md:grid-cols-[1.05fr_1.3fr_1.35fr] md:items-center md:gap-3"
                >
                  <span className="flex items-center gap-2 text-[clamp(0.8rem,1.5vh,0.95rem)] font-semibold leading-tight tracking-tight text-paper">
                    <span className="text-accent">{row.icon}</span>
                    {row.label}
                  </span>
                  <span className="hidden text-[clamp(0.74rem,1.4vh,0.88rem)] leading-snug text-paper/55 md:block">
                    {row.baseline}
                  </span>
                  <span className="hidden text-[clamp(0.74rem,1.4vh,0.88rem)] leading-snug text-paper/85 md:block">
                    {row.reality}
                  </span>
                  <div className="grid grid-cols-2 gap-2 md:hidden">
                    <p className="text-[13px] leading-snug text-paper/55">
                      <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
                        2025 baseline
                      </span>
                      {row.baseline}
                    </p>
                    <p className="text-[13px] leading-snug text-paper/85">
                      <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-accent/80">
                        2026 reality
                      </span>
                      {row.reality}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(0.6rem,1.2vh,0.9rem)]">
            <div className="panel flex flex-1 flex-col justify-center px-[clamp(0.85rem,1.4vw,1.25rem)] py-[clamp(0.7rem,1.6vh,1.1rem)]">
              <p className="flex items-center gap-2 font-mono text-[clamp(0.55rem,1.15vh,0.7rem)] uppercase tracking-[0.16em] text-muted">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-accent" fill="currentColor" aria-hidden="true">
                  <path d="M9.4 5.6 6.2 8.8c-1 1-1 2.4 0 3.4l3.2 3.2 1.3-1.3-2.7-2.7c-.3-.3-.3-.8 0-1.1l2.7-2.7-1.3-1.3Zm5.2 0-1.3 1.3 2.7 2.7c.3.3.3.8 0 1.1l-2.7 2.7 1.3 1.3 3.2-3.2c1-1 1-2.4 0-3.4l-3.2-3.2Z" />
                </svg>
                Case study <span className="text-muted/60">·</span> November 2026
              </p>
              <h3 className="mt-[clamp(0.3rem,0.8vh,0.6rem)] text-[clamp(1.15rem,2.5vh,1.75rem)] font-semibold leading-tight tracking-tight">
                RTÉ and Yella Umbrella
              </h3>
              <p className="mt-[clamp(0.3rem,0.8vh,0.55rem)] text-[clamp(0.78rem,1.5vh,0.95rem)] leading-snug text-paper/60">
                Automation handles ingest, stem separation and final mixing.
              </p>
              <p className="mt-1 text-[clamp(0.78rem,1.5vh,0.95rem)] leading-snug text-paper/60">
                Describers keep authorship, scripting and quality control.
              </p>
            </div>

            <div className="panel px-[clamp(0.85rem,1.4vw,1.25rem)] py-[clamp(0.7rem,1.5vh,1rem)]">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[clamp(0.55rem,1.15vh,0.7rem)] uppercase tracking-[0.16em] text-muted">
                  AI dubbing workflow
                </p>
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4" />
                </svg>
              </div>
              <ol className="mt-[clamp(0.4rem,0.9vh,0.6rem)] space-y-[clamp(0.25rem,0.6vh,0.4rem)]">
                {dubbingSteps.map((step) => {
                  const human = step.tag === 'HUMAN'
                  return (
                    <li
                      key={step.n}
                      className="flex items-center gap-2 rounded-md border border-line/50 bg-paper/[0.03] px-2 py-[clamp(0.22rem,0.55vh,0.4rem)]"
                    >
                      <span className="font-mono text-[clamp(0.58rem,1.15vh,0.7rem)] tabular-nums text-accent">{step.n}</span>
                      <span className="shrink-0 text-[clamp(0.72rem,1.35vh,0.84rem)] font-semibold tracking-tight">
                        {step.title}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[clamp(0.66rem,1.25vh,0.78rem)] text-paper/50">
                        {step.text}
                      </span>
                      <span
                        className={
                          human
                            ? 'shrink-0 rounded-sm bg-paper px-1.5 py-0.5 font-mono text-[clamp(0.52rem,1.05vh,0.64rem)] tracking-[0.06em] text-ink'
                            : 'shrink-0 rounded-sm border border-line/70 px-1.5 py-0.5 font-mono text-[clamp(0.52rem,1.05vh,0.64rem)] tracking-[0.06em] text-muted'
                        }
                      >
                        {step.tag}
                      </span>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>

        <div className="panel mt-[clamp(0.6rem,1.2vh,0.9rem)] flex flex-wrap items-center gap-x-3 gap-y-2 px-[clamp(0.7rem,1.2vw,1.15rem)] py-[clamp(0.5rem,1.2vh,0.85rem)]">
          <p className="shrink-0 font-mono text-[clamp(0.55rem,1.15vh,0.7rem)] uppercase tracking-[0.16em] text-muted">
            Multi-agent subtitling pipeline
          </p>
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1.5">
            {pipelineSteps.map((step, index) => (
              <div key={step.title} className="flex min-w-0 items-center gap-1.5">
                <div className="min-w-0 rounded-md border border-line/60 bg-paper/[0.03] px-2 py-[clamp(0.22rem,0.5vh,0.35rem)]">
                  <p className="text-[clamp(0.68rem,1.25vh,0.8rem)] font-semibold leading-tight tracking-tight">
                    {step.title}
                  </p>
                  <p className="truncate text-[clamp(0.58rem,1.1vh,0.7rem)] leading-tight text-paper/50">{step.text}</p>
                </div>
                {index < pipelineSteps.length - 1 && (
                  <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0 text-paper/30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 8h9M9 4.5 12.5 8 9 11.5" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-md border border-pass/40 bg-pass/10 px-2 py-1 font-mono text-[clamp(0.56rem,1.15vh,0.7rem)] uppercase tracking-[0.1em] text-pass">
            <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m4 10.5 4 4 8-9" />
            </svg>
            Validated .srt / .vtt
          </span>
        </div>
      </div>
    </section>
  )
}
