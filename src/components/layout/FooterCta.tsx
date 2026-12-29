'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Button } from '@/components/ui/button'

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'

// Simple closing call to action at the top of the footer, on every page.
// Hidden on /contact, which is itself the call to action.
export default function FooterCta() {
  const pathname = usePathname()
  if (pathname === '/contact') return null

  return (
    <div className="border-b border-white/10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-16">
        <div>
          <h2 className="font-display text-balance text-3xl text-white sm:text-4xl">
            Have a course in mind?
          </h2>
          <p className="mt-3 max-w-xl text-pretty text-slate-400">
            A free 30-minute call is the quickest way to a clear plan and an
            honest estimate.
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-brand px-7 text-base font-semibold text-brand-ink hover:bg-brand-hover focus-visible:ring-offset-slate-950"
          >
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a free call
            </a>
          </Button>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 text-base font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Send a brief
          </Link>
        </div>
      </div>
    </div>
  )
}
