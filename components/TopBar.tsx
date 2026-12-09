'use client'

import { Bell, ChevronDown, LogOut, Menu, PackageX, Receipt, RotateCcw, Settings, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { ago, notifications, type Notice } from '@/lib/data'
import { Logo } from './Sidebar'

const NOTICES = notifications()
const ICON: Record<Notice['kind'], typeof Receipt> = { order: Receipt, stock: PackageX, return: RotateCcw }

/** Open/close state for a small panel under a button: closes on Escape, outside click and page change. */
function usePanel() {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const path = usePathname()

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const off = (e: MouseEvent) => wrap.current && !wrap.current.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('mousedown', off)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', off)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  // Close when keyboard focus moves somewhere outside the button and panel.
  const onBlur = (e: React.FocusEvent) => {
    if (open && !wrap.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
  }

  return { open, setOpen, wrap, btn, onBlur }
}

function Notifications() {
  const { open, setOpen, wrap, btn, onBlur } = usePanel()
  const [read, setRead] = useState<Set<string>>(new Set())
  const id = useId()
  const unread = NOTICES.filter((n) => !read.has(n.id)).length

  return (
    <div ref={wrap} onBlur={onBlur} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Notifications, ${unread} unread`}
        onClick={() => {
          setOpen((o) => !o)
        }}
        className={`relative grid size-11 place-items-center transition ${open ? 'bg-zinc-950 text-white' : 'text-zinc-700 hover:bg-mist'}`}
      >
        <Bell className="size-[19px]" aria-hidden="true" />
        {unread > 0 && (
          <span aria-hidden="true" className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center bg-brand px-1 text-[11px] font-bold text-white">
            {unread}
          </span>
        )}
      </button>

      <section
        id={id}
        hidden={!open}
        aria-labelledby={`${id}-title`}
        className="fixed inset-x-3 top-[76px] z-50 bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,.35)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-[52px] sm:w-[400px]"
      >
        <div className="flex items-center justify-between gap-4 bg-mist px-5 py-4">
          <h2 id={`${id}-title`} className="font-semibold">
            Notifications
          </h2>
          <button
            type="button"
            disabled={unread === 0}
            onClick={() => setRead(new Set(NOTICES.map((n) => n.id)))}
            className="text-sm font-semibold underline decoration-zinc-400 underline-offset-4 transition hover:decoration-zinc-950 disabled:no-underline disabled:opacity-60"
          >
            Mark all as read
          </button>
        </div>
        <ul className="max-h-[min(440px,70vh)] overflow-y-auto">
          {NOTICES.map((n) => {
            const Icon = ICON[n.kind]
            const isNew = !read.has(n.id)
            return (
              <li key={n.id}>
                <Link
                  href={n.href}
                  onClick={() => setRead((r) => new Set(r).add(n.id))}
                  className={`flex gap-4 px-5 py-4 transition hover:bg-mist ${isNew ? '' : 'opacity-80'}`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center ${n.kind === 'stock' ? 'bg-red-100 text-red-900' : 'bg-mist text-zinc-800'}`}>
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-sm font-semibold">
                        {isNew && <span className="sr-only">Unread: </span>}
                        {n.title}
                      </span>
                      {isNew && <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 bg-brand" />}
                    </span>
                    <span className="mt-0.5 block text-sm text-zinc-600">{n.body}</span>
                    <span className="mt-1 block text-xs text-zinc-600">{ago(n.when)}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

function UserMenu({ say }: { say: (msg: string) => void }) {
  const { open, setOpen, wrap, btn, onBlur } = usePanel()
  const id = useId()
  const notInDemo = (what: string) => () => {
    setOpen(false)
    btn.current?.focus()
    say(`${what} is not part of this demo.`)
  }
  const item = 'flex w-full items-center gap-3 px-5 py-3 text-left text-sm font-medium transition hover:bg-mist'

  return (
    <div ref={wrap} onBlur={onBlur} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen((o) => !o)
        }}
        className={`flex h-11 items-center gap-3 pl-1.5 pr-2 transition sm:pr-3 ${open ? 'bg-mist' : 'hover:bg-mist'}`}
      >
        <span aria-hidden="true" className="grid size-8 place-items-center bg-zinc-950 text-xs font-semibold text-white">
          AM
        </span>
        <span className="hidden text-left text-sm leading-tight sm:block">
          <span className="block font-semibold">Ama Mensah</span>
          <span className="block text-xs text-zinc-600">Store manager</span>
        </span>
        <span className="sr-only sm:hidden">Ama Mensah, account</span>
        <ChevronDown className={`size-4 text-zinc-600 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div id={id} hidden={!open} className="absolute right-0 top-[52px] z-50 w-64 bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,.35)]">
        <div className="bg-mist px-5 py-4">
          <p className="text-sm font-semibold">Ama Mensah</p>
          <p className="text-sm text-zinc-600">Store manager, Accra branch</p>
        </div>
        <ul className="py-2">
          <li>
            <button type="button" className={item} onClick={notInDemo('Your profile')}>
              <User className="size-4 text-zinc-600" aria-hidden="true" /> Your profile
            </button>
          </li>
          <li>
            <button type="button" className={item} onClick={notInDemo('Store settings')}>
              <Settings className="size-4 text-zinc-600" aria-hidden="true" /> Store settings
            </button>
          </li>
          <li>
            <button type="button" className={item} onClick={notInDemo('Signing out')}>
              <LogOut className="size-4 text-zinc-600" aria-hidden="true" /> Sign out
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}

export function TopBar({ onMenu, menuOpen, menuBtn }: { onMenu: () => void; menuOpen: boolean; menuBtn: React.RefObject<HTMLButtonElement | null> }) {
  const [scrolled, setScrolled] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 4000)
    return () => clearTimeout(t)
  }, [message])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-lg transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,.06),0_8px_24px_-12px_rgba(0,0,0,.12)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8 lg:h-[72px] lg:px-12">
        <div className="flex items-center gap-2">
          <button
            ref={menuBtn}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="drawer"
            onClick={onMenu}
            className="-ml-2 grid size-10 place-items-center text-zinc-700 transition hover:bg-mist lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <span className="lg:hidden">
            <Logo />
          </span>
          <p className="hidden text-sm text-zinc-600 lg:block">Tuesday, 9 December 2026</p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Notifications />
          <UserMenu say={setMessage} />
        </div>
      </div>
      <p role="status" className={message ? 'fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 bg-zinc-950 px-5 py-3 text-sm text-white shadow-xl' : 'sr-only'}>
        {message}
      </p>
    </header>
  )
}
