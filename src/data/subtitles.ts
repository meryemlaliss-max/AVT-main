export type CueStatus = 'source' | 'pass' | 'warn' | 'fail'

export type Cue = {
  id: string
  label: string
  timecode: string
  lines: string[]
  status: CueStatus
  note: string
  missingTimecode?: boolean
  rtl?: boolean
}

export const enEsCues: Cue[] = [
  {
    id: 'source',
    label: 'Source master (EN)',
    timecode: '00:01:12,400 --> 00:01:15,200',
    lines: ['I cannot shake the feeling that', 'something terrible is approaching.'],
    status: 'source',
    note: '31 / 32 characters. Duration 2.8 s, reading speed 22.5 CPS. Fast dialogue that requires condensation in Spanish.',
  },
  {
    id: 'bard-copilot',
    label: 'Bard / Copilot, 2023-24',
    timecode: '00:01:12,400 --> 00:01:15,200',
    lines: ['No puedo sacudirme la sensación de que algo terrible se está acercando.'],
    status: 'fail',
    missingTimecode: true,
    note: 'Timecodes stripped completely. Returned as continuous unformatted text, unusable in a subtitling tool without manual retiming.',
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT, 2023-24',
    timecode: '00:01:12,400 --> 00:01:15,200',
    lines: [
      'No puedo evitar sentir que algo terrible se acerca.',
      'Pero es una visión basada en algo más que simple imaginación.',
    ],
    status: 'fail',
    note: 'The second line was never uttered. 104 characters total, 37.1 CPS: a severe reading-speed failure.',
  },
  {
    id: 'postedited',
    label: 'Post-edited in a cloud editor',
    timecode: '00:01:12,400 --> 00:01:15,200',
    lines: ['Presiento que se aproxima', 'algo terrible.'],
    status: 'pass',
    note: 'Two lines, 24 / 14 characters. 38 total at 13.5 CPS: compliant, with the syntactic break and natural Spanish phrasing preserved.',
  },
]

export type CpsDatum = {
  label: string
  cps: number | null
  status: CueStatus
}

export const enEsCps: CpsDatum[] = [
  { label: 'Source master', cps: 22.5, status: 'warn' },
  { label: 'ChatGPT raw output', cps: 37.1, status: 'fail' },
  { label: 'Bard / Copilot raw output', cps: null, status: 'fail' },
  { label: 'Post-edited subtitle', cps: 13.5, status: 'pass' },
]

export type ArabicExample = {
  id: string
  title: string
  source: string
  duration: string
  raw: string
  rawNote: string
  edited: string
  editedNote: string
}

export const enArExamples: ArabicExample[] = [
  {
    id: 'allusion',
    title: 'Cultural allusion',
    source: "He's no Scorsese, he's just chasing Broadway clout.",
    duration: '2.9 seconds',
    raw: 'إنه ليس سكورسيزي، إنه فقط يطارد نفوذ برودواي.',
    rawNote:
      'Functional equivalence failure. «يطارد نفوذ» (chasing influence) is an unnatural calque that blunts the idiom.',
    edited: 'ليس بمكانة سكورسيزي، بل يسعى فقط لشهرة برودواي.',
    editedNote:
      'The human revision keeps the contrast idiomatically: «ليس بمكانة… بل يسعى فقط لشهرة», within safe line limits.',
  },
  {
    id: 'cps',
    title: 'High CPS condensation',
    source: 'I literally cannot believe you just walked out in the middle of the dress rehearsal!',
    duration: '2.5 seconds',
    raw: 'أنا حرفياً لا أستطيع أن أصدق أنك خرجت للتو في منتصف البروفة النهائية بالملابس!',
    rawNote:
      '76 characters in 2.5 s = 30.4 CPS, a severe cognitive overload. The literal calque «حرفياً» is retained and “dress rehearsal” becomes «بروفة بالملابس» (rehearsal in clothes).',
    edited: 'لا أصدق أنك غادرت في منتصف البروفة الأخيرة!',
    editedNote: 'Filler dropped and the idiom repaired: 43 characters in 2.5 s = 17.2 CPS.',
  },
]

export const enArCps: CpsDatum[] = [
  { label: 'Raw LLM subtitle', cps: 30.4, status: 'fail' },
  { label: 'Post-edited subtitle', cps: 17.2, status: 'pass' },
]

export const farModel = [
  {
    key: 'F',
    name: 'Functional equivalence',
    detail: 'Fidelity to source meaning, pragmatic tone and cultural references.',
  },
  {
    key: 'A',
    name: 'Acceptability',
    detail: 'Target-language grammar, natural idiomaticity and appropriate register.',
  },
  {
    key: 'R',
    name: 'Readability',
    detail: 'Character density, line division and reading-speed limits.',
  },
]
