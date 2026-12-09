import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center bg-mist px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Not found</h1>
      <p className="mt-3 max-w-sm text-zinc-600">That page or order does not exist. It may have been typed wrong.</p>
      <Link href="/orders" className="mt-8 grid h-11 place-items-center bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:bg-brand">
        Go to orders
      </Link>
    </div>
  )
}
