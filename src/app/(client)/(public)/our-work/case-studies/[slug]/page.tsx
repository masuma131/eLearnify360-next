import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check, ChevronRight, ImageIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { caseStudies, caseStudyHref, getCaseStudy } from '@/data/case-studies'

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'

const sectionTitle =
  'font-display text-balance text-4xl text-slate-900 sm:text-5xl'

// Shown under "More work" until those case studies have pages of their own.
const moreWork = [
  {
    title: 'AI Fundamentals',
    meta: 'AI explainer video',
    image: '/images/work/ai-fundamentals.png',
    href: 'https://elearnify360-ai-fundamentals.netlify.app/',
  },
  {
    title: 'Introduction to Cryptocurrency',
    meta: 'Rise 360 course',
    image: '/images/work/intro-to-cryptocurrency.png',
    href: 'https://elearnify360-intro-to-cryptocurrency.netlify.app/',
  },
]

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  const url = caseStudyHref(study.slug)
  return {
    title: `${study.title} case study`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      url,
      ...(study.hero.image ? { images: [study.hero.image] } : {}),
    },
  }
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  return (
    <>
      {/* Hero */}
      <section>
        <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-14 lg:px-8 lg:pt-20">
          <nav
            aria-label="Breadcrumb"
            className="animate-rise motion-reduce:animate-none"
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
              <li>
                <Link href="/work" className="hover:text-brand-text">
                  Our work
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>Case studies</li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-slate-700">
                {study.title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <div>
              <h1
                style={{ animationDelay: '60ms' }}
                className="font-display animate-rise text-balance text-5xl leading-[1] text-slate-900 motion-reduce:animate-none sm:text-6xl lg:text-7xl"
              >
                {study.title}
              </h1>
              <p
                style={{ animationDelay: '120ms' }}
                className="mt-7 max-w-2xl animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none lg:text-xl lg:leading-9"
              >
                {study.summary}
              </p>
              <div
                style={{ animationDelay: '180ms' }}
                className="mt-9 flex animate-rise flex-col gap-3 motion-reduce:animate-none sm:flex-row"
              >
                {study.demoUrl && (
                  <Button
                    asChild
                    size="lg"
                    className="h-12 rounded-full bg-brand px-7 text-base font-semibold text-brand-ink hover:bg-brand-hover"
                  >
                    <a
                      href={study.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Try the live demo
                      <ArrowUpRight className="ml-1 h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </Button>
                )}
                <Button
                  asChild
                  size="lg"
                  variant={study.demoUrl ? 'outline' : 'default'}
                  className={
                    study.demoUrl
                      ? 'h-12 rounded-full px-7 text-base font-semibold'
                      : 'h-12 rounded-full bg-brand px-7 text-base font-semibold text-brand-ink hover:bg-brand-hover'
                  }
                >
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a free call
                  </a>
                </Button>
              </div>
            </div>

            <dl
              style={{ animationDelay: '180ms' }}
              className="grid animate-rise grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-300/70 pt-6 motion-reduce:animate-none"
            >
              {study.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-slate-500">{fact.label}</dt>
                  <dd className="font-title mt-1 text-base text-slate-900">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div
            style={{ animationDelay: '240ms' }}
            className="glass animate-rise rounded-[2rem] p-2.5 motion-reduce:animate-none lg:p-3"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              {study.hero.image ? (
                <Image
                  src={study.hero.image}
                  alt={study.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1440px) 95vw, 1380px"
                  className="object-cover"
                />
              ) : (
                <Placeholder label={study.hero.alt} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The brief */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <h2 className={sectionTitle}>The brief</h2>
          <div className="max-w-2xl space-y-5 text-pretty text-lg leading-8 text-slate-600">
            {study.brief.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Learning objectives */}
      {study.objectives && study.objectivesImage && (
        <section className="py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
            <div>
              <h2 className={sectionTitle}>
                Built around {study.objectives.length} learning objectives
              </h2>
              <ul className="mt-8 space-y-4">
                {study.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex gap-3 text-lg leading-7 text-slate-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-text">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
            <Screen
              {...study.objectivesImage}
              sizes="(max-width: 1024px) 95vw, 800px"
            />
          </div>
        </section>
      )}

      {/* How we built it: alternating screen and text */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <h2 className={sectionTitle}>How we built it</h2>
          <div className="mt-14 space-y-16 lg:space-y-24">
            {study.approach.map((step, i) => (
              <div
                key={step.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <Screen
                    image={step.image}
                    alt={step.alt}
                    sizes="(max-width: 1024px) 95vw, 680px"
                  />
                </div>
                <div className="max-w-xl">
                  <h3 className="font-display-sub text-balance text-2xl leading-snug text-slate-900 sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-5 text-pretty text-lg leading-8 text-slate-600">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inside the course */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className={sectionTitle}>More from inside the course</h2>
            {study.demoUrl && (
              <a
                href={study.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden shrink-0 items-center gap-1.5 font-semibold text-brand-text hover:text-brand-text-hover sm:inline-flex"
              >
                Try the live demo
                <ArrowUpRight className="h-4 w-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {study.gallery.map((shot) => (
              <li key={shot.alt}>
                <figure>
                  <Screen
                    image={shot.image}
                    alt={shot.alt}
                    sizes="(max-width: 640px) 95vw, 680px"
                  />
                  <figcaption className="mt-3 px-1 text-sm text-slate-600">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The result */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <h2 className={sectionTitle}>The result</h2>
          <div className="max-w-2xl">
            {study.resultPoints && (
              <ul className="space-y-4">
                {study.resultPoints.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-pretty text-xl leading-8 text-slate-800"
                  >
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-text">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {study.result.length > 0 && (
              <div className="mt-5 space-y-5 text-pretty text-lg leading-8 text-slate-600 first:mt-0">
                {study.result.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Headline numbers */}
      {study.stats && (
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-slate-300/70 pt-10 lg:grid-cols-4">
              {study.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-base text-slate-600">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-4xl leading-none text-[#1e1b4b] sm:text-5xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* What our client said */}
      {study.quote && (
        <section className="py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
            <h2 className={sectionTitle}>What our client said</h2>
            <figure className="glass max-w-2xl rounded-3xl p-8 lg:p-10">
              <blockquote className="font-display-sub text-balance text-2xl leading-snug text-slate-800">
                “{study.quote.text}”
              </blockquote>
              <figcaption className="mt-5 text-slate-600">
                <span className="font-title text-slate-900">
                  {study.quote.name}
                </span>
                <span aria-hidden="true"> · </span>
                {study.quote.role}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* Closing call to action */}
      {study.cta && (
        <section className="py-8 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
            <div className="glass flex flex-col items-start gap-6 rounded-[2rem] px-8 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-14">
              <div>
                <h2 className="font-display text-balance text-3xl text-slate-900 sm:text-4xl">
                  {study.cta.title}
                </h2>
                <p className="mt-3 text-pretty text-lg leading-8 text-slate-600">
                  {study.cta.body}
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="h-14 shrink-0 rounded-full bg-brand px-8 text-base font-semibold text-brand-ink shadow-lg shadow-brand/30 hover:bg-brand-hover"
              >
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a free call
                </a>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* More work */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className={sectionTitle}>More work</h2>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-text hover:text-brand-text-hover"
            >
              See all our work
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {moreWork.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group block rounded-3xl p-2.5 transition-shadow hover:shadow-xl hover:shadow-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 95vw, 680px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-4">
                    <div>
                      <p className="font-title text-lg text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{item.meta}</p>
                    </div>
                    <span className="inline-flex flex-shrink-0 items-center gap-1 text-sm font-semibold text-brand-text group-hover:text-brand-text-hover">
                      Try the demo
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

// A course screen in the site's frosted frame.
function Screen({
  image,
  alt,
  sizes,
}: {
  image: string
  alt: string
  sizes: string
}) {
  return (
    <div className="glass rounded-3xl p-2">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <Placeholder label={alt} />
        )}
      </div>
    </div>
  )
}

// Stand-in until the real screenshot is added (image: '' in the data).
function Placeholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-brand-line bg-gradient-to-br from-wash-indigo to-wash-violet p-6 text-center">
      <ImageIcon aria-hidden="true" className="h-8 w-8 text-brand-text/60" />
      <p className="max-w-xs text-sm font-medium text-slate-600">[{label}]</p>
    </div>
  )
}
