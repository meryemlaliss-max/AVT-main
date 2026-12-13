import { CinematicHero } from '@/components/ui/cinematic-hero'
import { CueHud } from '@/components/CueHud'
import { ChapterRail } from '@/components/ChapterRail'
import { Disclosure } from '@/components/Disclosure'
import { SectionShell } from '@/components/SectionShell'
import { SubtitleEvent } from '@/components/SubtitleEvent'
import { CpsBars } from '@/components/charts'
import { LlmCue } from '@/components/LlmCue'
import { ArabicCue } from '@/components/ArabicCue'
import { AvtTools } from '@/components/AvtTools'
import { Snapshot } from '@/components/Snapshot'
import { Takeaways } from '@/components/Takeaways'
import { VideoSection } from '@/components/VideoSection'
import { ReaderPanels } from '@/components/ReaderPanels'
import { sections, sectionIds } from '@/data/sections'
import { enEsCps, enEsCues } from '@/data/subtitles'
import { images } from '@/data/images'
import { useActiveSection } from '@/lib/hooks'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useSectionMorphs } from '@/lib/morph'

const meta = (id: string) => sections.find((section) => section.id === id)!

const claims = [
  { dot: 'bg-coral', text: 'Bard no longer exists. Gemini, GPT-4o and Claude take video and audio natively.' },
  { dot: 'bg-amber', text: 'Structured SRT and VTT are promptable. Frame-accurate snapping still is not.' },
  { dot: 'bg-mint', text: 'The cloud workstation survives because the constraint was timing, not fluency.' },
]

