import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays } from 'lucide-react'

import { Button } from '@/components/ui/button'

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'

// PLACEHOLDER: stock photo standing in for a real studio or team photo
// (portrait, ~1100×1400).
const STUDIO_IMAGE =
  '/images/landing-page/industries/Collaborative Coding in a Bright Office.png'

export const metadata: Metadata = {
  title: 'About',
  description:
    'eLearnify360 is a custom eLearning studio in Toronto. One senior team builds interactive, LMS-ready courses people actually finish.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
}

const steps = [
  'Discovery call',
  'Storyboard you sign off',
  'Build, with weekly syncs',
  'Launch in your LMS',
]

function QuestionRow({
  question,
  children,
}: {
  question: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-6 border-t border-slate-200 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-20">
      <h2 className="font-display text-balance text-3xl leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {question}
      </h2>
      <div className="max-w-2xl text-pretty text-lg leading-8 text-slate-600 lg:pt-2 lg:text-xl lg:leading-9">
        {children}
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* First viewport */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-wash-indigo to-wash-violet">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-6 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-8 lg:py-24">
          <div>
            <h1 className="font-display animate-rise text-balance text-5xl leading-[1] text-slate-900 motion-reduce:animate-none sm:text-7xl lg:text-8xl">
              We build courses people <span className="hero-mark">finish</span>.
            </h1>
            <p
              style={{ animationDelay: '60ms' }}
              className="mt-8 max-w-xl animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none lg:text-xl lg:leading-9"
            >
              eLearnify360 is a custom eLearning studio in Toronto. One senior
              team turns your expertise into interactive, LMS-ready training.
            </p>
          </div>

          <div
            style={{ animationDelay: '120ms' }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[420px] animate-rise overflow-hidden rounded-3xl shadow-xl shadow-frame-glow/10 motion-reduce:animate-none lg:mr-0"
          >
            <Image
              src={STUDIO_IMAGE}
              alt="A small team working together at a desk"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover object-[40%_center]"
            />
          </div>
        </div>
      </section>

      {/* The buyer's questions */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <QuestionRow question="Who are you?">
            <p>
              A senior eLearning team based in Toronto, working with HR and
              L&amp;D teams across North America. We write, design, build, and
              publish your courses and training video, all within one team.
            </p>
          </QuestionRow>

          <QuestionRow question="Why trust you with our training?">
            <p>
              Because we judge a course by whether people finish it. We design
              short, scenario-based lessons around the decisions your people
              actually make, and every piece of AI-assisted content is checked
              by our team before you see it.
            </p>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/images/work/employee-onboarding.png"
                alt="A screen from an employee onboarding course we built"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </QuestionRow>

          <QuestionRow question="How do you work?">
            <ol className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-3">
              {steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-tint text-sm font-semibold tabular-nums text-brand-text">
                    {i + 1}
                  </span>
                  <span className="font-medium text-slate-900">{step}</span>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-slate-300 sm:inline"
                    >
                      /
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-6">
              You talk to the people doing the work at every stage. Most
              projects take three to six weeks.
            </p>
          </QuestionRow>

          <QuestionRow question="What happens next?">
            <p>
              Book a free 30-minute call. You&apos;ll leave with a clear plan
              and an honest estimate.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-full bg-brand px-8 text-base font-semibold text-brand-ink shadow-lg shadow-brand/30 hover:bg-brand-hover"
              >
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarDays className="h-5 w-5" />
                  Book a 30-min call
                </a>
              </Button>
              <Link
                href="/contact"
                className="text-base font-medium text-brand-text underline-offset-4 hover:underline"
              >
                or send us a brief
              </Link>
            </div>
          </QuestionRow>
        </div>
      </section>
    </>
  )
}
