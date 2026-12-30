import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const STUDIO_IMAGE = '/images/about/team-collaboration.png'

export const metadata: Metadata = {
  title: 'About',
  description:
    'eLearnify360 is a custom eLearning studio in Toronto. One team builds interactive, LMS-ready courses people actually finish.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
}

const beliefs = [
  {
    before: 'A course only works if people ',
    mark: 'finish',
    after: ' it.',
    body: 'Your team is busy. We design short scenes and real decisions, so people stay with the course and remember what to do at work.',
  },
  {
    before: 'One team, start to ',
    mark: 'finish',
    after: '.',
    body: 'The people who storyboard your course also build it and get it ready for your LMS. Nothing gets lost between teams.',
  },
  {
    before: 'AI where it helps, ',
    mark: 'people',
    after: ' where it matters.',
    body: 'We use AI to speed up drafts and presenter video. Our team reviews all of it before it reaches your learners.',
  },
]

// Illustrated avatars (DiceBear "Notionists", generated to static SVGs).
// Swap `image` for real photos when available.
const team = [
  {
    name: 'Masuma B.',
    role: 'Co-founder',
    image: '/images/team/masuma-b.svg',
    tint: 'from-indigo-100 to-indigo-50',
  },
  {
    name: 'Saloni Bansal',
    role: 'Co-founder',
    image: '/images/team/saloni-bansal.svg',
    tint: 'from-violet-100 to-violet-50',
  },
]

const steps = [
  {
    title: 'Discovery',
    body: 'We learn about your audience, goals, and content. A short call is all it takes to get aligned on scope and direction.',
    number: 'text-indigo-300',
    titleColor: 'text-slate-900',
    textColor: 'text-slate-600',
  },
  {
    title: 'Storyboard',
    body: 'We map out the course structure and script. If you have existing content, we shape it into a learning flow. If not, we write it from scratch.',
    number: 'text-violet-300',
    titleColor: 'text-slate-900',
    textColor: 'text-slate-600',
  },
  {
    title: 'Build',
    body: "We design and develop the course using the right tool for your needs, whether that's Storyline, Rise, iSpring, or something else.",
    number: 'text-indigo-300',
    titleColor: 'text-slate-900',
    textColor: 'text-slate-600',
  },
  {
    title: 'Deliver',
    body: 'You receive a review-ready course. We incorporate feedback, finalise the build, and hand off files ready for your LMS.',
    number: 'text-violet-300',
    titleColor: 'text-slate-900',
    textColor: 'text-slate-700',
  },
]

const sectionTitle =
  'font-display text-balance text-4xl text-slate-900 sm:text-5xl'

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero: original layout, with the "who we are" content folded in */}
      <section className="relative overflow-hidden">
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
              eLearnify360 is an eLearning team in Toronto. We turn what your
              experts know into interactive, LMS-ready courses. No hand-offs, no
              agency layers: the people you talk to are the people who build it.
            </p>

            <dl
              style={{ animationDelay: '120ms' }}
              className="mt-10 grid max-w-2xl animate-rise gap-6 border-t border-slate-300/70 pt-8 motion-reduce:animate-none sm:grid-cols-3"
            >
              <div>
                <dt className="font-title text-base text-slate-900">
                  One team
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  Content, design, build, video, and LMS under one roof.
                </dd>
              </div>
              <div>
                <dt className="font-title text-base text-slate-900">
                  North America
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  HR and L&amp;D teams, from our base in Toronto.
                </dd>
              </div>
              <div>
                <dt className="font-title text-base text-slate-900">
                  Largest project
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  50 courses, delivered for a single client.
                </dd>
              </div>
            </dl>
          </div>

          <div
            style={{ animationDelay: '120ms' }}
            className="glass mx-auto w-full max-w-[440px] animate-rise rounded-[2rem] p-2.5 motion-reduce:animate-none lg:mr-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={STUDIO_IMAGE}
                alt="Three people reviewing course storyboards and a laptop at a desk, with the Toronto skyline behind them"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. What we believe: three glass cards */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <h2 className={sectionTitle}>What we believe</h2>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
            {beliefs.map((belief, i) => (
              <li
                key={belief.mark + i}
                className="glass grid gap-y-8 rounded-3xl p-8 lg:row-span-2 lg:grid-rows-subgrid lg:p-10"
              >
                <p className="text-balance text-2xl font-normal leading-snug tracking-[-0.015em] text-slate-800 lg:text-[1.75rem]">
                  {belief.before}
                  <span className="hero-mark" style={{ animation: 'none' }}>
                    {belief.mark}
                  </span>
                  {belief.after}
                </p>
                <p className="text-pretty border-t border-slate-300/70 pt-6 leading-7 text-slate-600">
                  {belief.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. The team (placeholder) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 className={sectionTitle}>The team</h2>
            <div className="mt-5 max-w-md space-y-4 text-pretty text-lg leading-8 text-slate-600">
              <p>
                eLearnify360 is led by its two co-founders. Masuma has spent
                over four years as an instructional designer and brings a
                background in software engineering, helping clients turn their
                expertise into courses that work.
              </p>
              <p>
                Saloni brings experience in eLearning development and in running
                the business side of every project. Together they lead the work
                and deliver it with the wider eLearnify360 team.
              </p>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {team.map((member) => (
              <li key={member.name} className="glass rounded-3xl p-2.5">
                <div
                  className={`relative aspect-square overflow-hidden rounded-[1.25rem] bg-gradient-to-b ${member.tint}`}
                >
                  <Image
                    src={member.image}
                    alt={`Illustrated portrait of ${member.name}`}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="object-contain object-bottom"
                  />
                </div>
                <div className="px-3 pb-3 pt-4">
                  <p className="font-title text-lg text-slate-900">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. How we work: four tinted step cards */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <h2 className={sectionTitle}>How we work</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} className="glass relative rounded-3xl p-8">
                <span
                  aria-hidden="true"
                  className={`font-display relative block text-5xl tabular-nums ${step.number}`}
                >
                  0{i + 1}
                </span>
                <h3
                  className={`font-title relative mt-5 text-2xl ${step.titleColor}`}
                >
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p
                  className={`relative mt-3 text-pretty leading-7 ${step.textColor}`}
                >
                  {step.body}
                </p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="glass absolute -right-[calc(2rem+1px)] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-brand-text lg:flex"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
