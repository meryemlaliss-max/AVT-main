import type { ComparisonRow } from '@/data/comparison'

export function MacroTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="overflow-x-auto panel">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line/70 font-mono text-[13px] tracking-[0.12em] text-muted">
            <th scope="col" className="px-4 py-3 font-normal">
              Parameter
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Book · 2023-24
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Current reality · 2026
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.parameter} className="border-b border-line/40 align-top last:border-0">
              <th scope="row" className="w-[22%] px-4 py-4 text-[16.5px] font-semibold leading-snug text-paper/90">
                {row.parameter}
              </th>
              <td className="px-4 py-4 text-[16.5px] leading-relaxed text-paper/55">{row.book}</td>
              <td className="px-4 py-4 text-[16.5px] leading-relaxed text-paper/85">{row.now}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
