'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Pause,
  Play,
  PlayCircle,
  ShieldCheck,
  X,
} from 'lucide-react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion'

import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { Button } from '@/components/ui/button'

const ease = [0.22, 1, 0.36, 1] as const

const VID = '/videos/landing-page/start-screen-videos'

const galleryColumnOne = [
  `${VID}/360-course-video.mp4`,
  `${VID}/communication.mp4`,
  `${VID}/storyline-quiz.mp4`,
]

const galleryColumnTwo = [
  `${VID}/compliance-flashcard.mp4`,
  `${VID}/falls-course-video.mp4`,
  `${VID}/communication-2.mp4`,
]

// Sub-service `href`s are placeholders — point them at the real service pages.
const whatWeDo = [
  {
    title: 'Content development',
    heading:
      'Turn raw expertise into a clear, ready-to-build course blueprint.',
    description:
      'From research to storyboard, we shape your knowledge into a structured, script-ready plan your course can actually be built from.',
    services: [
      { label: 'Content writing', href: '/services/content-writing' },
      { label: 'Storyboarding', href: '/services/storyboarding' },
      {
        label: 'Curriculum structuring',
        href: '/services/curriculum-structuring',
      },
      { label: 'Instructional design', href: '/services/instructional-design' },
    ],
  },
  {
    title: 'Learning development',
    heading: 'Build interactive courses learners actually finish.',
    description:
      "We develop engaging, interactive courses in the industry's leading authoring tools — ready to deploy on any LMS.",
    services: [
      {
        label: 'Online course creation',
        href: '/services/online-course-creation',
      },
      { label: 'Articulate Storyline 360', href: '/services/storyline-360' },
      { label: 'Rise 360 development', href: '/services/rise-360' },
      { label: 'iSpring development', href: '/services/ispring' },
      { label: 'Rapid e-learning', href: '/services/rapid-elearning' },
      {
        label: 'Blended learning solutions',
        href: '/services/blended-learning',
      },
    ],
  },
  {
    title: 'AI explainer video production',
    heading: 'Bring complex topics to life with modern video.',
    description:
      'From AI presenters to animated explainers, we produce professional video that makes your content click.',
    services: [
      { label: 'AI avatar videos', href: '/services/ai-avatar-videos' },
      { label: 'Animated explainers', href: '/services/animated-explainers' },
      { label: 'Whiteboard videos', href: '/services/whiteboard-videos' },
      { label: 'Voiceover & narration', href: '/services/voiceover' },
    ],
  },
  {
    title: 'LMS integration',
    heading: 'Get your course live, hosted, and fully tracked.',
    description:
      'We configure, brand, and publish your course to your LMS — set up and ready for learners from day one.',
    services: [
      { label: 'LMS setup & configuration', href: '/services/lms-setup' },
      { label: 'SCORM / xAPI packaging', href: '/services/scorm-packaging' },
      { label: 'Course hosting', href: '/services/course-hosting' },
      { label: 'Tracking & reporting', href: '/services/tracking-reporting' },
      { label: 'LMS consulting', href: '/services/lms-consulting' },
    ],
  },
]

// Placeholder demo media — swap for the real "how it works" video later.
const DEMO_POSTER = '/images/work/sales-ai-system.png'
const DEMO_VIDEO = '/videos/sales-ai-system.mp4'

const INDUSTRY_IMG = '/images/landing-page/industries'

