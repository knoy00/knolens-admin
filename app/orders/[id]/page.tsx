import { ArrowLeft, Check } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { StatusBadge, Thumb } from '@/components/ui'
import { CUSTOMER_ROWS, dateTime, getCustomer, getOrder, getProduct, money, subtotal, type Order } from '@/lib/data'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return { title: `Order ${id.toUpperCase()}` }
}

const hours = 3600000

function timeline(o: Order) {
  const t = new Date(o.date).getTime()
  const at = (h: number) => new Date(t + h * hours).toISOString()
  const steps: { label: string; when?: string; done: boolean }[] = [
    { label: 'Order placed', when: o.date, done: true },
    { label: 'Payment confirmed', when: at(0.2), done: o.status !== 'Pending' && o.status !== 'Cancelled' },
    { label: 'Packed and shipped', when: at(30), done: ['Shipped', 'Delivered', 'Returned'].includes(o.status) },
    { label: 'Delivered', when: at(24 * 9), done: ['Delivered', 'Returned'].includes(o.status) },
  ]
  if (o.status === 'Returned') steps.push({ label: 'Returned for a refund', when: at(24 * 13), done: true })
  if (o.status === 'Cancelled') return [steps[0], { label: 'Cancelled by the customer', when: at(3), done: true }]
  return steps
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const order = getOrder(id)
  if (!order) notFound()
  const customer = getCustomer(order.customerId)!
  const stats = CUSTOMER_ROWS.find((c) => c.id === customer.id)!
  const sub = subtotal(order)
  const steps = timeline(order)

  return (
    <>
      <Link href="/orders" className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 hover:text-zinc-950">
        <ArrowLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden="true" /> Back to orders
      </Link>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Order {order.id}</h1>
          <p className="mt-3 text-[17px] text-zinc-600">Placed {dateTime(order.date)}</p>
        </div>
        <div className="text-right">
          <StatusBadge status={order.status} />
          <p className="mt-2 text-sm text-zinc-600">Paid by {order.payment.toLowerCase()}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-12 xl:grid-cols-[1.6fr_1fr] xl:gap-16">
        <div className="space-y-14">
          <section aria-labelledby="items-title">
            <h2 id="items-title" className="text-xl font-semibold tracking-tight md:text-2xl">
              Items
            </h2>
            <ul className="mt-6 space-y-3">
              {order.lines.map((l) => {
                const p = getProduct(l.code)!
                return (
                  <li key={l.code} className="flex items-center gap-5 bg-mist p-3 pr-5">
                    <Thumb src={p.image} size={80} />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{p.name}</p>
                      <p className="mt-0.5 text-sm text-zinc-600">
                        {p.type}, code {p.code}
                      </p>
                    </div>
                    <div className="text-right text-sm tabular-nums">
                      <p className="font-semibold">{money(l.qty * l.price)}</p>
                      <p className="text-zinc-600">
                        {l.qty} x {money(l.price)}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <dl className="ml-auto mt-6 max-w-sm space-y-2 text-sm tabular-nums">
              <div className="flex justify-between gap-6">
                <dt className="text-zinc-600">Subtotal</dt>
                <dd>{money(sub)}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-zinc-600">Shipping</dt>
                <dd>{order.shipping ? money(order.shipping) : 'Free'}</dd>
              </div>
              <div className="flex justify-between gap-6 bg-zinc-950 px-4 py-3 text-base font-semibold text-white">
                <dt>Total</dt>
                <dd>{money(sub + order.shipping)}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="progress-title">
            <h2 id="progress-title" className="text-xl font-semibold tracking-tight md:text-2xl">
              Progress
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s) => (
                <li key={s.label} className="flex gap-4">
                  <span
                    className={`grid size-8 shrink-0 place-items-center ${s.done ? 'bg-zinc-950 text-white' : 'bg-mist text-zinc-600'}`}
                    aria-hidden="true"
                  >
                    {s.done ? <Check className="size-4" /> : null}
                  </span>
                  <div>
                    <p className={`font-semibold ${s.done ? '' : 'text-zinc-600'}`}>
                      {s.label}
                      <span className="sr-only">{s.done ? ', done' : ', not yet'}</span>
                    </p>
                    <p className="text-sm text-zinc-600">{s.done && s.when ? dateTime(s.when) : 'Waiting'}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-4 self-start" aria-label="Customer and delivery">
          <section aria-labelledby="cust-title" className="bg-mist p-6 md:p-7">
            <h2 id="cust-title" className="text-lg font-semibold">
              Customer
            </h2>
            <p className="mt-4 font-semibold">{customer.name}</p>
            <p className="mt-1 break-all text-sm text-zinc-600">{customer.email}</p>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-zinc-600">Orders</dt>
                <dd className="mt-1 text-lg font-semibold">{stats.orders}</dd>
              </div>
              <div>
                <dt className="text-zinc-600">Spent</dt>
                <dd className="mt-1 text-lg font-semibold">{money(stats.spent)}</dd>
              </div>
            </dl>
            <Link
              href={`/orders?q=${encodeURIComponent(customer.name)}`}
              className="mt-6 grid h-11 place-items-center bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-brand"
            >
              See orders from {customer.name.split(' ')[0]}
            </Link>
          </section>

          <section aria-labelledby="ship-title" className="bg-mist p-6 md:p-7">
            <h2 id="ship-title" className="text-lg font-semibold">
              Delivery
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-zinc-600">City</dt>
                <dd className="mt-0.5 font-medium">{customer.city}</dd>
              </div>
              <div>
                <dt className="text-zinc-600">Tracking number</dt>
                <dd className="mt-0.5 font-medium">{order.tracking ?? 'Not shipped yet'}</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </>
  )
}