export default function App() {
  useSmoothScroll()
  useSectionMorphs()
  const activeId = useActiveSection(sectionIds)

  return (
    <>
      <CueHud activeId={activeId} />
      <ChapterRail activeId={activeId} />

      <main>
        <div id="top">
          <CinematicHero
            brandName="AVT"
            tagline1="Audiovisual translation technology,"
            tagline2="LLMs, cloud ecosystems."
            cardHeading="The studio is a frame, not a prompt."
            cardDescription={
              <>
                <span className="font-semibold text-paper">LLMs, cloud ecosystems and current advancements</span>, and
                why the timing container, not the model, still decides what ships. Chapter 4, Bolaños García-Escribano
                (Routledge, 2025).
              </>
            }
            cardCoverImage={images.auditorium}
            metricValue={38}
            metricLabel="characters in the final cue"
            metricSublabel="From a 104-character source"
            phoneEyebrow="Chapter 4 · §4.3"
            phoneTitle="Subtitling"
            phoneAvatar="QC"
            phonePreviewImage="/scene-still.jpg"
            phonePreviewAlt="Film still of a woman in a dim apartment hallway at night, with a target subtitle over the frame"
            phonePreviewTag="13.5 CPS"
            phoneFileName="hp_scene04_es.srt"
            phoneScene="SC 04 · TAKE 02"
            phoneTimecode="00:01:12,400"
            phoneSubtitle={['Presiento que se aproxima', 'algo terrible.']}
            phoneCps={13.5}
            phoneSourceCps={22.5}
            phoneCueStatus="PASS"
            badges={[
              {
                icon: (
                  <svg className="h-4 w-4 text-accent lg:h-5 lg:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                ),
                title: '22.5 CPS source',
                subtitle: 'Needs condensation',
              },
              {
                icon: (
                  <svg className="h-4 w-4 text-indigo-300 lg:h-5 lg:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                ),
                title: '2.8 s cue',
                subtitle: 'Four drafts, one pass',
              },
            ]}
            primaryCta={{ label: 'Start reading', sublabel: 'Chapter 4', href: '#ai-limits' }}
            secondaryCta={{ label: 'Glossary', sublabel: 'Reference', href: '#glossary' }}
            scrollDistancePx={1400}
          />
        </div>

        <section className="section-card section-card--lift mx-auto mb-6 w-full max-w-[1320px] px-5 pb-12 pt-10 sm:px-8 sm:py-12 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[14px]">
            <span className="rounded-full bg-paper/5 px-3 py-1 text-[13px] tracking-[0.16em] text-accent ring-1 ring-inset ring-line/60">
              OVERVIEW
            </span>
            <span className="tabular-nums text-muted">00:00:00,000 --&gt; 00:00:24,000</span>
          </div>
          <div className="mt-8 grid gap-10 border-t border-line/60 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="space-y-5">
              <h2 className="silver max-w-[18ch] text-[clamp(2.3rem,4.6vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                A chat window cannot hold a frame.
              </h2>
              <p className="max-w-[56ch] text-[19px] leading-relaxed text-paper/75">
                The media localisation industry sits where generative AI meets distributed cloud workstations. The
                2023-24 experiment is a story about what a chatbot was never designed to hold: a frame.
              </p>
              <Disclosure label="How to read this page">
                <p>
                  Sections 1-4 follow §4.3 on generative AI; sections 5-8 follow §4.4 on cloud editors. Each section
                  opens with the short version; open an explainer only when you want the evidence behind it.
                </p>
                <p>
                  Based on{' '}
                  <a
                    href="https://www.taylorfrancis.com/books/oa-mono/10.4324/9781003367598/practices-education-technology-audiovisual-translation-alejandro-bola%C3%B1os-garc%C3%ADa-escribano"
                    target="_blank"
                    rel="noreferrer"
                    className="text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
                  >
                    Practices, Education and Technology in Audiovisual Translation
                  </a>{' '}
                  (Routledge, 2025), chapter 4, §§4.3-4.4, pp. 181-208.
                </p>
              </Disclosure>
            </div>

            <ul className="divide-y divide-line/60 border-y border-line/60">
              {claims.map((claim) => (
                <li key={claim.dot} className="flex gap-4 py-3.5">
                  <span className={`mt-1.5 h-1.5 w-6 shrink-0 ${claim.dot}`} aria-hidden />
                  <p className="max-w-[42ch] text-[17px] leading-relaxed text-paper/75">{claim.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionShell
          meta={meta('ai-limits')}
          dense
          heading="It translates the words. The file is another matter."
          intro={
            <p>
              One prompt, one timed English master, three ways to break the file. The task, the output and the gap,
              side by side.
            </p>
          }
        >
          <LlmCue />
        </SectionShell>

        <SectionShell
          meta={meta('en-es')}
          dense
          heading="A 2.8-second cue, four drafts."
          intro={<p>Sixty-three characters in 2.8 seconds is 22.5 CPS, fast enough to need condensation.</p>}
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {enEsCues.map((cue) => (
              <SubtitleEvent
                key={cue.id}
                label={cue.label}
                timecode={cue.timecode}
                lines={cue.lines}
                status={cue.status}
                note={cue.note}
                missingTimecode={cue.missingTimecode}
              />
            ))}
          </div>

          <CpsBars
            data={enEsCps}
            caption="The source sits above the 15-20 CPS band. ChatGPT’s invented line pushes the event far past it; the post-edit lands at 13.5 CPS."
          />
        </SectionShell>

        <SectionShell
          meta={meta('en-ar')}
          dense
          heading="Arabic: grammatical is not readable."
          intro={<p>Literal Modern Standard Arabic calques passed grammar and failed the screen.</p>}
        >
          <ArabicCue />
        </SectionShell>

        <SectionShell
          meta={meta('tools')}
          dense
          heading={
            <>
              Inside the cloud editor, the{' '}
              <span className="text-accent [-webkit-text-fill-color:var(--color-accent)]">timeline</span> is the
              argument.
            </>
          }
          intro={<p>Four browser environments, four AVT modalities. Text on the left, the interface on the right.</p>}
        >
          <AvtTools />
        </SectionShell>

        <Snapshot />

        <Takeaways />

        <VideoSection />
      </main>

      <footer className="border-t border-line/60 bg-ink">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-5 py-6 sm:px-8 xl:px-12">
          <ReaderPanels />
        </div>
      </footer>
    </>
  )
}
