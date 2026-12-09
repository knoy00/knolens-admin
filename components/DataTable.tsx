'use client'

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

export type Column<T> = {
  key: string
  label: string
  /** Value used for sorting. Leave out to make the column unsortable. */
  sort?: (row: T) => string | number
  render: (row: T) => React.ReactNode
  align?: 'left' | 'right'
  /** Extra classes for both the header and the cells, e.g. to hide on small screens. */
  className?: string
  /** Render this column's cells as row headers (one per table). */
  rowHeader?: boolean
}

type Sort = { key: string; dir: 'ascending' | 'descending' }

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  initialSort,
  pageSize = 15,
  empty = 'Nothing matches these filters.',
}: {
  rows: T[]
  columns: Column<T>[]
  rowKey: (row: T) => string
  caption: string
  initialSort?: Sort
  pageSize?: number
  empty?: string
}) {
  const [sort, setSort] = useState<Sort | undefined>(initialSort)
  const [page, setPage] = useState(0)

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key)
    if (!col?.sort || !sort) return rows
    const get = col.sort
    const dir = sort.dir === 'ascending' ? 1 : -1
    return [...rows].sort((a, b) => {
      const x = get(a)
      const y = get(b)
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir
    })
  }, [rows, columns, sort])

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize))
  useEffect(() => setPage(0), [rows, sort])
  const current = Math.min(page, pages - 1)
  const shown = sorted.slice(current * pageSize, current * pageSize + pageSize)

  const toggle = (key: string) =>
    setSort((s) => (s?.key === key ? { key, dir: s.dir === 'ascending' ? 'descending' : 'ascending' } : { key, dir: 'descending' }))

  const sortLabel = sort ? `, sorted by ${columns.find((c) => c.key === sort.key)?.label.toLowerCase()} ${sort.dir}` : ''
  const from = sorted.length ? current * pageSize + 1 : 0
  const to = Math.min(sorted.length, (current + 1) * pageSize)

  return (
    <div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${caption} table, scrolls sideways`}>
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">
            {caption}
            {sortLabel}. Showing {from} to {to} of {sorted.length}.
          </caption>
          <thead>
            <tr className="bg-mist">
              {columns.map((c) => {
                const state = sort?.key === c.key ? sort.dir : undefined
                const Icon = state === 'ascending' ? ArrowUp : state === 'descending' ? ArrowDown : ArrowUpDown
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={c.sort ? (state ?? 'none') : undefined}
                    className={`whitespace-nowrap px-4 py-3 text-[13px] font-semibold text-zinc-700 ${c.align === 'right' ? 'text-right' : ''} ${c.className ?? ''}`}
                  >
                    {c.sort ? (
                      <button
                        type="button"
                        onClick={() => toggle(c.key)}
                        className={`inline-flex items-center gap-1.5 transition hover:text-zinc-950 ${c.align === 'right' ? 'flex-row-reverse' : ''} ${state ? 'text-zinc-950' : ''}`}
                      >
                        {c.label}
                        <Icon className={`size-3.5 ${state ? 'text-brand' : 'text-zinc-500'}`} aria-hidden="true" />
                      </button>
                    ) : (
                      c.label
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16 text-center text-zinc-600">
                  {empty}
                </td>
              </tr>
            ) : (
              shown.map((r) => (
                <tr key={rowKey(r)} className="transition even:bg-[#fafaf9] hover:bg-mist">
                  {columns.map((c) => {
                    const cls = `px-4 py-3.5 align-middle ${c.align === 'right' ? 'text-right tabular-nums' : ''} ${c.className ?? ''}`
                    return c.rowHeader ? (
                      <th key={c.key} scope="row" className={`${cls} font-semibold`}>
                        {c.render(r)}
                      </th>
                    ) : (
                      <td key={c.key} className={cls}>
                        {c.render(r)}
                      </td>
                    )
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label={`${caption} pages`} className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p className="text-zinc-600">
            Showing {from} to {to} of {sorted.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(current - 1)}
              disabled={current === 0}
              className="inline-flex h-10 items-center gap-1.5 bg-mist px-4 font-semibold transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ChevronLeft className="size-4" aria-hidden="true" /> Previous
            </button>
            <span className="px-2 text-zinc-700">
              Page {current + 1} of {pages}
            </span>
            <button
              type="button"
              onClick={() => setPage(current + 1)}
              disabled={current >= pages - 1}
              className="inline-flex h-10 items-center gap-1.5 bg-zinc-950 px-4 font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-60"
            >
              Next <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}
