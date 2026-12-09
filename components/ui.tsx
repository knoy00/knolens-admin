import Image from 'next/image'
import type { OrderStatus } from '@/lib/data'

export function PageHead({ title, body, children }: { title: string; body?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h1>
        {body && <p className="mt-3 text-[17px] leading-relaxed text-zinc-600">{body}</p>}
      </div>
      {children}
    </div>
  )
}

export function SectionTitle({ id, title, body, children }: { id?: string; title: string; body?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id={id} className="text-xl font-semibold tracking-tight md:text-2xl">
          {title}
        </h2>
        {body && <p className="mt-1 text-sm text-zinc-600">{body}</p>}
      </div>
      {children}
    </div>
  )
}

const STATUS: Record<OrderStatus, string> = {
  Pending: 'bg-amber-100 text-amber-900',
  Processing: 'bg-violet-100 text-violet-900',
  Shipped: 'bg-sky-100 text-sky-900',
  Delivered: 'bg-emerald-100 text-emerald-900',
  Returned: 'bg-zinc-200 text-zinc-800',
  Cancelled: 'bg-red-100 text-red-900',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-semibold ${STATUS[status]}`}>{status}</span>
}

export function Thumb({ src, alt = '', size = 48 }: { src: string; alt?: string; size?: number }) {
  return (
    <span className="relative block shrink-0 bg-mist" style={{ width: size, height: size }}>
      <Image src={src} alt={alt} fill sizes={`${size}px`} className="object-contain p-1.5 mix-blend-multiply" />
    </span>
  )
}

export const fieldClass =
  'h-11 w-full bg-mist px-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-600 focus:bg-white focus-visible:outline-2 focus-visible:outline-brand'