// Broad target industries. Photos live in /public/images/landing-page/industries/.
const industries = [
  {
    name: 'Real Estate',
    src: `${INDUSTRY_IMG}/Modern Office Consultation Trio.png`,
    icon: Building2,
    blurb:
      'Onboarding and sales enablement that gets new agents productive faster.',
  },
  {
    name: 'Healthcare',
    src: `${INDUSTRY_IMG}/Doctor Consults Patient in Bright Clinic.png`,
    icon: HeartPulse,
    blurb:
      'Compliance, clinical education, and system rollouts built for accuracy and demanding care environments.',
  },
  {
    name: 'Finance & Banking',
    src: `${INDUSTRY_IMG}/Collaborative Financial Strategy Meeting.png`,
    icon: Landmark,
    blurb:
      'Regulatory, AML, and product training that stands up to audits and scales with your teams.',
  },
  {
    name: 'Construction',
    src: `${INDUSTRY_IMG}/Construction Team Reviewing Blueprints.png`,
    icon: HardHat,
    blurb:
      'Safety, certification, and site-ready training that keeps crews compliant and protected.',
  },
  {
    name: 'Non-Profit',
    src: `${INDUSTRY_IMG}/Collaborative Volunteer Team Meeting.png`,
    icon: HeartHandshake,
    blurb:
      'Volunteer, donor, and program training delivered affordably at scale.',
  },
  {
    name: 'HR & Compliance',
    src: `${INDUSTRY_IMG}/Focused Office Compliance Review.png`,
    icon: ShieldCheck,
    blurb:
      'Onboarding, policy, and mandatory training your whole workforce actually completes.',
  },
  {
    name: 'Manufacturing',
    src: `${INDUSTRY_IMG}/Engineers Collaborating on the Factory Floor.png`,
    icon: Factory,
    blurb:
      'Process, equipment, and safety training standardized across every plant and shift.',
  },
  {
    name: 'Technology',
    src: `${INDUSTRY_IMG}/Collaborative Coding in a Bright Office.png`,
    icon: Cpu,
    blurb:
      'Product, onboarding, and enablement courses that keep fast-moving teams aligned.',
  },
]

// Placeholder case studies — swap copy, images, links, and demo URLs.
const caseStudies = [
  {
    title: 'Cybersecurity awareness training course',
    category: 'E-learning courses',
    description:
      'An interactive, scenario-based course covering phishing, MFA, and safe data handling — built in Storyline with branching assessments.',
    image: '/images/work/cybersecurity-awareness.png',
    href: '/work',
    // TODO: point at each case study's own page.
    learnMoreHref: '#',
    demoUrl: 'https://elearnify360-cybersecurity-awareness.netlify.app/',
  },
  {
    title: 'AI fundamentals microlearning series',
    category: 'AI explainer videos',
    description:
      'A short introductory series with Synthesia AI avatars and NotebookLM cinematic visuals, assembled in Articulate Storyline.',
    image: '/images/work/ai-fundamentals.png',
    href: '/work',
    // TODO: point at each case study's own page.
    learnMoreHref: '#',
    demoUrl: 'https://elearnify360-ai-fundamentals.netlify.app/',
  },
  {
    title: 'Introduction to cryptocurrency course',
    category: 'Interactive courses',
    description:
      'A beginner-friendly Rise 360 course covering blockchain fundamentals, digital currencies, and real-world applications.',
    image: '/images/work/intro-to-cryptocurrency.png',
    href: '/work',
    // TODO: point at each case study's own page.
    learnMoreHref: '#',
    demoUrl: 'https://elearnify360-intro-to-cryptocurrency.netlify.app/',
  },
]

const faqs = [
  {
    q: 'How long does it take to build a course?',
    a: 'Most courses take three to six weeks depending on length and complexity. If you need it faster, we can discuss a rush timeline on your discovery call.',
  },
  {
    q: 'Do I need my content ready before we start?',
    a: 'No. We can work from your existing materials, notes, or videos — or write everything from scratch using AI-assisted research and writing.',
  },
  {
    q: 'How is AI used in your e-learning and media production?',
    a: 'We use AI avatars for presenter videos, AI-assisted research and scripting, and in-course chatbots — always reviewed by our team for accuracy and quality.',
  },
  {
    q: 'What tools do you build courses with?',
    a: 'Mainly Articulate Storyline 360 and Rise 360, plus iSpring, Synthesia for AI avatar video, NotebookLM for cinematic explainers, and custom code when a project needs it.',
  },
  {
    q: 'Can you set up and host the course on our LMS?',
    a: "Yes. We configure and brand your LMS and publish your course so it's ready for learners from day one. We can also advise on choosing an LMS if you don't have one.",
  },
  {
    q: 'How much does a custom course cost?',
    a: 'It depends on length, complexity, and the tools involved. The best first step is a free discovery call where we give a clear estimate based on what you actually need.',
  },
]

