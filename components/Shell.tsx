'use client'

import { useCallback, useRef, useState } from 'react'
import { Drawer, Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setOpen((was) => {
      if (was) menuBtn.current?.focus()
      return false
    })
  }, [])

  return (
    <div className="lg:flex">
      <Sidebar />
      <Drawer open={open} onClose={close} />
      <div className="min-w-0 flex-1">
        <aside aria-label="Demo notice" className="bg-mist px-5 py-2.5 text-center text-[13px] text-zinc-700 md:px-8">
          Demo store admin. All orders, customers and figures are mock data.
        </aside>
        <TopBar onMenu={() => setOpen(true)} menuOpen={open} menuBtn={menuBtn} />
        <main id="main" tabIndex={-1} className="mx-auto max-w-[1440px] px-5 pb-24 pt-6 outline-none md:px-8 md:pt-8 lg:px-12">
          {children}
        </main>
      </div>
    </div>
  )
}
