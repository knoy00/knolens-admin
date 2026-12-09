import type { Metadata } from 'next'
import { CustomersTable } from '@/components/CustomersTable'
import { PageHead } from '@/components/ui'

export const metadata: Metadata = { title: 'Customers' }

export default function Page() {
  return (
    <>
      <PageHead title="Customers" body="Everyone who has an account. Select a name to see their orders." />
      <CustomersTable />
    </>
  )
}
