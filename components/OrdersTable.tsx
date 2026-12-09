'use client'

import { Search } from 'lucide-react'
import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import { ORDER_ROWS, STATUSES, date, money, type OrderRow, type OrderStatus } from '@/lib/data'
import { DataTable, type Column } from './DataTable'
import { StatusBadge, fieldClass } from './ui'

const COLUMNS: Column<OrderRow>[] = [
  {
    key: 'id',
    label: 'Order',
    rowHeader: true,
    sort: (o) => o.id,
    render: (o) => (
      <Link href={`/orders/${o.id}`} className="font-semibold underline decoration-zinc-300 underline-offset-4 transition hover:text-brand hover:decoration-brand">
        {o.id}
      </Link>
    ),
  },
  { key: 'date', label: 'Date', sort: (o) => o.date, render: (o) => <span className="whitespace-nowrap">{date(o.date)}</span> },
  { key: 'customer', label: 'Customer', sort: (o) => o.customer, render: (o) => o.customer },
  { key: 'city', label: 'City', sort: (o) => o.city, render: (o) => <span className="text-zinc-600">{o.city}</span>, className: 'hidden xl:table-cell' },
  { key: 'items', label: 'Items', sort: (o) => o.items, render: (o) => o.items, align: 'right' },
  { key: 'payment', label: 'Payment', sort: (o) => o.payment, render: (o) => <span className="whitespace-nowrap text-zinc-600">{o.payment}</span>, className: 'hidden xl:table-cell' },
  { key: 'total', label: 'Total', sort: (o) => o.total, render: (o) => <span className="font-semibold">{money(o.total)}</span>, align: 'right' },
  { key: 'status', label: 'Status', sort: (o) => o.status, render: (o) => <StatusBadge status={o.status} /> },
]

export function OrdersTable({ initialQuery = '' }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery)
  const [status, setStatus] = useState<OrderStatus | 'all'>('all')
  const searchId = useId()
  const statusId = useId()

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return ORDER_ROWS.filter(
      (o) =>
        (status === 'all' || o.status === status) &&
        (!term || o.id.toLowerCase().includes(term) || o.customer.toLowerCase().includes(term) || o.city.toLowerCase().includes(term)),
    )
  }, [q, status])

  const total = rows.reduce((s, o) => s + o.total, 0)

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end gap-4 md:mt-12">
        <div className="w-full sm:w-80">
          <label htmlFor={searchId} className="text-sm font-semibold">
            Search orders
          </label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-600" aria-hidden="true" />
            <input
              id={searchId}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Order, customer or city"
              className={`${fieldClass} pl-11`}
            />
          </div>
        </div>
        <div className="w-full sm:w-56">
          <label htmlFor={statusId} className="text-sm font-semibold">
            Status
          </label>
          <select id={statusId} value={status} onChange={(e) => setStatus(e.target.value as OrderStatus | 'all')} className={`${fieldClass} mt-2 cursor-pointer`}>
            <option value="all">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        {(q || status !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setQ('')
              setStatus('all')
            }}
            className="h-11 px-2 text-sm font-semibold underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950"
          >
            Clear filters
          </button>
        )}
        <p role="status" className="ml-auto text-sm text-zinc-600">
          <span className="font-semibold text-zinc-900">{rows.length.toLocaleString('en-US')}</span> orders, {money(total)}
        </p>
      </div>

      <div className="mt-6">
        <DataTable
          rows={rows}
          columns={COLUMNS}
          rowKey={(o) => o.id}
          caption="Orders"
          initialSort={{ key: 'date', dir: 'descending' }}
          empty="No orders match these filters. Try a different search or status."
        />
      </div>
    </>
  )
}
