import { SectionShell } from '@/components/SectionShell'
import { sections } from '@/data/sections'

const meta = sections.find((section) => section.id === 'video')!

const VIDEO_ID = 'QLf4rnJYUGk'

export function VideoSection() {
  return (
    <SectionShell
      meta={meta}
      heading="The chapter, on screen."
      intro={
        <p>
          A short video tour of audiovisual translation technology. Press play to watch it here.
        </p>
      }
    >
      <div className="panel overflow-hidden p-2 sm:p-3">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink ring-1 ring-inset ring-line/60">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
            title="Video: audiovisual translation technology"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-muted">
        <a
          href="https://youtu.be/QLf4rnJYUGk"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-line/70 bg-paper/5 px-3 py-1.5 text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
        >
          Watch on YouTube
        </a>
        <span className="tabular-nums tracking-[0.12em]">YT · {VIDEO_ID}</span>
      </div>
    </SectionShell>
  )
}
