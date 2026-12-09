// Mock data for the Knolens store admin. Everything is generated from a fixed seed,
// so the server and the browser always see the same numbers. There is no backend.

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

const img = (f: string) => `/images/p/${f}`

const RAW: Omit<Product, 'stock' | 'reorderAt'>[] = [
  { code: 'EOS-R5-II', name: 'Canon EOS R5 Mark II', category: 'cameras', type: 'Mirrorless camera', price: 4299, image: img('eos-r5-ii.webp') },
  { code: 'EOS-R6-II', name: 'Canon EOS R6 Mark II', category: 'cameras', type: 'Mirrorless camera', price: 2299, image: img('eos-r6-ii.webp') },
  { code: 'EOS-R5-C', name: 'Canon EOS R5 C', category: 'cameras', type: 'Cinema camera', price: 3899, image: img('eos-r5c-1.webp') },
  { code: 'EOS-R50', name: 'Canon EOS R50', category: 'cameras', type: 'Mirrorless camera', price: 679, image: img('eos-r50.webp') },
  { code: 'EOS-R100', name: 'Canon EOS R100', category: 'cameras', type: 'Mirrorless camera', price: 599, image: img('eos-r100.webp') },
  { code: 'EOS-T7', name: 'Canon EOS Rebel T7', category: 'cameras', type: 'DSLR camera', price: 479, image: img('eos-rebel-t7.webp') },
  { code: 'RF200-800', name: 'Canon RF 200-800mm', category: 'lenses', type: 'Telephoto zoom', price: 1899, image: img('rf-200-800-1.webp') },
  { code: 'RF24-70', name: 'Canon RF 24-70mm f/2.8L', category: 'lenses', type: 'Standard zoom', price: 2399, image: img('rf-24-70.webp') },
  { code: 'RF28-70', name: 'Canon RF 28-70mm f/2L', category: 'lenses', type: 'Standard zoom', price: 2999, image: img('rf-28-70.webp') },
  { code: 'RF70-200', name: 'Canon RF 70-200mm f/2.8L', category: 'lenses', type: 'Telephoto zoom', price: 2799, image: img('rf-70-200.webp') },
  { code: 'RF100-500', name: 'Canon RF 100-500mm', category: 'lenses', type: 'Telephoto zoom', price: 2899, image: img('rf-100-500.webp') },
  { code: 'RF28', name: 'Canon RF 28mm f/2.8', category: 'lenses', type: 'Pancake prime', price: 299, image: img('rf-28-1.webp') },
  { code: 'EF11-24', name: 'Canon EF 11-24mm f/4L', category: 'lenses', type: 'Wide zoom', price: 2999, image: img('ef-11-24-1.webp') },
  { code: 'EF8-15', name: 'Canon EF 8-15mm Fisheye', category: 'lenses', type: 'Fisheye zoom', price: 1249, image: img('ef-8-15-1.webp') },
  { code: 'EF600', name: 'Canon EF 600mm f/4L', category: 'lenses', type: 'Super telephoto', price: 12999, image: img('ef-600-1.webp') },
  { code: 'RF1200', name: 'Canon RF 1200mm f/8L', category: 'lenses', type: 'Super telephoto', price: 19999, image: img('rf-1200-1.webp') },
  { code: 'DJI-AIR-3S', name: 'DJI Air 3S', category: 'drones', type: 'Travel drone', price: 1099, image: img('air-3s.png') },
  { code: 'DJI-MINI-4-PRO', name: 'DJI Mini 4 Pro', category: 'drones', type: 'Mini drone', price: 759, image: img('mini-4-pro-1.png') },
  { code: 'DJI-AIR-3', name: 'DJI Air 3', category: 'drones', type: 'Travel drone', price: 1099, image: img('air-3.png') },
  { code: 'DJI-MAVIC-3-PRO', name: 'DJI Mavic 3 Pro', category: 'drones', type: 'Pro drone', price: 2199, image: img('mavic-3-pro.png') },
  { code: 'DJI-AVATA-2', name: 'DJI Avata 2', category: 'drones', type: 'FPV drone', price: 999, image: img('avata-2.png') },
  { code: 'DJI-MINI-3', name: 'DJI Mini 3', category: 'drones', type: 'Mini drone', price: 469, image: img('mini-3.png') },
  { code: 'DJI-NEO', name: 'DJI Neo', category: 'drones', type: 'Pocket drone', price: 199, image: img('neo.png') },
  { code: 'DJI-INSPIRE-3', name: 'DJI Inspire 3', category: 'drones', type: 'Cinema drone', price: 16499, image: img('inspire-3.png') },
  { code: 'DJI-RC-2', name: 'DJI RC 2 Controller', category: 'accessories', type: 'Controller', price: 279, image: img('rc-2.png') },
]

