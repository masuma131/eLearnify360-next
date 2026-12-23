import type { Metadata } from 'next'
import { Mail } from 'lucide-react'

import ContactForm from './ContactForm'

const EMAIL = 'info@elearnify360.com'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell us what you need to teach. Send a short brief and we reply within one business day.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
}

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-wash-indigo to-wash-violet">
      {/* Same blueprint grid as the landing hero */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />
      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-[1440px] items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:gap-24 lg:px-8 lg:py-24">
        <div>
          <h1 className="font-display animate-rise text-balance text-6xl leading-[0.98] text-slate-900 motion-reduce:animate-none sm:text-7xl lg:text-8xl">
            Get in touch
          </h1>
          <p
            style={{ animationDelay: '60ms' }}
            className="mt-8 max-w-md animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none"
          >
            Tell us what you need to teach and where your team is today.
            We&apos;ll help you shape it into a clear plan we can build.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            style={{ animationDelay: '120ms' }}
            className="mt-10 inline-flex animate-rise items-center gap-3 text-lg font-medium text-slate-900 underline-offset-4 transition-colors hover:text-brand-text-hover hover:underline motion-reduce:animate-none"
          >
            <Mail className="h-5 w-5 text-brand-text" />
            {EMAIL}
          </a>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
