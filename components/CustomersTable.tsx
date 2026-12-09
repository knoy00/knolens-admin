'use client'

import { Search } from 'lucide-react'
import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import { CUSTOMER_ROWS, date, money, type CustomerRow } from '@/lib/data'
import { DataTable, type Column } from './DataTable'
import { fieldClass } from './ui'

const COLUMNS: Column<CustomerRow>[] = [
  {
    key: 'name',
    label: 'Customer',
    rowHeader: true,
    sort: (c) => c.name,
    render: (c) => (
      <Link
        href={`/orders?q=${encodeURIComponent(c.name)}`}
        className="font-semibold underline decoration-zinc-300 underline-offset-4 transition hover:text-brand hover:decoration-brand"
      >
        {c.name}
      </Link>
    ),
  },
  { key: 'email', label: 'Email', sort: (c) => c.email, render: (c) => <span className="text-zinc-600">{c.email}</span>, className: 'hidden lg:table-cell' },
  { key: 'city', label: 'City', sort: (c) => c.city, render: (c) => c.city },
  { key: 'orders', label: 'Orders', sort: (c) => c.orders, render: (c) => c.orders, align: 'right' },
  { key: 'spent', label: 'Spent', sort: (c) => c.spent, render: (c) => <span className="font-semibold">{money(c.spent)}</span>, align: 'right' },
  { key: 'last', label: 'Last order', sort: (c) => c.lastOrder ?? '', render: (c) => (c.lastOrder ? date(c.lastOrder) : 'None yet'), className: 'hidden sm:table-cell' },
]

export function CustomersTable() {
  const [q, setQ] = useState('')
  const id = useId()
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase()
    return CUSTOMER_ROWS.filter((c) => !t || c.name.toLowerCase().includes(t) || c.email.includes(t) || c.city.toLowerCase().includes(t))
  }, [q])

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end gap-4 md:mt-12">
        <div className="w-full sm:w-80">
          <label htmlFor={id} className="text-sm font-semibold">
            Search customers
          </label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-600" aria-hidden="true" />
            <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email or city" className={`${fieldClass} pl-11`} />
          </div>
        </div>
        <p role="status" className="ml-auto text-sm text-zinc-600">
          <span className="font-semibold text-zinc-900">{rows.length}</span> customers
        </p>
      </div>
      <div className="mt-6">
        <DataTable rows={rows} columns={COLUMNS} rowKey={(c) => c.id} caption="Customers" initialSort={{ key: 'spent', dir: 'descending' }} />
      </div>
    </>
  )
}
