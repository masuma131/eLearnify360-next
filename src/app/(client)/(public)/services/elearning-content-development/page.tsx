import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, ChevronRight, Plus } from 'lucide-react'

import LoopVideo from '@/components/marketing/LoopVideo'
import { Button } from '@/components/ui/button'

import TransformStrip from './TransformStrip'

export const metadata: Metadata = {
  title: 'eLearning content development',
  description:
    'Instructional design, storyboarding, custom courses, simulations, quizzes and assessments. eLearnify360 turns what your experts know into interactive courses people finish.',
  alternates: { canonical: '/services/elearning-content-development' },
  openGraph: { url: '/services/elearning-content-development' },
}

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'
const VID = '/videos/landing-page/start-screen-videos'
const clip = (name: string) => ({
  src: `${VID}/${name}.mp4`,
  poster: `${VID}/posters/${name}.webp`,
})

const sectionTitle =
  'font-display text-balance text-4xl text-slate-900 sm:text-5xl'

const storyboardFrames = [
  'Welcome',
  'Why it matters',
  'Spot the phish',
  'Check the sender',
  'Report it',
  'Knowledge check',
]

const steps = [
  {
    title: 'Discovery',
    body: 'A short call to agree on your audience, goals, and scope.',
    deliverable: 'A proposal with scope, milestones, and timeline',
  },
  {
    title: 'Storyboard',
    body: 'We shape your content into a learning flow, or write it from scratch.',
    deliverable: 'A script and storyboard to review',
  },
  {
    title: 'Build',
    body: 'We build in Storyline 360, Rise 360, or custom code.',
    deliverable: 'Review builds, with your feedback rounds',
  },
  {
    title: 'Deliver',
    body: 'We finalise the course and test it for your LMS.',
    deliverable: 'A SCORM or xAPI package, plus source files',
  },
]

const examples = [
  {
    title: 'Cybersecurity Awareness Training',
    meta: '40 min · 3 modules',
    image: '/images/work/cybersecurity-awareness.png',
    demoUrl: 'https://elearnify360-cybersecurity-awareness.netlify.app/',
  },
  {
    title: 'Office Ergonomics 360° Scenario',
    meta: '30 min · 3 scenarios',
    image: '/images/work/office-ergonomics.png',
    demoUrl: 'https://elearnify360-office-ergonomics.netlify.app/',
  },
  {
    title: 'Fall Protection',
    meta: '30 min · 1 module',
    image: '/images/work/fall-protection.png',
    demoUrl: 'https://elearnify360-fall-protection-module.netlify.app/',
  },
]

const faqs = [
  {
    q: 'Do we need our content ready before we start?',
    a: 'No. If you have existing materials, such as policies, slide decks, or recordings, we shape them into a learning flow. If not, we research and write the content with your subject-matter experts.',
  },
  {
    q: 'How long does a course take?',
    a: 'It depends on the length of the course and how interactive it is. Your proposal sets out a timeline with milestones, and the schedule also depends on how quickly reviews come back.',
  },
  {
    q: 'Which tools do you build in?',
    a: 'Mostly Articulate Storyline 360 and Rise 360, and iSpring or custom code when a project needs it. We recommend the right tool for your content and your LMS.',
  },
  {
    q: 'Will the course work in our LMS?',
    a: 'Yes. We publish as SCORM 1.2, SCORM 2004, or xAPI and test the package before delivery, so completions and scores report correctly.',
  },
  {
    q: 'Who owns the finished course?',
    a: 'You do. Once the project is paid in full, the final course and its source files are yours to use, edit, and update.',
  },
]

