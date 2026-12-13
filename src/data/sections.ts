export type QcStatus = 'pass' | 'warn' | 'fail'

export type SectionMeta = {
  id: string
  rail: string
  index: string
  start: string
  end: string
  qc: QcStatus
}

export const qcWord: Record<QcStatus, string> = {
  pass: 'QC PASS',
  warn: 'QC CHECK',
  fail: 'QC FLAGGED',
}

export const sections: SectionMeta[] = [
  { id: 'top', rail: 'Overview', index: '00', start: '00:00:00,000', end: '00:00:24,000', qc: 'warn' },
  { id: 'ai-limits', rail: 'AI & LLM limits', index: '01', start: '00:00:24,000', end: '00:02:10,000', qc: 'fail' },
  { id: 'en-es', rail: 'EN-ESP cue', index: '02', start: '00:02:10,000', end: '00:03:36,000', qc: 'fail' },
  { id: 'en-ar', rail: 'Arabic & FAR', index: '03', start: '00:03:36,000', end: '00:05:02,000', qc: 'warn' },
  { id: 'tools', rail: 'AVT tools', index: '04', start: '00:05:02,000', end: '00:07:00,000', qc: 'pass' },
  { id: 'snapshot', rail: '2026 snapshot', index: '05', start: '00:07:00,000', end: '00:08:16,000', qc: 'pass' },
  { id: 'conclusion', rail: 'Takeaways', index: '06', start: '00:08:16,000', end: '00:09:40,000', qc: 'pass' },
  { id: 'video', rail: 'Video', index: '07', start: '00:09:40,000', end: '00:11:00,000', qc: 'pass' },
]

export const sectionIds = sections.map((section) => section.id)

/** Runtime of the page as a subtitle master, used for the navigational cue timecode. */
export const runtimeSeconds = 11 * 60
