import type { Metadata } from 'next'
import { OrdersTable } from '@/components/OrdersTable'
import { PageHead } from '@/components/ui'

export const metadata: Metadata = { title: 'Orders' }

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  return (
    <>
      <PageHead title="Orders" body="Every order from the last 12 months. Sort any column, search, or filter by status." />
      <OrdersTable key={q ?? ''} initialQuery={q ?? ''} />
    </>
  )
}
