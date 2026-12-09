'use client'

import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import {
  ORDER_ROWS,
  PRODUCT_ROWS,
  date,
  kpis,
  money,
  monthlyRevenue,
  pct,
  revenueByCategory,
  type Period,
} from '@/lib/data'
import { RevenueChart } from './RevenueChart'
import { PageHead, SectionTitle, StatusBadge, Thumb } from './ui'

const PERIODS: { days: Period; label: string }[] = [
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
  { days: 365, label: '12 months' },
]

const MONTHS = monthlyRevenue()

function Change({ now, prev, invert = false, points = false, period }: { now: number; prev?: number; invert?: boolean; points?: boolean; period: string }) {
  if (prev === undefined || prev === 0) return <p className="mt-3 text-sm text-zinc-600">No earlier period to compare</p>
  const diff = points ? now - prev : (now - prev) / prev
  const up = diff >= 0
  const good = invert ? !up : up
  const Icon = up ? ArrowUpRight : ArrowDownRight
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-zinc-600">
      <span className={`inline-flex items-center gap-0.5 whitespace-nowrap font-semibold ${good ? 'text-emerald-800' : 'text-brand'}`}>
        <Icon className="size-4" aria-hidden="true" />
        <span className="sr-only">{up ? 'Up' : 'Down'}</span>
        {Math.abs(diff * 100).toFixed(1)}
        {points ? ' pts' : '%'}
      </span>
      on the previous {period}
    </p>
  )
}

export function Overview() {
  const [period, setPeriod] = useState<Period>(30)
  const label = PERIODS.find((p) => p.days === period)!.label
  const { now, prev } = kpis(period)
  const cats = revenueByCategory(period)
  const catMax = Math.max(...cats.map((c) => c.revenue), 1)
  const catTotal = cats.reduce((s, c) => s + c.revenue, 0)
  const recent = ORDER_ROWS.slice(0, 6)
  const low = PRODUCT_ROWS.filter((p) => p.stock <= p.reorderAt).sort((a, b) => a.stock - b.stock).slice(0, 5)

  const tiles = [
    { label: 'Revenue', value: money(now.revenue), now: now.revenue, prev: prev?.revenue },
    { label: 'Orders', value: now.orders.toLocaleString('en-US'), now: now.orders, prev: prev?.orders },
    { label: 'Average order value', value: money(now.aov), now: now.aov, prev: prev?.aov },
    { label: 'Return rate', value: pct(now.returnRate), now: now.returnRate, prev: prev?.returnRate, invert: true, points: true },
  ]

  return (
    <>
      <PageHead title="Store overview" body="Sales, orders and stock for the Knolens store, up to 9 December 2026.">
        <div role="group" aria-label="Time period" className="flex bg-mist p-1">
          {PERIODS.map((p) => (
            <button
              key={p.days}
              type="button"
              aria-pressed={period === p.days}
              onClick={() => setPeriod(p.days)}
              className={`h-10 px-4 text-sm font-semibold transition ${period === p.days ? 'bg-zinc-950 text-white' : 'text-zinc-700 hover:text-zinc-950'}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </PageHead>

      <section aria-labelledby="kpi-title" className="mt-10 md:mt-12">
        <h2 id="kpi-title" className="sr-only">
          Key figures for the last {label}
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-5">
          {tiles.map((t, i) => (
            <div key={t.label} className={`p-6 md:p-7 ${i === 0 ? 'bg-zinc-950 text-white' : 'bg-mist'}`}>
              <dt className={`text-sm font-medium ${i === 0 ? 'text-white/75' : 'text-zinc-600'}`}>{t.label}</dt>
              <dd className="mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.02em]">{t.value}</dd>
              <dd className={i === 0 ? '[&_p]:text-white/75 [&_.text-emerald-800]:text-emerald-300 [&_.text-brand]:text-[#ff8080]' : ''}>
                <Change now={t.now} prev={t.prev} invert={t.invert} points={t.points} period={label} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 grid gap-16 xl:grid-cols-[1.7fr_1fr] xl:gap-12 md:mt-20">
        <section aria-labelledby="rev-title">
          <SectionTitle id="rev-title" title="Revenue by month" body="Last 12 months. Cancelled and returned orders are left out." />
          <div className="mt-6">
            <RevenueChart months={MONTHS} />
          </div>
        </section>

        <section aria-labelledby="cat-title">
          <SectionTitle id="cat-title" title="Sales by category" body={`Last ${label}, ${money(catTotal)} before shipping.`} />
          <ul className="mt-8 space-y-7">
            {cats.map((c) => (
              <li key={`${c.id}-${period}`}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-semibold">{c.label}</span>
                  <span className="tabular-nums text-zinc-700">
                    {money(c.revenue)}
                    <span className="ml-2 text-zinc-600">{catTotal ? pct(c.revenue / catTotal) : '0%'}</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 bg-mist" aria-hidden="true">
                  <div className="anim-fill h-full bg-zinc-900" style={{ width: `${(c.revenue / catMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-20 grid gap-16 xl:grid-cols-[1.7fr_1fr] xl:gap-12 md:mt-24">
        <section aria-labelledby="recent-title">
          <SectionTitle id="recent-title" title="Recent orders">
            <Link href="/orders" className="group inline-flex items-center gap-1.5 text-sm font-semibold">
              All orders
              <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </SectionTitle>
          <ul className="mt-6">
            {recent.map((o) => (
              <li key={o.id} className="even:bg-[#fafaf9]">
                <Link
                  href={`/orders/${o.id}`}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 px-4 py-4 transition hover:bg-mist sm:grid-cols-[110px_1fr_auto_100px]"
                >
                  <span className="text-sm font-semibold">{o.id}</span>
                  <span className="order-3 text-sm text-zinc-600 sm:order-none">
                    {o.customer}, {date(o.date)}
                  </span>
                  <span className="order-2 text-right text-sm font-semibold tabular-nums sm:order-none">{money(o.total)}</span>
                  <span className="order-4 text-right sm:order-none">
                    <StatusBadge status={o.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stock-title">
          <SectionTitle id="stock-title" title="Running low" body="At or below the reorder level." />
          {low.length === 0 ? (
            <p className="mt-6 bg-mist p-6 text-sm text-zinc-600">Every product is above its reorder level.</p>
          ) : (
            <ul className="mt-6 space-y-3">
              {low.map((p) => (
                <li key={p.code} className="flex items-center gap-4 bg-mist p-3 pr-5">
                  <Thumb src={p.image} size={56} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <p className="text-sm text-zinc-600">Reorder at {p.reorderAt}</p>
                  </div>
                  <p className={`text-right text-sm font-semibold tabular-nums ${p.stock === 0 ? 'text-brand' : ''}`}>
                    {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/products" className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
            All products
            <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  )
}