// Placeholder testimonials — swap for real client quotes.
const testimonials = [
  {
    quote:
      "Everyone at eLearnify360 stands out for their professionalism, creativity, willingness to troubleshoot, and communication. We couldn't hope for a better collaboration partner.",
    name: 'Amaya Cervino',
    org: 'University of Southern California',
  },
  {
    quote:
      'They took my messy notes and turned them into a course my team actually goes back to. Completion rates went up and the feedback from clients completely changed.',
    name: 'James Miller',
    org: 'Real Estate Brokerage, Toronto',
  },
  {
    quote:
      'What they delivered looks like something a proper company built, not a side project. The AI presenter videos were a completely different level from what I expected.',
    name: 'Priya Shah',
    org: 'Leadership Coach, London',
  },
]

// Client names (text for now) — swap for real logos later.
const brands = [
  'Clarity Financial',
  'Power of Brown Money',
  'Tribal Impact',
  'The English Institute',
  'VISPERIO Performance',
  'QSE Institute',
  'Rise Real Estate Academy',
  'Allied Universal',
]

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="min-h-screen bg-white text-slate-950">
        <HeroSection />
        <BenefitsBar />
        <WhatWeDo />
        <Industries />
        <CaseStudies />
        <DemoSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </MotionConfig>
  )
}

function TypewriterWord({
  word,
  delay = 800,
}: {
  word: string
  delay?: number
}) {
  const shouldReduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion, delay])

  useEffect(() => {
    if (shouldReduceMotion || !started || count >= word.length) return
    const timer = setTimeout(() => setCount((c) => c + 1), 180)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion, started, count, word.length])

  if (shouldReduceMotion) return <>{word}</>

  return (
    <>
      <span className="sr-only">{word}</span>
      <span aria-hidden>
        {word.slice(0, count)}
        <span className="animate-caret font-light text-signature-violet">
          |
        </span>
      </span>
    </>
  )
}

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src)

// First-frame stills in /posters (WebP): shown before playback and to
// reduced-motion visitors, so paused tiles are never blank.
const posterFor = (src: string) =>
  src.replace(/\/([^/]+)\.(mp4|webm|mov)$/i, '/posters/$1.webp')

