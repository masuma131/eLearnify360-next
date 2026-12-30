import Link from 'next/link'

import Stax from '@/components/marketing/Stax'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      {/* Same blueprint grid as the landing hero */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />
      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-[1440px] items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-24 lg:px-8 lg:py-24">
        <Stax
          mood="stackUp"
          className="mx-auto w-48 sm:w-64 lg:order-last lg:w-full lg:max-w-md"
        />
        <div>
          <p className="text-lg font-medium text-brand-text">
            404: page not found
          </p>
          <h1 className="font-display mt-4 text-balance text-5xl leading-[1] text-slate-900 sm:text-6xl lg:text-7xl">
            This page fell apart. Let&apos;s get you back.
          </h1>
          <p className="mt-8 max-w-md text-pretty text-lg leading-8 text-slate-600">
            The link may be old, or the address may have a typo. Everything
            else is still in one piece.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="lg"
              className="h-14 rounded-full bg-brand px-8 text-base font-semibold text-brand-ink hover:bg-brand-hover"
            >
              <Link href="/">Back to home</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="glass h-14 rounded-full px-8 text-base font-semibold hover:bg-white/80"
            >
              <Link href="/work">See our work</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