export default function ElearningContentDevelopmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:px-8 lg:py-20">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="animate-rise motion-reduce:animate-none"
            >
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                <li>
                  <Link href="/#services" className="hover:text-brand-text">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="text-slate-700">
                  eLearning content development
                </li>
              </ol>
            </nav>
            <h1
              style={{ animationDelay: '60ms' }}
              className="font-display mt-6 animate-rise text-balance text-5xl leading-[1] text-slate-900 motion-reduce:animate-none sm:text-6xl lg:text-7xl"
            >
              Turn raw expertise into a course people{' '}
              <span className="hero-mark">finish</span>.
            </h1>
            <p
              style={{ animationDelay: '120ms' }}
              className="mt-7 max-w-xl animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none lg:text-xl lg:leading-9"
            >
              We design the learning, write the content, and storyboard every
              screen, then build interactive courses with simulations, quizzes,
              and assessments.
            </p>
            <div
              style={{ animationDelay: '180ms' }}
              className="mt-9 flex animate-rise flex-col gap-3 motion-reduce:animate-none sm:flex-row"
            >
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-brand px-7 text-base font-semibold text-brand-ink hover:bg-brand-hover"
              >
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a free call
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full px-7 text-base font-semibold"
              >
                <Link href="#examples">See example courses</Link>
              </Button>
            </div>
          </div>

          <div
            style={{ animationDelay: '120ms' }}
            className="glass animate-rise rounded-[2rem] p-2.5 motion-reduce:animate-none"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-slate-900">
              <LoopVideo
                {...clip('360-course-video')}
                label="360-degree office scenario from our Office Ergonomics course"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* From notes to course */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className={sectionTitle}>
              From your notes to a finished course
            </h2>
            <p className="mt-5 text-pretty text-lg leading-8 text-slate-600">
              Here is one policy point on its way to becoming an interactive
              screen.
            </p>
          </div>
          <div className="mt-12">
            <TransformStrip />
          </div>
          <p className="mt-8 text-sm text-slate-500">
            Illustrative example based on our How to Spot a Phishing Email
            course.
          </p>
        </div>
      </section>

      {/* What's included: real course output, varied sizes */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <h2 className={sectionTitle}>What&apos;s included</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-6">
            <IncludedCard
              className="lg:col-span-4"
              title="Custom courses"
              body="Interactive courses built in Storyline 360, Rise 360, or custom code, designed around your brand and your learners."
              caption="From our Effective Communication Skills course"
              mediaClass="aspect-[5/4] lg:aspect-[16/9]"
            >
              <LoopVideo
                {...clip('communication-2')}
                label="Introduction and learning objectives screen of a communication course"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </IncludedCard>

            <IncludedCard
              className="lg:col-span-2"
              title="Quizzes and assessments"
              body="Knowledge checks and graded assessments that report scores to your LMS."
              mediaClass="aspect-[5/4] lg:aspect-auto lg:flex-1"
            >
              <LoopVideo
                {...clip('storyline-quiz')}
                label="Multiple-choice quiz question with an animated presenter"
                className="absolute inset-0 h-full w-full bg-[#161616] object-contain"
              />
            </IncludedCard>

            <IncludedCard
              className="lg:col-span-2"
              title="Simulations"
              body="Branching scenarios where learners practise decisions safely before they face them at work."
              mediaClass="aspect-[4/3]"
            >
              <LoopVideo
                {...clip('communication')}
                label="Scenario activity with a presenter introducing workplace situations"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </IncludedCard>

            <IncludedCard
              className="lg:col-span-2"
              title="Instructional design"
              body="We define what learners need to do differently, then design each activity to practise it, not just read about it."
              mediaClass="aspect-[4/3]"
            >
              <LoopVideo
                {...clip('compliance-flashcard')}
                label="Click-to-explore cards from a code of conduct course"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </IncludedCard>

            <IncludedCard
              className="lg:col-span-2"
              title="Storyboarding"
              body="Visuals, on-screen text, narration, and interactions for every screen, signed off before the build starts."
              mediaClass="aspect-[4/3]"
            >
              <StoryboardGrid />
            </IncludedCard>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <h2 className={sectionTitle}>How it works</h2>
          <ol className="glass mt-12 grid overflow-hidden rounded-3xl md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col border-white/80 p-8 max-lg:[&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-r md:max-lg:[&:nth-child(odd)]:border-r"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-4xl tabular-nums text-brand-text/40"
                >
                  {i + 1}
                </span>
                <h3 className="font-title mt-4 text-2xl text-slate-900">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-pretty leading-7 text-slate-600">
                  {step.body}
                </p>
                <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-brand-tint/70 px-4 py-3 text-sm leading-6 text-slate-700">
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 flex-shrink-0 text-brand-text"
                  />
                  <span>
                    <span className="sr-only">You receive: </span>
                    {step.deliverable}
                  </span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Example courses */}
      <section id="examples" className="scroll-mt-24 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className={sectionTitle}>Try a course we built</h2>
            <Link
              href="/work"
              className="hidden shrink-0 items-center gap-1.5 font-semibold text-brand-text hover:text-brand-text-hover sm:inline-flex"
            >
              See all our work
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {examples.map((ex) => (
              <li key={ex.title}>
                <a
                  href={ex.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group block h-full rounded-3xl p-2.5 transition-shadow hover:shadow-xl hover:shadow-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image
                      src={ex.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 90vw, 30vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3 px-3 pb-3 pt-4 xl:flex-row xl:items-end xl:justify-between xl:gap-4">
                    <div>
                      <p className="font-title text-lg text-slate-900">
                        {ex.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{ex.meta}</p>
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

      {/* Testimonial */}
      <section className="py-16 lg:py-24">
        <figure className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <blockquote className="font-display-sub text-balance text-2xl leading-snug text-slate-800 sm:text-3xl">
            “[eLearnify360] helped me organize and make my course meaningful and
            flowing in ways I had not properly realized before.”
          </blockquote>
          <figcaption className="mt-6 text-slate-600">
            <span className="font-title text-slate-900">David Grover</span>
            <span aria-hidden="true"> · </span>
            United States
          </figcaption>
        </figure>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <h2 className={sectionTitle}>Questions</h2>
          <div className="glass divide-y divide-white/80 rounded-3xl px-6 lg:px-8">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg text-left text-lg font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 flex-shrink-0 text-brand-text transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-pretty leading-7 text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function IncludedCard({
  title,
  body,
  caption,
  className = '',
  mediaClass,
  children,
}: {
  title: string
  body: string
  caption?: string
  className?: string
  mediaClass: string
  children: React.ReactNode
}) {
  return (
    <article className={`glass flex flex-col rounded-3xl p-2.5 ${className}`}>
      <div
        className={`relative overflow-hidden rounded-2xl bg-slate-100 ${mediaClass}`}
      >
        {children}
      </div>
      <div className="px-4 pb-4 pt-5 lg:px-5">
        <h3 className="font-title text-xl text-slate-900">{title}</h3>
        <p className="mt-2 max-w-xl text-pretty leading-7 text-slate-600">
          {body}
        </p>
        {caption && <p className="mt-3 text-sm text-slate-500">{caption}</p>}
      </div>
    </article>
  )
}

// A storyboard drawn as what it is: an ordered set of approved screens.
function StoryboardGrid() {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-2.5 bg-gradient-to-br from-indigo-50 to-violet-50 p-4 sm:gap-3 sm:p-5">
      {storyboardFrames.map((frame, i) => (
        <div
          key={frame}
          className="flex flex-col justify-between rounded-xl border border-white bg-white/90 p-2.5 shadow-sm shadow-slate-900/5 sm:p-3"
        >
          <span className="text-[0.6875rem] tabular-nums text-slate-400">
            Screen {i + 1}
          </span>
          <span className="text-xs font-medium leading-tight text-slate-800 sm:text-sm">
            {frame}
          </span>
          <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-emerald-700">
            <Check aria-hidden="true" className="h-3 w-3" />
            Approved
          </span>
        </div>
      ))}
    </div>
  )
}
