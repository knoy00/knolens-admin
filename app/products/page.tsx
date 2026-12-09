import type { Metadata } from 'next'
import { ProductsTable } from '@/components/ProductsTable'
import { PageHead } from '@/components/ui'

export const metadata: Metadata = { title: 'Products' }

export default function Page() {
  return (
    <>
      <PageHead title="Products" body="Stock, units sold and revenue for each product over the last 12 months." />
      <ProductsTable />
    </>
  )
}
