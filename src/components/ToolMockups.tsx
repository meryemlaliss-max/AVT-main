import type { ReactNode } from 'react'
import type { ToolId } from '@/data/tools'
import { cn } from '@/lib/utils'

function MockFrame({
  app,
  file,
  role,
  children,
}: {
  app: string
  file: string
  role: string
  children: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line/70 bg-ink-2 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between gap-2 border-b border-line/60 bg-panel/60 px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-accent/20 font-mono text-[11px] font-semibold text-accent">
            {app.charAt(0)}
          </span>
          <span className="truncate font-mono text-[11px] text-paper/70">
            {app} <span className="text-muted">· {file}</span>
          </span>
        </div>
        <span className="shrink-0 rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
          {role}
        </span>
      </div>
      {children}
    </div>
  )
}

function PanelLabel({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">{children}</p>
}

function OoonaMock() {
  return (
    <div className="space-y-1 p-2">
      <div className="relative h-[92px] overflow-hidden rounded-lg border border-white/5 bg-[linear-gradient(120deg,#101d33,#1b2b47_55%,#0a1322)] sm:h-[98px]">
        <div className="absolute inset-[7%] rounded border border-dashed border-amber/40" aria-hidden />
        <span className="absolute left-2 top-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[9px] text-white/75">
          SC 04 · TAKE 02
        </span>
        <span className="absolute right-2 top-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-white/75">
          00:00:42,120
        </span>
        <p className="absolute inset-x-6 bottom-2 text-center text-[13px] leading-snug text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
          Te dije que el laboratorio cierra a las seis.
        </p>
        <span className="absolute left-2 top-7 font-mono text-[8px] uppercase tracking-[0.14em] text-white/50">
          safe area
        </span>
      </div>

      <div className="rounded-lg border border-line/60 bg-ink/60 p-1.5">
        <div className="mb-0.5 flex items-center justify-between">
          <PanelLabel>timeline · 40 s to 52 s</PanelLabel>
          <span className="font-mono text-[8px] text-muted">3 events</span>
        </div>
        <div className="flex justify-between font-mono text-[8px] text-muted/70" aria-hidden>
          {['42s', '45s', '48s', '52s'].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="relative mt-0.5 flex h-5 items-end gap-1 border-b border-line/40 pb-0.5" aria-hidden>
          {Array.from({ length: 46 }, (_, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm bg-paper/25"
              style={{ height: `${18 + Math.abs(Math.sin(index * 0.7)) * 70}%` }}
            />
          ))}
        </div>
        <div className="mt-1 flex gap-1" aria-hidden>
          {[
            { id: 'ST 12', tone: 'bg-mint/25 ring-mint/40' },
            { id: 'ST 13', tone: 'bg-amber/25 ring-amber/40' },
            { id: 'ST 14', tone: 'bg-coral/20 ring-coral/40' },
          ].map((block, index) => (
            <span
              key={block.id}
              className={cn(
                'rounded px-1.5 py-0.5 font-mono text-[9px] text-paper/80 ring-1 ring-inset',
                block.tone,
              )}
              style={{ width: index === 2 ? '22%' : '34%' }}
            >
              {block.id}
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">speed</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[linear-gradient(90deg,#34d399_0%,#f2b455_52%,#fb7185_100%)] opacity-80">
            <span className="absolute inset-y-0 left-[41%] w-0.5 bg-paper shadow-[0_0_4px_rgba(255,255,255,0.9)]" />
          </span>
          <span className="font-mono text-[8px] text-mint">16.4 CPS</span>
        </div>
      </div>

      <div className="rounded-lg border border-line/60 bg-ink/60 p-1.5">
        <div className="flex items-center justify-between">
          <PanelLabel>text editor</PanelLabel>
          <span className="rounded bg-amber/15 px-1 py-0.5 font-mono text-[8px] text-amber">1 alert</span>
        </div>
        <div className="mt-1 flex gap-1 font-mono text-[9px] text-muted" aria-hidden>
          {['12', '13', '14'].map((event, index) => (
            <span
              key={event}
              className={cn('rounded px-1.5 py-0.5', index === 0 ? 'bg-accent/20 text-accent' : 'bg-paper/5')}
            >
              {event}
            </span>
          ))}
        </div>
        <p className="mt-1.5 font-mono text-[9px] tabular-nums text-muted">00:00:42,120 → 00:00:44,880</p>
        <p className="mt-1 text-[10.5px] leading-snug text-paper/85">Te dije que el laboratorio cierra a las seis.</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line/50 pt-1.5 font-mono text-[9px]">
          <span className="text-muted">CPL <span className="text-paper">24/42</span></span>
          <span className="text-muted">CPS <span className="text-mint">16.4</span></span>
          <span className="ml-auto flex gap-1" aria-hidden>
            {['INS', 'DEL', 'PLAY', 'SPLIT'].map((key) => (
              <span key={key} className="rounded border border-line/70 bg-paper/5 px-1 py-0.5 text-[8px] text-muted">
                {key}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}

function Warn() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 3.2 18 17H2L10 3.2Z" />
      <path d="M10 8v4M10 14.6v.2" />
    </svg>
  )
}

const reviewRows = [
  {
    id: 'source',
    tag: 'source · en',
    tone: 'border-line/60',
    line: <>I told you the lab closes at six. You never listen.</>,
  },
  {
    id: 'draft',
    tag: 'translated · es draft',
    tone: 'border-line/60',
    line: (
      <>
        Te <span className="rounded bg-coral/25 px-0.5 text-coral">dije</span> que el laboratorio cierra a las
        seis. Nunca escuchas.
      </>
    ),
  },
  {
    id: 'revised',
    tag: 'revised · es after review',
    tone: 'border-accent/40',
    line: (
      <>
        Te <span className="rounded bg-mint/20 px-0.5 text-mint">avisé</span> que el laboratorio cierra a las
        seis. Nunca escuchas.
      </>
    ),
  },
]

function ReviewProMock() {
  return (
    <div className="space-y-1 p-2">
      <div className="rounded-lg border border-line/60 bg-ink/60 p-1.5">
        <div className="flex items-center justify-between">
          <PanelLabel>version compare</PanelLabel>
          <span className="rounded bg-accent/15 px-1 py-0.5 font-mono text-[8px] text-accent">1 change</span>
        </div>
        <p className="mt-0.5 font-mono text-[9px] tabular-nums text-muted">cue 12 · 00:00:42,120</p>
        <div className="mt-1 grid gap-1 sm:grid-cols-2">
          {reviewRows.map((row, index) => (
            <div
              key={row.id}
              className={cn(
                'rounded border bg-paper/[0.02] px-1.5 py-1',
                row.tone,
                index === 2 && 'sm:col-span-2',
              )}
            >
              <p
                className={cn(
                  'font-mono text-[8px] uppercase tracking-[0.1em]',
                  index === 2 ? 'text-accent/80' : 'text-muted',
                )}
              >
                {row.tag}
              </p>
              <p className="mt-1 text-[10.5px] leading-snug text-paper/85">{row.line}</p>
            </div>
          ))}
        </div>
        <p className="mt-1 border-t border-line/50 pt-1 font-mono text-[8px] text-muted">
          side by side · <span className="text-paper/70">word level</span>
        </p>
      </div>

      <div className="rounded-lg border border-line/60 bg-ink/60 p-1.5">
        <div className="flex items-center justify-between">
          <PanelLabel>quality check</PanelLabel>
          <span className="rounded bg-amber/15 px-1 py-0.5 font-mono text-[8px] text-amber">2 flagged</span>
        </div>
        <ul className="mt-1 space-y-1">
          {[
            { title: 'Empty subtitle', detail: 'cue 13 · 00:00:48,200' },
            { title: 'Punctuation', detail: 'cue 14 · missing full stop' },
          ].map((issue) => (
            <li key={issue.title} className="flex gap-1.5 rounded bg-amber/[0.06] px-1.5 py-1">
              <Warn />
              <span className="min-w-0">
                <span className="block font-mono text-[9.5px] text-paper/85">{issue.title}</span>
                <span className="block font-mono text-[8px] text-muted">{issue.detail}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex items-center justify-between border-t border-line/50 pt-1 font-mono text-[8px] text-muted">
          <span>128 cues scanned</span>
          <span className="rounded border border-line/70 bg-paper/5 px-1 py-0.5 text-[8px] text-paper/70">
            RUN CHECK
          </span>
        </div>
      </div>
    </div>
  )
}

const zoodubsBand = 'We have to move before the storm breaks.'

function ZoodubsMock() {
  return (
    <MockFrame app="ZOOdubs" file="S02E04_dub_es" role="translator">
      <div className="grid gap-px bg-line/40 sm:grid-cols-[1.5fr_1fr]">
        <div className="bg-ink-2 p-2.5">
          <div className="relative aspect-[16/6] overflow-hidden rounded-lg bg-[linear-gradient(120deg,#241640,#5a3fa8_58%,#1c1233)]">
            <div className="absolute left-[18%] top-[26%] h-10 w-10 rounded-full bg-[#ffd7b0] opacity-60" aria-hidden />
            <div className="absolute left-[14%] top-[54%] h-10 w-20 rounded-t-full bg-[#160e2a] opacity-70" aria-hidden />
            <div className="absolute right-[16%] top-[38%] h-12 w-12 rounded-full bg-[#c9b8ff] opacity-25 blur-[2px]" aria-hidden />
            <span className="absolute left-2 top-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[9px] text-white/80">
              SC 12 · MEDIUM SHOT
            </span>
            <span className="absolute bottom-2 right-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-white/80">
              00:01:04,220
            </span>
          </div>

          <div className="mt-2 rounded-lg border border-line/60 bg-ink/60 px-2 py-1.5">
            <div className="flex items-center justify-between">
              <PanelLabel>rythmo band</PanelLabel>
              <span className="font-mono text-[8px] text-amber">▶ 00:01:04</span>
            </div>
            <div className="relative mt-1 overflow-hidden rounded bg-paper/5 py-1">
              <p className="whitespace-nowrap font-mono text-[9.5px] tracking-wide text-paper/75">
                {zoodubsBand}
              </p>
              <span className="absolute inset-y-0 left-[44%] w-0.5 bg-amber" aria-hidden />
            </div>
          </div>
        </div>

        <div className="bg-ink-2 p-2.5">
          <PanelLabel>characters</PanelLabel>
          <ul className="mt-1 space-y-1" aria-hidden>
            {['PIP', 'MRS. HALE', 'NARRATOR'].map((character, index) => (
              <li
                key={character}
                className={cn(
                  'flex items-center gap-1.5 rounded px-1.5 py-1 font-mono text-[9px]',
                  index === 0 ? 'bg-accent/15 text-accent' : 'bg-paper/[0.04] text-muted',
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {character}
              </li>
            ))}
          </ul>
          <p className="mt-2 border-t border-line/50 pt-1.5 font-mono text-[9px] text-muted">bilingual script</p>
          <p className="mt-1 font-mono text-[9px] leading-relaxed text-paper/70">
            We have to <span className="text-amber">m</span>ove before the stor<span className="text-amber">m</span>{' '}
            breaks.
          </p>
          <p className="mt-0.5 font-mono text-[9px] leading-relaxed text-muted">
            Tenemos que movernos antes de que estalle la tormenta.
          </p>
          <p className="mt-2 flex items-center gap-1 font-mono text-[8px] text-mint">
            <span className="h-1 w-1 rounded-full bg-mint" aria-hidden /> room noise −58 dB
          </p>
        </div>
      </div>
      <div className="border-t border-line/60 px-3 py-1.5 font-mono text-[9px] text-muted">
        take 02 · 14 CPS · <span className="text-paper/70">sync: phonetic</span>
      </div>
    </MockFrame>
  )
}

function StellarMock() {
  return (
    <MockFrame app="Stellar" file="ad_sc12.wav" role="describer">
      <div className="grid gap-px bg-line/40 sm:grid-cols-[1.35fr_1fr]">
        <div className="bg-ink-2 p-2.5">
          <div className="relative aspect-[16/6] overflow-hidden rounded-lg bg-[linear-gradient(120deg,#0e2233,#123b4a_55%,#08151f)]">
            <div className="absolute bottom-0 left-[12%] h-[62%] w-[30%] rounded-t bg-black/25" aria-hidden />
            <div className="absolute right-[14%] top-[24%] h-10 w-10 rounded-full bg-cyan-100/20 blur-[2px]" aria-hidden />
            <span className="absolute left-2 top-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[9px] text-white/80">
              SC 12 · WIDE
            </span>
            <span className="absolute bottom-2 left-2 rounded bg-mint/20 px-1.5 py-0.5 font-mono text-[8px] text-mint">
              GAP 1.8 s
            </span>
          </div>
          <div className="mt-2 rounded-lg border border-line/60 bg-ink/60 p-2">
            <PanelLabel>description script</PanelLabel>
            <p className="mt-1 text-[10.5px] leading-relaxed text-paper/85">
              A woman crosses the empty platform. The last train leaves without her.
            </p>
            <p className="mt-1 font-mono text-[8px] text-muted">152 wpm · fits the gap</p>
          </div>
        </div>

        <div className="bg-ink-2 p-2.5">
          <div className="flex items-center justify-between">
            <PanelLabel>audio timeline</PanelLabel>
            <span className="font-mono text-[8px] text-mint">duck −12 dB</span>
          </div>
          <div className="mt-2 space-y-2">
            {[
              { label: 'dialogue', tone: 'bg-paper/30', active: false },
              { label: 'music', tone: 'bg-accent/50', active: false },
              { label: 'AD voice', tone: 'bg-mint/80', active: true },
            ].map((track) => (
              <div key={track.label}>
                <p className="font-mono text-[8px] text-muted">{track.label}</p>
                <div className="mt-0.5 flex h-2 gap-px overflow-hidden rounded-full bg-paper/[0.04]" aria-hidden>
                  {Array.from({ length: 24 }, (_, index) => {
                    const ducked = track.label === 'music' && index > 9 && index < 17
                    return (
                      <span
                        key={index}
                        className={cn('flex-1', ducked ? 'bg-accent/20' : track.tone)}
                        style={{ height: `${track.active && index > 9 && index < 17 ? 100 : 40 + (index % 4) * 15}%` }}
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 border-t border-line/50 pt-1.5">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">QC</p>
            <p className="mt-1 flex items-center justify-between font-mono text-[9px] text-paper/70">
              WPM limit <span className="text-mint">pass</span>
            </p>
            <p className="mt-0.5 flex items-center justify-between font-mono text-[9px] text-paper/70">
              script sync <span className="text-mint">match</span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-line/60 px-3 py-1.5 font-mono text-[9px] text-muted">
        auto-dip active · <span className="text-paper/70">narration in silent gap</span>
      </div>
    </MockFrame>
  )
}

const tradilexStages = ['Warm-up', 'Viewing', 'AVT task', 'Reflection']

function TradilexMock() {
  return (
    <MockFrame app="TRADILEX" file="B1 · module 04" role="learner">
      <div className="p-2.5">
        <ol className="flex gap-1" aria-hidden>
          {tradilexStages.map((stage, index) => (
            <li
              key={stage}
              className={cn(
                'flex-1 rounded px-1.5 py-1 text-center font-mono text-[8.5px]',
                index < 3 ? 'bg-accent/15 text-accent' : 'bg-paper/5 text-muted',
              )}
            >
              <span className="block text-[8px] opacity-60">0{index + 1}</span>
              {stage}
            </li>
          ))}
        </ol>

        <div className="mt-2 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-line/60 bg-ink/60 p-2">
            <div className="relative aspect-[16/6] overflow-hidden rounded bg-[linear-gradient(120deg,#1c2436,#33405c_58%,#131a28)]">
              <span className="absolute left-1.5 top-1.5 rounded bg-black/40 px-1 py-0.5 font-mono text-[8px] text-white/75">
                CLIP 04 · 02:10
              </span>
              <p className="absolute inset-x-3 bottom-1.5 text-center text-[10px] text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
                She missed the last train home.
              </p>
            </div>
            <div className="mt-1.5 space-y-1">
              <p className="rounded bg-paper/5 px-1.5 py-1 font-mono text-[9px] text-paper/70">EN · She missed the last train.</p>
              <p className="rounded border border-dashed border-accent/40 px-1.5 py-1 font-mono text-[9px] text-muted">
                ES · type your subtitle…
              </p>
            </div>
            <div className="mt-1.5 flex gap-3 border-t border-line/50 pt-1.5 font-mono text-[9px]">
              <span className="text-muted">CPL <span className="text-amber">31/42</span></span>
              <span className="text-muted">CPS <span className="text-mint">14.2</span></span>
            </div>
          </div>

          <div className="rounded-lg border border-line/60 bg-ink/60 p-2">
            <div className="flex items-center justify-between">
              <PanelLabel>rubric · 5 × 20%</PanelLabel>
              <span className="font-mono text-[8px] text-accent">3/5</span>
            </div>
            <ul className="mt-1.5 space-y-1.5" aria-hidden>
              {['Meaning', 'Line breaks', 'Reading speed', 'Register', 'Reflection'].map((criterion, index) => (
                <li key={criterion}>
                  <p className="font-mono text-[8px] text-muted">{criterion}</p>
                  <span className="mt-0.5 block h-1 overflow-hidden rounded-full bg-paper/10">
                    <span
                      className={cn('block h-full', index < 3 ? 'bg-mint/80' : 'bg-paper/25')}
                      style={{ width: index < 3 ? '100%' : '0%' }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 border-t border-line/50 pt-1.5 font-mono text-[8px] text-muted">
              no copy-paste past the meter
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-line/60 px-3 py-1.5 font-mono text-[9px] text-muted">
        stage 03 · AVT task · <span className="text-paper/70">subtitling</span>
      </div>
    </MockFrame>
  )
}

const mockLabels: Record<ToolId, string> = {
  ooona: 'OOONA subtitling workspace: video with safe area and a Spanish subtitle, waveform timeline with three subtitle blocks and a reading-speed bar, and a text editor with CPL, CPS and hotkeys.',
  zoodubs: 'ZOOdubs dubbing workspace: video, scrolling rythmo band, character list, bilingual script with lip sounds marked, and a room-noise check.',
  stellar: 'Stellar audio description workspace: video monitor with a narration gap, description script, and a multi-track audio timeline with ducking and QC checks.',
  tradilex: 'TRADILEX language-learning workspace: four task stages, a simplified subtitle editor with CPL and CPS, and a five-criterion rubric.',
}

const reviewLabel =
  'OOONA Review Pro workspace: version comparison showing the English source and the Spanish draft side by side, the revised Spanish subtitle below with the changed word marked, and an automatic quality check listing an empty subtitle and a punctuation error.'

export function ToolMockup({ id, variant = 'editor' }: { id: ToolId; variant?: 'editor' | 'review' }) {
  const review = id === 'ooona' && variant === 'review'

  return (
    <figure role="img" aria-label={review ? reviewLabel : mockLabels[id]} className="min-w-0">
      {id === 'ooona' &&
        (review ? (
          <MockFrame app="OOONA Review Pro" file="ep04_es_v2.srt" role="reviewer">
            <ReviewProMock />
          </MockFrame>
        ) : (
          <MockFrame app="OOONA Edu" file="ep04_es.srt" role="subtitler">
            <OoonaMock />
          </MockFrame>
        ))}
      {id === 'zoodubs' && <ZoodubsMock />}
      {id === 'stellar' && <StellarMock />}
      {id === 'tradilex' && <TradilexMock />}
      <figcaption className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted/70">
        fig. 4.1 · illustrative recreation
      </figcaption>
    </figure>
  )
}
