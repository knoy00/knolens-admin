// Types, lookups and figures for the Knolens store admin.
// The mock records themselves live in /data as JSON. There is no backend.

import customersJson from '@/data/customers.json'
import ordersJson from '@/data/orders.json'
import productsJson from '@/data/products.json'

export type Category = 'cameras' | 'lenses' | 'drones' | 'accessories'
export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Returned' | 'Cancelled'
export type Payment = 'Card' | 'Mobile money' | 'Bank transfer'

export type Product = {
  code: string
  name: string
  category: Category
  type: string
  price: number
  image: string
  stock: number
  reorderAt: number
}

export type Customer = {
  id: string
  name: string
  email: string
  city: string
  joined: string
}

export type OrderLine = { code: string; qty: number; price: number }

export type Order = {
  id: string
  date: string
  customerId: string
  lines: OrderLine[]
  shipping: number
  status: OrderStatus
  payment: Payment
  tracking?: string
}

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'cameras', label: 'Cameras' },
  { id: 'lenses', label: 'Lenses' },
  { id: 'drones', label: 'Drones' },
  { id: 'accessories', label: 'Accessories' },
]

export const STATUSES: OrderStatus[] = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Returned', 'Cancelled']

/** The dashboard's "today". Fixed so the mock data never drifts. */
export const TODAY = new Date('2026-12-09T12:00:00Z')

export const PRODUCTS = productsJson as Product[]
export const CUSTOMERS = customersJson as Customer[]
/** Newest first. */
export const ORDERS = ordersJson as Order[]

const day = 86400000

// ---------- Lookups and derived figures ----------

const productMap = new Map(PRODUCTS.map((p) => [p.code, p]))
const customerMap = new Map(CUSTOMERS.map((c) => [c.id, c]))

export const getProduct = (code: string) => productMap.get(code)
export const getCustomer = (id: string) => customerMap.get(id)
export const getOrder = (id: string) => ORDERS.find((o) => o.id.toLowerCase() === id.toLowerCase())

export const subtotal = (o: Order) => o.lines.reduce((s, l) => s + l.qty * l.price, 0)
export const orderTotal = (o: Order) => subtotal(o) + o.shipping
export const itemCount = (o: Order) => o.lines.reduce((s, l) => s + l.qty, 0)
/** Orders that bring in money: not cancelled and not returned. */
export const counts = (o: Order) => o.status !== 'Cancelled' && o.status !== 'Returned'

export type OrderRow = Order & { customer: string; city: string; total: number; items: number }

export const ORDER_ROWS: OrderRow[] = ORDERS.map((o) => {
  const c = getCustomer(o.customerId)!
  return { ...o, customer: c.name, city: c.city, total: orderTotal(o), items: itemCount(o) }
})

export type ProductRow = Product & { sold: number; revenue: number }

export const PRODUCT_ROWS: ProductRow[] = PRODUCTS.map((p) => {
  let sold = 0
  let revenue = 0
  for (const o of ORDERS) {
    if (!counts(o)) continue
    for (const l of o.lines) if (l.code === p.code) {
      sold += l.qty
      revenue += l.qty * l.price
    }
  }
  return { ...p, sold, revenue }
})

export type CustomerRow = Customer & { orders: number; spent: number; lastOrder: string | null }

export const CUSTOMER_ROWS: CustomerRow[] = CUSTOMERS.map((c) => {
  const mine = ORDERS.filter((o) => o.customerId === c.id)
  return {
    ...c,
    orders: mine.length,
    spent: mine.filter(counts).reduce((s, o) => s + orderTotal(o), 0),
    lastOrder: mine[0]?.date ?? null,
  }
})

export type Period = 30 | 90 | 365

export function kpis(days: Period) {
  const end = TODAY.getTime()
  const inRange = (o: Order, from: number, to: number) => {
    const t = new Date(o.date).getTime()
    return t > from && t <= to
  }
  const calc = (from: number, to: number) => {
    const list = ORDERS.filter((o) => inRange(o, from, to))
    const paid = list.filter(counts)
    const revenue = paid.reduce((s, o) => s + orderTotal(o), 0)
    const returned = list.filter((o) => o.status === 'Returned').length
    const buyers = new Set(list.map((o) => o.customerId)).size
    return {
      revenue,
      orders: list.length,
      aov: paid.length ? revenue / paid.length : 0,
      returnRate: list.length ? returned / list.length : 0,
      buyers,
    }
  }
  const now = calc(end - days * day, end)
  // For the 12 month view there is no earlier year in the mock data, so no comparison.
  const prev = days === 365 ? null : calc(end - 2 * days * day, end - days * day)
  return { now, prev }
}

