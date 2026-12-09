'use client'

import { useId, useState } from 'react'
import { money, moneyShort } from '@/lib/data'

type Month = { key: string; label: string; long: string; revenue: number; orders: number }

const W = 760
const H = 300
const PAD = { top: 16, right: 8, bottom: 32, left: 56 }

function niceMax(v: number) {
  const step = 10 ** Math.floor(Math.log10(v))
  return Math.ceil(v / step) * step
}

export function RevenueChart({ months }: { months: Month[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [asTable, setAsTable] = useState(false)
  const tableId = useId()
  const max = niceMax(Math.max(...months.map((m) => m.revenue)))
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max)
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const slot = innerW / months.length
  const barW = Math.min(36, slot * 0.56)
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH
  const total = months.reduce((s, m) => s + m.revenue, 0)
  const best = months.reduce((a, b) => (b.revenue > a.revenue ? b : a))
  const shown = active ?? months.length - 1
  const a = months[shown]

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sm text-zinc-600" aria-live="polite">
          <span className="font-semibold text-zinc-900">{a.long}</span>: {money(a.revenue)} from {a.orders} orders
        </p>
        <button
          type="button"
          aria-expanded={asTable}
          aria-controls={tableId}
          onClick={() => setAsTable((t) => !t)}
          className="text-sm font-semibold underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-950"
        >
          {asTable ? 'Show as chart' : 'Show as table'}
        </button>
      </div>

      {asTable ? (
        <div id={tableId} className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Revenue by month, last 12 months</caption>
            <thead>
              <tr className="bg-mist">
                <th scope="col" className="px-4 py-2.5 font-semibold">Month</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Orders</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.key} className="even:bg-[#fafaf9]">
                  <th scope="row" className="px-4 py-2 font-medium">{m.long}</th>
                  <td className="px-4 py-2 text-right tabular-nums">{m.orders}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{money(m.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div id={tableId} className="mt-5">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full overflow-visible"
            role="group"
            aria-label={`Revenue by month for the last 12 months, ${money(total)} in total. Highest month: ${best.long} with ${money(best.revenue)}. Use Tab to move between months.`}
          >
            {ticks.map((t) => (
              <g key={t} aria-hidden="true">
                <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#a1a1aa' : '#ececea'} strokeWidth={1} />
                <text x={PAD.left - 10} y={y(t)} dy="0.32em" textAnchor="end" className="fill-zinc-600 text-[15px]">
                  {moneyShort(t)}
                </text>
              </g>
            ))}
            {months.map((m, i) => {
              const cx = PAD.left + slot * i + slot / 2
              const h = Math.max(0, y(0) - y(m.revenue))
              const on = i === shown
              return (
                <g
                  key={m.key}
                  tabIndex={0}
                  role="img"
                  aria-label={`${m.long}: ${money(m.revenue)} from ${m.orders} orders`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className="cursor-default outline-none [&:focus-visible>rect.hit]:fill-[#f4f4f2]"
                >
                  <rect className="hit" x={cx - slot / 2} y={PAD.top} width={slot} height={innerH} fill="transparent" />
                  <rect
                    x={cx - barW / 2}
                    y={y(m.revenue)}
                    width={barW}
                    height={h}
                    className={`anim-grow transition-colors ${on ? 'fill-brand' : 'fill-zinc-900'}`}
                    style={{ animationDelay: `${i * 40}ms` }}
                  />
                  <text x={cx} y={H - 10} textAnchor="middle" aria-hidden="true" className={`text-[15px] ${on ? 'fill-zinc-950 font-semibold' : 'fill-zinc-600'}`}>
                    {m.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      )}
    </div>
  )
}
