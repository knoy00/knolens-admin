'use client'

import { LayoutGrid, Package, Receipt, Users, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export const NAV = [
  { label: 'Overview', href: '/', icon: LayoutGrid },
  { label: 'Orders', href: '/orders', icon: Receipt },
  { label: 'Products', href: '/products', icon: Package },
  { label: 'Customers', href: '/customers', icon: Users },
]

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" aria-label="Knolens Admin, overview" className="flex items-baseline gap-2.5">
      <span className="text-[22px] font-semibold tracking-[0.04em]">
        KNO<span className={dark ? 'text-[#ff4d4d]' : 'text-brand'}>LENS</span>
      </span>
      <span className={`text-sm font-medium ${dark ? 'text-white/70' : 'text-zinc-600'}`}>Admin</span>
    </Link>
  )
}

function NavLinks() {
  const path = usePathname()
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  return (
    <ul className="space-y-1">
      {NAV.map(({ label, href, icon: Icon }) => {
        const on = active(href)
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={on ? 'page' : undefined}
              className={`relative flex h-12 items-center gap-3.5 px-4 text-[15px] font-medium transition ${
                on ? 'bg-white/10 text-white before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-brand' : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`size-[18px] ${on ? 'text-[#ff4d4d]' : ''}`} aria-hidden="true" />
              {label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function Foot() {
  return <p className="px-6 pb-7 pt-6 text-xs leading-relaxed text-white/60">Knolens store admin. Demo build with mock data.</p>
}

/** Fixed dark sidebar on large screens. */
export function Sidebar() {
  return (
    <aside aria-label="Sidebar" className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-zinc-950 text-white lg:flex">
      <div className="flex h-[72px] items-center px-6">
        <Logo dark />
      </div>
      <nav aria-label="Main" className="mt-6 flex-1 px-3">
        <NavLinks />
      </nav>
      <Foot />
    </aside>
  )
}

/** The same navigation as a drawer, for screens without the sidebar. */
export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const path = usePathname()
  const closeBtn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  useEffect(() => onClose(), [path]) // eslint-disable-line react-hooks/exhaustive-deps

  // Lock scroll, move focus in, close on Escape, keep Tab inside.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && drawer.current) {
        const items = drawer.current.querySelectorAll<HTMLElement>('a, button')
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <div
        id="drawer"
        ref={drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[min(300px,86vw)] flex-col bg-zinc-950 text-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between pl-6 pr-3">
          <Logo dark />
          <button
            ref={closeBtn}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="grid size-10 place-items-center text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-6 flex-1 px-3">
          <NavLinks />
        </nav>
        <Foot />
      </div>
    </>
  )
}
