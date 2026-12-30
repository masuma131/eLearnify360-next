import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const metadata: Metadata = { title: 'Page not found' }

// The site and the Payload admin have separate root layouts, so Next.js can't
// pick one for unknown URLs. Catching them here shows our own not-found page
// with the navbar and footer. Real routes always win over this one.
export default function UnknownPage() {
  notFound()
}