// Small seeded random number generator (mulberry32).
function rng(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = rng(20261209)
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(rand() * xs.length)]
const int = (lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1))

export const PRODUCTS: Product[] = RAW.map((p) => {
  const reorderAt = p.price > 5000 ? 2 : p.price > 1500 ? 5 : 10
  const stock = int(0, reorderAt * 5)
  return { ...p, stock, reorderAt }
})

const FIRST = ['Ama', 'Kwame', 'Efua', 'Kofi', 'Abena', 'Yaw', 'Akosua', 'Kojo', 'Adwoa', 'Kwabena', 'Esi', 'Nana', 'Daniel', 'Grace', 'Samuel', 'Linda', 'Michael', 'Joyce', 'Emmanuel', 'Priscilla', 'David', 'Sarah', 'Isaac', 'Mercy']
const LAST = ['Mensah', 'Owusu', 'Asante', 'Boateng', 'Osei', 'Addo', 'Agyeman', 'Darko', 'Appiah', 'Ofori', 'Nkrumah', 'Quartey', 'Tetteh', 'Amoah', 'Frimpong', 'Sarpong']
const CITIES = ['Accra', 'Kumasi', 'Tamale', 'Takoradi', 'Cape Coast', 'Tema', 'Ho', 'Koforidua', 'Sunyani', 'Lagos', 'Abidjan', 'Lomé']

const day = 86400000
const iso = (t: number) => new Date(t).toISOString()

export const CUSTOMERS: Customer[] = Array.from({ length: 64 }, (_, i) => {
  const first = pick(FIRST)
  const last = pick(LAST)
  return {
    id: `C${String(1001 + i)}`,
    name: `${first} ${last}`,
    email: `${first}.${last}${i}@example.com`.toLowerCase(),
    city: pick(CITIES),
    joined: iso(TODAY.getTime() - int(200, 900) * day),
  }
})

// Product weights: cheaper items sell more often.
const weighted = PRODUCTS.flatMap((p) => Array(p.price < 800 ? 6 : p.price < 2500 ? 4 : p.price < 5000 ? 2 : 1).fill(p) as Product[])

function statusFor(ageDays: number): OrderStatus {
  const r = rand()
  if (ageDays <= 2) return r < 0.55 ? 'Pending' : 'Processing'
  if (ageDays <= 6) return r < 0.2 ? 'Processing' : r < 0.95 ? 'Shipped' : 'Cancelled'
  if (ageDays <= 14) return r < 0.6 ? 'Shipped' : r < 0.94 ? 'Delivered' : r < 0.97 ? 'Returned' : 'Cancelled'
  return r < 0.92 ? 'Delivered' : r < 0.97 ? 'Returned' : 'Cancelled'
}

function buildOrders(): Order[] {
  const out: Order[] = []
  // 365 days back, busier towards the present and around November/December.
  for (let d = 364; d >= 0; d--) {
    const t = TODAY.getTime() - d * day
    const month = new Date(t).getUTCMonth()
    const season = month === 10 || month === 11 ? 1.6 : month === 7 ? 1.2 : 1
    const growth = 0.55 + (364 - d) / 364 / 1.4
    const expected = 1.25 * season * growth
    const n = Math.floor(expected + rand())
    for (let k = 0; k < n; k++) {
      const lineCount = rand() < 0.7 ? 1 : rand() < 0.8 ? 2 : 3
      const lines: OrderLine[] = []
      for (let l = 0; l < lineCount; l++) {
        const p = pick(weighted)
        const found = lines.find((x) => x.code === p.code)
        if (found) found.qty += 1
        else lines.push({ code: p.code, qty: p.price < 500 && rand() < 0.25 ? 2 : 1, price: p.price })
      }
      const subtotal = lines.reduce((s, x) => s + x.qty * x.price, 0)
      const status = statusFor(d)
      const placed = t - int(0, 23) * 3600000 - int(0, 59) * 60000
      out.push({
        id: '',
        date: iso(placed),
        customerId: pick(CUSTOMERS).id,
        lines,
        shipping: subtotal >= 800 ? 0 : 25,
        status,
        payment: rand() < 0.5 ? 'Mobile money' : rand() < 0.8 ? 'Card' : 'Bank transfer',
        tracking: status === 'Shipped' || status === 'Delivered' || status === 'Returned' ? `KN${int(100000000, 999999999)}GH` : undefined,
      })
    }
  }
  out.sort((a, b) => a.date.localeCompare(b.date))
  out.forEach((o, i) => (o.id = `KN-${String(24001 + i)}`))
  return out.reverse()
}

export const ORDERS: Order[] = buildOrders()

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
