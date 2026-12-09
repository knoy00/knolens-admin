'use client'

import { useId, useMemo, useState } from 'react'
import { CATEGORIES, PRODUCT_ROWS, money, type Category, type ProductRow } from '@/lib/data'
import { DataTable, type Column } from './DataTable'
import { Thumb, fieldClass } from './ui'

const catLabel = (c: Category) => CATEGORIES.find((x) => x.id === c)!.label

const COLUMNS: Column<ProductRow>[] = [
  {
    key: 'name',
    label: 'Product',
    rowHeader: true,
    sort: (p) => p.name,
    render: (p) => (
      <span className="flex items-center gap-3">
        <Thumb src={p.image} size={44} />
        <span>
          <span className="block font-semibold">{p.name}</span>
          <span className="block text-xs font-normal text-zinc-600">{p.code}</span>
        </span>
      </span>
    ),
  },
  { key: 'category', label: 'Category', sort: (p) => p.category, render: (p) => catLabel(p.category), className: 'hidden sm:table-cell' },
  { key: 'price', label: 'Price', sort: (p) => p.price, render: (p) => money(p.price), align: 'right' },
  {
    key: 'stock',
    label: 'In stock',
    sort: (p) => p.stock,
    align: 'right',
    render: (p) =>
      p.stock === 0 ? (
        <span className="font-semibold text-brand">Out of stock</span>
      ) : p.stock <= p.reorderAt ? (
        <span className="font-semibold text-amber-900">{p.stock}, reorder</span>
      ) : (
        p.stock
      ),
  },
  { key: 'sold', label: 'Units sold', sort: (p) => p.sold, render: (p) => p.sold, align: 'right', className: 'hidden md:table-cell' },
  { key: 'revenue', label: 'Revenue', sort: (p) => p.revenue, render: (p) => <span className="font-semibold">{money(p.revenue)}</span>, align: 'right' },
]

export function ProductsTable() {
  const [cat, setCat] = useState<Category | 'all'>('all')
  const [lowOnly, setLowOnly] = useState(false)
  const catId = useId()
  const lowId = useId()

  const rows = useMemo(() => PRODUCT_ROWS.filter((p) => (cat === 'all' || p.category === cat) && (!lowOnly || p.stock <= p.reorderAt)), [cat, lowOnly])

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end gap-6 md:mt-12">
        <div className="w-full sm:w-56">
          <label htmlFor={catId} className="text-sm font-semibold">
            Category
          </label>
          <select id={catId} value={cat} onChange={(e) => setCat(e.target.value as Category | 'all')} className={`${fieldClass} mt-2 cursor-pointer`}>
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex h-11 items-center gap-3">
          <input id={lowId} type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} className="size-5 cursor-pointer accent-brand" />
          <label htmlFor={lowId} className="cursor-pointer text-sm font-semibold">
            Low stock only
          </label>
        </div>
        <p role="status" className="ml-auto text-sm text-zinc-600">
          <span className="font-semibold text-zinc-900">{rows.length}</span> products
        </p>
      </div>
      <div className="mt-6">
        <DataTable rows={rows} columns={COLUMNS} rowKey={(p) => p.code} caption="Products" initialSort={{ key: 'revenue', dir: 'descending' }} pageSize={25} />
      </div>
    </>
  )
}