export function monthlyRevenue() {
  const months: { key: string; label: string; long: string; revenue: number; orders: number }[] = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.UTC(TODAY.getUTCFullYear(), TODAY.getUTCMonth() - i, 1))
    months.push({
      key: `${d.getUTCFullYear()}-${d.getUTCMonth()}`,
      label: d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
      long: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) + (i === 0 ? ' (to date)' : ''),
      revenue: 0,
      orders: 0,
    })
  }
  const idx = new Map(months.map((m, i) => [m.key, i]))
  for (const o of ORDERS) {
    const d = new Date(o.date)
    const i = idx.get(`${d.getUTCFullYear()}-${d.getUTCMonth()}`)
    if (i === undefined) continue
    months[i].orders += 1
    if (counts(o)) months[i].revenue += orderTotal(o)
  }
  return months
}

export function revenueByCategory(days: Period) {
  const from = TODAY.getTime() - days * day
  const totals = new Map<Category, number>(CATEGORIES.map((c) => [c.id, 0]))
  for (const o of ORDERS) {
    if (!counts(o) || new Date(o.date).getTime() <= from) continue
    for (const l of o.lines) {
      const p = getProduct(l.code)!
      totals.set(p.category, (totals.get(p.category) ?? 0) + l.qty * l.price)
    }
  }
  return CATEGORIES.map((c) => ({ ...c, revenue: totals.get(c.id) ?? 0 }))
}

// ---------- Formatting ----------

export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const moneyShort = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}m` : n >= 10_000 ? `$${Math.round(n / 1000)}k` : `$${Math.round(n).toLocaleString('en-US')}`
export const date = (s: string) => new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const dateTime = (s: string) =>
  new Date(s).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
export const pct = (n: number) => `${(n * 100).toFixed(1)}%`

// ---------- Notifications ----------

export type Notice = { id: string; kind: 'order' | 'stock' | 'return'; title: string; body: string; href: string; when: string }

export function notifications(): Notice[] {
  const out: Notice[] = []
  for (const o of ORDER_ROWS.filter((x) => x.status === 'Pending').slice(0, 3))
    out.push({ id: `o-${o.id}`, kind: 'order', title: `New order ${o.id}`, body: `${o.customer} ordered ${o.items} ${o.items === 1 ? 'item' : 'items'}, ${money(o.total)}`, href: `/orders/${o.id}`, when: o.date })
  for (const p of PRODUCT_ROWS.filter((x) => x.stock === 0).slice(0, 2))
    out.push({ id: `s-${p.code}`, kind: 'stock', title: `${p.name} is out of stock`, body: `Reorder level is ${p.reorderAt}.`, href: '/products', when: new Date(TODAY.getTime() - 5 * 3600000).toISOString() })
  for (const o of ORDER_ROWS.filter((x) => x.status === 'Returned').slice(0, 1))
    out.push({ id: `r-${o.id}`, kind: 'return', title: `Return on ${o.id}`, body: `${o.customer} sent back ${money(o.total)} of items.`, href: `/orders/${o.id}`, when: new Date(TODAY.getTime() - 26 * 3600000).toISOString() })
  return out.sort((a, b) => b.when.localeCompare(a.when))
}

/** "3 hours ago" style label, relative to TODAY. */
export function ago(s: string) {
  const mins = Math.max(1, Math.round((TODAY.getTime() - new Date(s).getTime()) / 60000))
  if (mins < 60) return `${mins} min ago`
  const h = Math.round(mins / 60)
  if (h < 24) return `${h} ${h === 1 ? 'hour' : 'hours'} ago`
  const d = Math.round(h / 24)
  return `${d} ${d === 1 ? 'day' : 'days'} ago`
}
