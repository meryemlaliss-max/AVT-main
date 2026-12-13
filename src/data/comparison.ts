export type ComparisonRow = {
  parameter: string
  book: string
  now: string
}

/** Paraphrases the book's 2023-24 findings and the document's 2026 reality check. */
export const comparisonRows: ComparisonRow[] = [
  {
    parameter: 'Platform ecosystem',
    book: 'ChatGPT (GPT-3.5/4), Google Bard, MS Copilot.',
    now: 'GPT-4o/Omni, Google Gemini multimodal engines, Claude 3.5/3.7.',
  },
  {
    parameter: 'Media perception',
    book: 'Strictly text-only; video and audio streams inaccessible.',
    now: 'Direct processing of native video frames, audio tracks and speech cadence.',
  },
  {
    parameter: 'Timecode integrity',
    book: 'Frequent failure: Bard and Copilot erased codes; ChatGPT drifted.',
    now: 'High reliability through structured output schemas; minor drift on long contexts.',
  },
  {
    parameter: 'Formatting and QC',
    book: 'No CPS/CPL awareness; unconstrained line lengths and overflows.',
    now: 'Promptable CPL/CPS approximations, but no frame-accurate shot-cut snapping.',
  },
  {
    parameter: 'Human workflow role',
    book: 'Translators discarded output or rewrote from scratch.',
    now: 'Post-editors and QC directors inside integrated cloud suites.',
  },
]