function GalleryColumn({
  items,
  direction,
  paused,
}: {
  items: string[]
  direction: 'up' | 'down'
  paused: boolean
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-4 pb-4 motion-reduce:animate-none ${
        direction === 'up' ? 'animate-gallery-up' : 'animate-gallery-down'
      } ${paused ? '[animation-play-state:paused]' : ''}`}
    >
      {[...items, ...items].map((src, index) => (
        <div
          key={`${src}-${index}`}
          className="relative h-[280px] w-full flex-shrink-0 overflow-hidden rounded-2xl border border-white/50 shadow-xl shadow-indigo-950/10"
        >
          {isVideo(src) ? (
            <video
              src={src}
              poster={posterFor(src)}
              loop
              muted
              playsInline
              preload="none"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Image
              src={src}
              alt="Course preview"
              fill
              sizes="(max-width: 1024px) 0px, 25vw"
              className="object-cover"
            />
          )}
        </div>
      ))}
    </div>
  )
}

function HeroSection() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  // null = follow the reduced-motion preference; true/false = visitor's explicit choice.
  const [playChoice, setPlayChoice] = useState<boolean | null>(null)
  // null until the observer reports. The columns may start moving on first
  // paint (pure CSS), but videos only play once the reel is confirmed visible.
  // On phones the reel is display:none, never intersects, and loads no video.
  const [inView, setInView] = useState<boolean | null>(null)
  const playing = playChoice ?? !shouldReduceMotion
  const running = playing && inView === true
  const columnsPaused = !playing || inView === false

  // Track whether the hero is on screen so the reel never runs off-screen.
  useEffect(() => {
    const el = galleryRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Videos follow the same running state as the scrolling columns.
  useEffect(() => {
    const el = galleryRef.current
    if (!el) return
    el.querySelectorAll('video').forEach((video) => {
      if (running) video.play().catch(() => {})
      else video.pause()
    })
  }, [running])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-wash-indigo to-wash-violet">
      {/* Square grid background (kept from previous design) */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(45,27,105,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,27,105,0.06)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />

      {/* Infinite scrolling gallery — right half, desktop only. Server-rendered
          so it arrives with the headline, and fades in on the same beat. */}
      <div
        ref={galleryRef}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 animate-rise overflow-hidden px-4 motion-reduce:animate-none lg:block"
      >
        <div className="flex h-full items-start gap-4">
          <GalleryColumn
            items={galleryColumnOne}
            direction="up"
            paused={columnsPaused}
          />
          <GalleryColumn
            items={galleryColumnTwo}
            direction="down"
            paused={columnsPaused}
          />
        </div>
        {/* Top & bottom fades to blend into the background */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-wash-violet to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-wash-violet to-transparent" />

        {/* Reel control (WCAG 2.2.2: moving content can be paused) */}
        <button
          type="button"
          onClick={() => setPlayChoice(!playing)}
          aria-label={playing ? 'Pause course reel' : 'Play course reel'}
          className="pointer-events-auto absolute bottom-6 right-8 z-10 inline-flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur transition-colors duration-150 hover:bg-white hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current" />
          )}
          {playing ? 'Pause reel' : 'Play reel'}
        </button>
      </div>

      {/* Left content */}
      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1440px] items-center px-6 lg:min-h-[calc(100vh-6rem)] lg:px-8">
        <div className="max-w-xl py-16 lg:max-w-2xl">
          <h1
            style={{ animationDelay: '50ms' }}
            className="animate-rise text-balance text-6xl font-normal italic leading-[0.98] tracking-tight motion-reduce:animate-none sm:text-7xl lg:text-8xl"
          >
            <span className="bg-gradient-to-br from-signature-indigo via-signature-violet to-signature-fuchsia bg-clip-text text-transparent">
              Your course
              <br />
              on <TypewriterWord word="demand" />
            </span>
            <span className="sr-only"> — custom eLearning courses</span>
          </h1>

          <p
            style={{ animationDelay: '100ms' }}
            className="mt-8 max-w-lg animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none"
          >
            <span className="font-semibold text-slate-900">
              Not another slide deck. A real learning product.
            </span>{' '}
            Work directly with a senior team that turns your expertise into
            interactive, LMS-ready courses — storyboard, design, AI media, and
            build without agency layers or handoffs.
          </p>

          <div
            style={{ animationDelay: '150ms' }}
            className="mt-10 flex animate-rise flex-col gap-4 motion-reduce:animate-none sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="shadow-brand/30 hover:shadow-brand/40 h-14 rounded-full bg-brand px-8 text-base font-semibold text-white shadow-lg hover:bg-brand-hover hover:shadow-xl"
            >
              <a
                href="https://calendly.com/elearnify360/30min"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarDays className="h-5 w-5" />
                Book a 30-min call
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 rounded-full bg-white/70 px-8 text-base font-semibold backdrop-blur"
            >
              <Link href="/work">
                <PlayCircle className="h-5 w-5" />
                See how it works
              </Link>
            </Button>
          </div>

          <div
            style={{ animationDelay: '200ms' }}
            className="mt-12 animate-rise motion-reduce:animate-none"
          >
            <p className="text-sm font-semibold text-slate-700">
              Senior team · Weekly syncs · 3–6 week delivery · LMS-ready
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function BenefitsBar() {
  return (
    <section className="border-b border-slate-200 bg-white">
      {/* Trusted-by brand marquee */}
      <div className="py-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
          Trusted by teams that refuse mediocre training
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-scroll items-center gap-16 pr-16 motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:max-w-[1440px] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-4 motion-reduce:px-6">
            {[...brands, ...brands].map((brand, index) => (
              <span
                key={`${brand}-${index}`}
                aria-hidden={index >= brands.length || undefined}
                className={`whitespace-nowrap text-xl font-bold tracking-tight text-slate-500 transition-colors duration-300 hover:text-slate-700 sm:text-2xl ${
                  index >= brands.length ? 'motion-reduce:hidden' : ''
                }`}
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent motion-reduce:hidden sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent motion-reduce:hidden sm:w-28" />
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  const [active, setActive] = useState(0)
  const item = whatWeDo[active]

  return (
    <section className="bg-white pb-16 pt-16 lg:pb-16 lg:pt-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease }}
            className="text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl"
          >
            What we do
          </motion.h2>
          <Link
            href="/about"
            className="mt-3 hidden shrink-0 items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-hover hover:underline sm:inline-flex"
          >
            More about us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          {/* Tabs */}
          <div className="space-y-3">
            {whatWeDo.map((tab, index) => {
              const isActive = index === active
              return (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-5 text-left transition-colors duration-200 ${
                    isActive
                      ? 'shadow-brand/10 border-brand bg-brand-tint shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`text-lg font-semibold sm:text-xl ${
                      isActive ? 'text-brand' : 'text-slate-800'
                    }`}
                  >
                    {tab.title}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? 'bg-brand text-white'
                        : 'bg-brand-tint text-brand'
                    }`}
                  >
                    {isActive ? (
                      <ArrowDownRight className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Detail */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <h3 className="text-balance text-2xl font-medium italic leading-snug text-slate-800 sm:text-3xl lg:text-4xl">
              {item.heading}
            </h3>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">
              {item.description}
            </p>
            <p className="mt-9 text-sm font-medium text-slate-500">Services</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {item.services.map((service) => (
                <Link
                  key={service.label}
                  href={service.href}
                  className="rounded-lg bg-brand-tint px-4 py-2 text-sm font-medium text-brand-hover transition-colors hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const pausedRef = useRef(false)
  const resumeTimerRef = useRef<number | undefined>(undefined)

  // Auto-advance the strip (~42px/s, frame-rate independent) while it's on
  // screen and the visitor isn't interacting with it; loops seamlessly.
  useEffect(() => {
    if (shouldReduceMotion) return
    const el = scrollerRef.current
    if (!el) return
    let raf = 0
    let last = 0
    let offset = el.scrollLeft
    const step = (time: number) => {
      const dt = last ? Math.min(time - last, 50) : 16
      last = time
      if (!pausedRef.current) {
        // Pick up wherever the visitor left it after a manual scroll.
        if (Math.abs(el.scrollLeft - offset) > 2) offset = el.scrollLeft
        offset += dt * 0.042
        const half = el.scrollWidth / 2
        if (offset >= half) offset -= half
        el.scrollLeft = offset
      }
      raf = requestAnimationFrame(step)
    }
    const start = () => {
      if (raf) return
      last = 0
      offset = el.scrollLeft
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : stop()
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      stop()
      window.clearTimeout(resumeTimerRef.current)
    }
  }, [shouldReduceMotion])

  const hold = () => {
    window.clearTimeout(resumeTimerRef.current)
    pausedRef.current = true
  }
  const resumeAfter = (ms: number) => {
    window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false
    }, ms)
  }

  const nudge = (direction: number) => {
    hold()
    scrollerRef.current?.scrollBy({ left: direction * 380, behavior: 'smooth' })
    resumeAfter(3000)
  }

  return (
    <section className="bg-slate-50 pb-20 pt-10 lg:pb-24 lg:pt-14">
      {/* Signature violet → light action blue, for icons on the dark photo scrim */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="industryIconGradient" x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              style={{ stopColor: 'var(--signature-violet)' }}
            />
            <stop offset="100%" style={{ stopColor: 'var(--brand-accent)' }} />
          </linearGradient>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="max-w-3xl text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl"
        >
          Built for the industries where training has to be right.
        </motion.h2>
      </div>

      <div
        className="relative mt-12 lg:mt-14"
        onPointerEnter={(e) => e.pointerType === 'mouse' && hold()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && resumeAfter(600)}
        onPointerDown={(e) => e.pointerType !== 'mouse' && hold()}
        onPointerUp={(e) => e.pointerType !== 'mouse' && resumeAfter(2500)}
        onPointerCancel={() => resumeAfter(2500)}
        onWheel={() => {
          hold()
          resumeAfter(2500)
        }}
        onFocus={hold}
        onBlur={() => resumeAfter(600)}
      >
        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-5 overflow-x-auto pr-5"
        >
          {[...industries, ...industries].map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={`${item.name}-${index}`}
                className="relative aspect-[4/5] w-[300px] flex-shrink-0 overflow-hidden rounded-2xl shadow-lg shadow-slate-900/10 sm:w-[360px]"
              >
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <Icon
                    className="mb-4 h-8 w-8"
                    stroke="url(#industryIconGradient)"
                  />
                  <h3 className="text-xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {item.blurb}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 to-transparent sm:w-24" />

        {/* Manual scroll arrows */}
        <button
          type="button"
          aria-label="Scroll industries left"
          onClick={() => nudge(-1)}
          className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-brand-hover shadow-lg transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll industries right"
          onClick={() => nudge(1)}
          className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-brand-hover shadow-lg transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const active = testimonials[index]
  const initials = active.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl"
          >
            Testimonials
          </motion.h2>

          <div className="flex flex-shrink-0 gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-200 bg-white text-brand-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 sm:h-14 sm:w-14"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
              disabled={index === total - 1}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-200 bg-white text-brand-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 min-h-[220px]">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-signature-indigo to-signature-violet text-lg font-semibold text-white">
                {initials}
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {active.name}
                </p>
                <p className="text-sm font-medium text-brand">{active.org}</p>
              </div>
            </div>

            <blockquote className="mt-8 max-w-4xl text-pretty text-xl leading-relaxed text-slate-800 sm:text-2xl">
              {active.quote}
            </blockquote>
          </motion.div>
        </div>

        {/* Progress bar */}
        <div className="relative mt-10 h-px w-full bg-slate-200">
          <div
            className="absolute left-0 top-0 h-[3px] bg-brand transition-transform duration-500 ease-out"
            style={{
              width: `${100 / total}%`,
              transform: `translate(${index * 100}%, -1px)`,
            }}
          />
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const [open, setOpen] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl"
        >
          Frequently asked questions
        </motion.h2>

        {/* Two independent columns so an open item only pushes its own column. */}
        <div className="mt-12 grid items-start gap-4 lg:grid-cols-2">
          {[0, 1].map((col) => (
            <div key={col} className="flex flex-col gap-4">
              {faqs.map((faq, i) => {
                if (i % 2 !== col) return null
                const isOpen = open.has(i)
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left"
                    >
                      <span className="text-base font-semibold text-slate-900 sm:text-lg">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isOpen
                            ? 'bg-brand text-white'
                            : 'bg-brand-tint text-brand'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-prose text-pretty px-6 pb-6 text-base leading-7 text-slate-600">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudies() {
  const [demoUrl, setDemoUrl] = useState<string | null>(null)

  // Lock body scroll + close on Escape while the demo modal is open.
  useEffect(() => {
    if (!demoUrl) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDemoUrl(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [demoUrl])

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl"
          >
            Case studies
          </motion.h2>
          <Button
            asChild
            variant="outline"
            className="mt-2 hidden shrink-0 rounded-full px-5 sm:inline-flex"
          >
            <Link href="/work">More case studies</Link>
          </Button>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-10"
        >
          {caseStudies.map((study) => (
            <motion.article
              key={study.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease }}
              className="group relative -mx-6 border-b border-slate-200 px-6 py-10 transition-colors duration-300 ease-out first:border-t hover:bg-slate-50 lg:-mx-8 lg:rounded-2xl lg:px-8 lg:py-12"
            >
              {/* Whole-card click target (mouse convenience). Keyboard and
                  screen-reader users get the "Learn more" link instead, so
                  this one stays out of the tab order and accessibility tree. */}
              <Link
                href={study.learnMoreHref}
                tabIndex={-1}
                aria-hidden="true"
                className="absolute inset-0 lg:rounded-2xl"
              />
              <div className="grid gap-6 lg:grid-cols-[380px_1.05fr_0.95fr] lg:items-center lg:gap-12">
                <div className="pointer-events-none relative aspect-[3/2] overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div>
                  <h3 className="text-balance text-2xl font-normal leading-tight text-slate-900 transition-colors duration-300 ease-out group-hover:text-brand-hover sm:text-3xl">
                    {study.title}
                  </h3>
                  <Link
                    href={study.href}
                    className="relative z-10 mt-4 inline-block text-sm font-medium text-brand hover:underline"
                  >
                    {study.category}
                  </Link>
                </div>

                <div>
                  <p className="text-pretty leading-relaxed text-slate-600">
                    {study.description}
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="relative z-10 rounded-full px-6"
                    >
                      <Link
                        href={study.learnMoreHref}
                        aria-label={`Learn more about ${study.title}`}
                      >
                        Learn more
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setDemoUrl(study.demoUrl)}
                      className="relative z-10 rounded-full px-6"
                    >
                      View demo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Demo modal */}
      <AnimatePresence>
        {demoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoUrl(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl"
            >
              <button
                type="button"
                aria-label="Close demo"
                onClick={() => setDemoUrl(null)}
                className="absolute -right-12 top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="h-[85vh] overflow-hidden rounded-2xl bg-slate-950 shadow-2xl">
                <iframe
                  src={demoUrl}
                  title="Course demo"
                  className="h-full w-full"
                  allow="fullscreen; autoplay"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function DemoSection() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-wash-indigo to-wash-violet px-6 pb-24 pt-16 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="mx-auto max-w-4xl text-3xl font-normal italic leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
        >
          The best learning happens when strategy and production stay connected.
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
        className="relative mx-auto mt-14 max-w-5xl"
      >
        <div className="rounded-[1.75rem] bg-gradient-to-br from-white/80 via-indigo-100/70 to-violet-200/60 p-2 shadow-2xl shadow-indigo-500/20 ring-1 ring-white/60">
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-slate-900">
            {playing ? (
              <video
                src={DEMO_VIDEO}
                poster={DEMO_POSTER}
                autoPlay
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play the demo video"
                className="group absolute inset-0 h-full w-full"
              >
                <Image
                  src={DEMO_POSTER}
                  alt="Watch how eLearnify360 builds your course"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
                {/* Darkening overlay for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-slate-950/30" />

                {/* Brand logo, top-left */}
                <div className="absolute left-6 top-6">
                  <Image
                    src="/logo/logo-light.svg"
                    alt="eLearnify360"
                    width={170}
                    height={34}
                    unoptimized
                    className="h-8 w-auto object-contain"
                  />
                </div>

                {/* Center play button */}
                <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl ring-8 ring-white/25 transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                  <Play className="ml-1 h-8 w-8 fill-brand text-brand" />
                </span>
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
