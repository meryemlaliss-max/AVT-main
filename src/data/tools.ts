export type ToolId = 'ooona' | 'zoodubs' | 'stellar' | 'tradilex'

export type Tool = {
  id: ToolId
  label: string
  modality: string
  maker: string
  pages: string
  category: string
  title: string
  description: string
  features: [string, string, string]
  teaching: string
}

/** Tab copy reproduced from the live page's Section 4.4 tool comparison. */
export const tools: Tool[] = [
  {
    id: 'ooona',
    label: 'OOONA',
    modality: 'Subtitling',
    maker: 'OOONA Workspace & OOONA Edu',
    pages: 'pp. 184-192',
    category: 'Industry and classroom',
    title: 'A browser studio built around the timeline.',
    description: 'Four panes: video, waveform timeline, text editor and settings.',
    features: [
      'Video, timeline, editor and settings in one browser window.',
      'A colour bar flags reading speed from green to red.',
      'Lockable timecodes let students focus on condensation.',
    ],
    teaching: 'Students subtitle with timings fixed, then compare revisions.',
  },
  {
    id: 'zoodubs',
    label: 'ZOOdubs',
    modality: 'Dubbing',
    maker: 'ZOO Digital · ZOO Academy',
    pages: 'pp. 192-197',
    category: 'Performance-led',
    title: 'Scripting for performance, with a band that breathes.',
    description: 'Three panes: video, bilingual script and character list.',
    features: [
      'The rythmo band scrolls under the video to guide pacing.',
      'Visible lip sounds (p, b, m, f, v) are marked in the script.',
      'Takes are recorded in the browser with room-noise checks.',
    ],
    teaching: 'Students record takes and match the original performance.',
  },
  {
    id: 'stellar',
    label: 'Stellar',
    modality: 'Audio description',
    maker: 'Yella Umbrella',
    pages: 'pp. 198-204',
    category: 'Accessibility-first',
    title: 'Describe the image, then mix it into the gap.',
    description: 'Script, video monitor and multi-track audio timeline in the cloud.',
    features: [
      'Gap-finding spots silent pauses for narration.',
      'Ducking lowers the programme audio under the voice.',
      'QC flags WPM breaches and script timing mismatches.',
    ],
    teaching: 'Find the gap, write to it, record it, then check the mix.',
  },
  {
    id: 'tradilex',
    label: 'TRADILEX',
    modality: 'Language learning',
    maker: 'Didactic Audiovisual Translation',
    pages: 'pp. 204-208',
    category: 'Open access',
    title: 'The pedagogy is the product.',
    description: 'An open platform where AVT tasks teach a second language.',
    features: [
      'Four stages: warm-up, viewing, AVT task, reflection.',
      'A simplified editor shows live CPL and CPS counters.',
      'The rubric scores five criteria at 20% each.',
    ],
    teaching: 'Students subtitle, dub or describe to practise a language.',
  },
]
