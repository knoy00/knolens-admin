import type { Metadata } from 'next'
import { Raleway } from 'next/font/google'
import { Shell } from '@/components/Shell'
import './globals.css'

const raleway = Raleway({ subsets: ['latin'], variable: '--ff-raleway' })

export const metadata: Metadata = {
  title: { default: 'Overview | Knolens Admin', template: '%s | Knolens Admin' },
  description: 'Store admin for Knolens: orders, products, customers and revenue. Demo with mock data.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={raleway.variable}>
      <body className="bg-white font-sans text-zinc-900 antialiased">
        <a
          href="#main"
          className="sr-only z-[80] bg-zinc-950 px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
