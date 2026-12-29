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
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Pause,
  PiggyBank,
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
import BrandVideoPlayer from '@/components/marketing/BrandVideoPlayer'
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

const whatWeDo = [
  {
    title: 'eLearning content development',
    heading: 'Turn raw expertise into a course people finish.',
    description:
      'We design the learning, write the content and storyboard every screen, then build custom courses with simulations, quizzes and assessments.',
    services: [
      'Instructional design',
      'Storyboarding',
      'Custom courses',
      'Simulations',
      'Quizzes and assessments',
    ],
  },
  {
    title: 'Course conversion & modernization',
    heading: 'Give your existing training a second life.',
    description:
      'We turn PDFs, slide decks and outdated courses into modern, interactive eLearning, and keep your courses up to date as things change.',
    services: [
      'PDF to eLearning',
      'PowerPoint conversion',
      'Legacy course redesign',
      'Content updates',
    ],
  },
  {
    title: 'Video & multimedia production',
    heading: 'Bring complex topics to life with video.',
    description:
      'From AI presenters to animated explainers, we produce clear, professional video and voiceover for courses and internal comms.',
    services: [
      'AI presenter videos',
      'Animated explainers',
      'Voiceover',
      'Training videos',
    ],
  },
  {
    title: 'LMS & learning platforms',
    heading: 'Get your training live, tracked and easy to reach.',
    description:
      'We set up your LMS or build a custom learning portal, package courses as SCORM or xAPI, and connect them to the tools you already use.',
    services: [
      'LMS setup',
      'Custom learning portals',
      'Website development',
      'SCORM and xAPI',
      'Integrations',
    ],
  },
  {
    title: 'Accessibility & quality assurance',
    heading: 'Courses everyone can use, checked before launch.',
    description:
      'We build to WCAG and AODA standards, test with screen readers, and audit existing courses so problems are fixed before learners find them.',
    services: [
      'WCAG and AODA accessibility',
      'Screen reader testing',
      'Course audits',
    ],
  },
  {
    title: 'AI & learning automation',
    heading: 'Let AI handle the busywork around learning.',
    description:
      'We add AI tutors and assistants to your training, and automate enrolment, reporting and the admin workflows around it.',
    services: [
      'AI tutors',
      'Intelligent assistants',
      'Automated enrolment',
      'Reporting',
      'Workflow automation',
    ],
  },
]

// Placeholder demo media — swap for the real "how it works" video later.
const DEMO_POSTER = '/images/landing-page/elearnify360-ad-2-poster.webp'
const DEMO_VIDEO = '/videos/elearnify360-ad-2.mp4'
const DEMO_CAPTIONS = '/videos/elearnify360-ad-2.vtt'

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
    icon: PiggyBank,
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
    learnMoreHref: '/our-work/case-studies/cybersecurity-awareness-training',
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

// Real, approved client testimonials only. Add more objects here; the
// carousel controls appear automatically once there is more than one.
type Testimonial = {
  quote: string
  name: string
  org: string
  image?: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'eLearnify360 delivered outstanding courses using Storyline 360. The design was visually stunning, interactive and well-structured. Highly recommend eLearnify360 for top-quality e-learning development!',
    name: 'Tommy Stapleton',
    org: 'Founder of Power of Your Money, United States',
    image: '/images/landing-page/testomonials/tommy-stapleton.jpg',
  },
  {
    quote:
      'Excellent quality, quick turnaround, great attention to detail. [eLearnify360] helped us with the creation of 50 courses and a short turnaround and delivered consistently high quality work, at good value, and on time.',
    name: 'Sophie Nicolay Gwin',
    org: 'Product Manager at Tribal Impact, United Kingdom',
    image: '/images/landing-page/testomonials/sophie.jpg',
  },
  {
    quote:
      '[eLearnify360] helped me organize and make my course meaningful and flowing in ways I had not properly realized before. So gifted in knowing what works and structuring things so the education and content is right.',
    name: 'David Grover',
    org: 'United States',
  },
]

// Client names (text for now) — swap for real logos later.
const brands = [
  'Clarity Financial',
  'Power of Your Money',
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
      {/* Aurora sits behind the navbar as well, so the floating glass bar
          frosts over colour at the very top of the page, not plain white. */}
      <div className="relative isolate">
        <div aria-hidden="true" className="aurora absolute inset-0 -z-10" />
        <Navbar />
        <main className="min-h-screen text-slate-950">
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
      </div>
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
      className={`flex flex-1 flex-col gap-3 pb-3 motion-reduce:animate-none lg:gap-4 lg:pb-4 ${
        direction === 'up' ? 'animate-gallery-up' : 'animate-gallery-down'
      } ${paused ? '[animation-play-state:paused]' : ''}`}
    >
      {/* Four copies: the column scrolls by half (two sets), which keeps
          it full even on tall tablet screens with smaller cards. */}
      {[...items, ...items, ...items, ...items].map((src, index) => (
        <div
          key={`${src}-${index}`}
          className="relative aspect-[6/5] w-full flex-shrink-0 overflow-hidden rounded-2xl border border-white/70 shadow-xl shadow-frame-glow/15 ring-4 ring-white/40"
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
              sizes="(max-width: 767px) 0px, 25vw"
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
  // null until the observer reports. The columns may start moving on first
  // paint (pure CSS), but videos only play once the reel is confirmed visible.
  // On phones the reel is display:none, never intersects, and loads no video.
  const [inView, setInView] = useState<boolean | null>(null)
  // null = follow the reduced-motion preference; true/false = visitor's choice.
  const [playChoice, setPlayChoice] = useState<boolean | null>(null)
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
    <section className="relative overflow-hidden">
      {/* Square grid background (kept from previous design) */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />

      {/* Infinite scrolling gallery — right side from tablet up. Server-rendered
          so it arrives with the headline, and fades in on the same beat. */}
      <div
        ref={galleryRef}
        className="mask-fade-y pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] animate-rise overflow-hidden px-3 motion-reduce:animate-none md:block lg:w-1/2 lg:px-4"
      >
        <div className="flex h-full items-start gap-3 lg:gap-4">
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
      </div>

      {/* Reel control (WCAG 2.2.2: moving content can be paused). Lives at
          the hero level with z-20 so the full-width content layer below
          cannot intercept clicks, and outside the reel's faded edge. */}
      <button
        type="button"
        onClick={() => setPlayChoice(!playing)}
        aria-label={playing ? 'Pause course reel' : 'Play course reel'}
        aria-pressed={!playing}
        className="glass absolute bottom-6 right-6 z-20 hidden h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-white/80 hover:text-brand-text-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 md:inline-flex lg:right-8"
      >
        {playing ? (
          <Pause className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Play className="h-3.5 w-3.5 fill-current" />
        )}
        {playing ? 'Pause reel' : 'Play reel'}
      </button>

      {/* Left content */}
      <div className="relative mx-auto flex min-h-[min(calc(100vh-5rem),52rem)] max-w-[1440px] items-center px-6 lg:min-h-[min(calc(100vh-6rem),60rem)] lg:px-8">
        <div className="max-w-xl py-16 md:max-w-[calc(56%-1rem)] lg:max-w-[calc(50%-1rem)] xl:max-w-2xl">
          <h1
            style={{ animationDelay: '50ms' }}
            className="font-display animate-rise text-balance text-6xl leading-[0.98] motion-reduce:animate-none sm:text-7xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            <span className="hero-headline">
              Your course
              <br />
              on{' '}
              <span className="hero-mark">
                <TypewriterWord word="demand" />
              </span>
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
            className="mt-10 flex animate-rise flex-col gap-4 motion-reduce:animate-none sm:flex-row sm:flex-wrap"
          >
            <Button
              asChild
              size="lg"
              className="h-14 rounded-full bg-brand px-8 text-base font-semibold text-brand-ink shadow-lg shadow-brand/30 hover:bg-brand-hover hover:shadow-xl hover:shadow-brand/40"
            >
              <a
                href="https://calendly.com/elearnify360/30min"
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
              className="glass h-14 rounded-full px-8 text-base font-semibold hover:bg-white/80"
            >
              <a href="#how-it-works">
                <PlayCircle className="h-5 w-5" />
                See how it works
              </a>
            </Button>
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

  return (
    <section
      id="services"
      className="scroll-mt-24 pb-16 pt-16 lg:pb-16 lg:pt-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease }}
            className="font-display text-balance text-4xl text-slate-900 sm:text-5xl"
          >
            What we do
          </motion.h2>
          <Button
            asChild
            variant="outline"
            className="mt-2 hidden shrink-0 rounded-full px-5 sm:inline-flex"
          >
            <Link href="/about">More about us</Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          {/* Tabs: on desktop the stack stretches to match the panel height */}
          <div className="flex flex-col gap-3">
            {whatWeDo.map((tab, index) => {
              const isActive = index === active
              return (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-[1.125rem] text-left transition-colors duration-200 lg:flex-1 lg:py-4 ${
                    isActive
                      ? 'border-brand bg-brand-tint/80 backdrop-blur-xl'
                      : 'glass hover:border-brand-line'
                  }`}
                >
                  <span
                    className={`text-lg font-semibold sm:text-xl ${
                      isActive ? 'text-brand-text' : 'text-slate-800'
                    }`}
                  >
                    {tab.title}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? 'bg-brand text-brand-ink'
                        : 'bg-brand-tint text-brand-text'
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

          {/* Detail: every panel sits in the same grid cell, so the card is
              always as tall as the longest one (no jump between tabs, no
              fixed min-height). Only the active panel is visible. */}
          <div className="glass grid rounded-3xl p-8 lg:p-10">
            {whatWeDo.map((panel, index) => {
              const isActive = index === active
              return (
                <motion.div
                  key={panel.title}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                  }
                  transition={{ duration: isActive ? 0.4 : 0, ease }}
                  className={`[grid-area:1/1] ${isActive ? '' : 'invisible'}`}
                >
                  <h3 className="font-display-sub text-balance text-2xl leading-snug text-slate-800 sm:text-3xl lg:text-4xl">
                    {panel.heading}
                  </h3>
                  <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">
                    {panel.description}
                  </p>
                  <p className="mt-9 text-sm font-medium text-slate-500">
                    Services
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {panel.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-lg border border-white/80 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.9)]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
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
    <section className="pb-20 pt-10 lg:pb-24 lg:pt-14">
      {/* Signature violet → light action blue, for icons on the dark photo scrim */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient
            id="industryIconGradient"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="24"
            y2="24"
          >
            <stop offset="0%" style={{ stopColor: 'var(--icon-from)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--icon-to)' }} />
          </linearGradient>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="font-display max-w-3xl text-balance text-4xl text-slate-900 sm:text-5xl"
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
          className="mask-fade-x no-scrollbar flex gap-5 overflow-x-auto pr-5"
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
                  {/* Frosted icon chip, echoing the tiles in the Services menu */}
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.25)] backdrop-blur-md">
                    <Icon
                      className="h-6 w-6"
                      stroke="url(#industryIconGradient)"
                    />
                  </span>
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

        {/* Manual scroll arrows */}
        <button
          type="button"
          aria-label="Scroll industries left"
          onClick={() => nudge(-1)}
          className="glass absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-brand-text-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll industries right"
          onClick={() => nudge(1)}
          className="glass absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-brand-text-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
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
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="font-display text-balance text-4xl text-slate-900 sm:text-5xl"
          >
            Testimonials
          </motion.h2>

          {total > 1 && (
            <div className="flex flex-shrink-0 gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-line bg-white text-brand-text-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 sm:h-14 sm:w-14"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
                disabled={index === total - 1}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-line bg-white text-brand-text-hover transition-colors hover:border-brand hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 sm:h-14 sm:w-14"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="glass mt-12 min-h-[260px] rounded-3xl p-8 lg:p-12">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="flex items-center gap-4">
              {active.image ? (
                <Image
                  src={active.image}
                  alt={active.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 flex-shrink-0 rounded-full object-cover ring-2 ring-white"
                />
              ) : (
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-signature-indigo to-signature-violet text-lg font-semibold text-white">
                  {initials}
                </div>
              )}
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {active.name}
                </p>
                <p className="text-sm font-medium text-brand-text">
                  {active.org}
                </p>
              </div>
            </div>

            <blockquote className="mt-8 max-w-4xl text-pretty text-xl leading-relaxed text-slate-800 sm:text-2xl">
              {active.quote}
            </blockquote>
          </motion.div>
        </div>

        {/* Progress bar */}
        {total > 1 && (
          <div className="relative mt-10 h-px w-full bg-slate-200">
            <div
              className="absolute left-0 top-0 h-[3px] bg-brand transition-transform duration-500 ease-out"
              style={{
                width: `${100 / total}%`,
                transform: `translate(${index * 100}%, -1px)`,
              }}
            />
          </div>
        )}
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
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="font-display text-balance text-4xl text-slate-900 sm:text-5xl"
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
                  <div key={faq.q} className="glass rounded-2xl">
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
                            ? 'bg-brand text-brand-ink'
                            : 'bg-brand-tint text-brand-text'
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
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="font-display text-balance text-4xl text-slate-900 sm:text-5xl"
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
              className="glass group relative mb-5 rounded-3xl p-6 transition-colors duration-300 ease-out hover:bg-white/75 lg:p-8"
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
              <div className="grid gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-4 xl:grid-cols-[380px_1.05fr_0.95fr] xl:items-center xl:gap-12">
                <div className="pointer-events-none relative aspect-[3/2] overflow-hidden rounded-xl bg-slate-100 md:row-span-2 md:self-center xl:row-span-1">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 380px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div className="md:self-end xl:self-auto">
                  <h3 className="font-title text-balance text-2xl leading-tight text-slate-900 sm:text-3xl">
                    {study.title}
                  </h3>
                  <Link
                    href={study.href}
                    className="relative z-10 mt-4 inline-block text-sm font-medium text-brand-text hover:underline"
                  >
                    {study.category}
                  </Link>
                </div>

                <div className="md:self-start xl:self-auto">
                  <p className="text-pretty leading-relaxed text-slate-600">
                    {study.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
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
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden px-6 pb-24 pt-16 lg:px-8 lg:pb-28 lg:pt-20"
    >
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="font-display mx-auto max-w-4xl text-3xl leading-[1.15] text-slate-900 sm:text-4xl lg:text-5xl"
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
        <div className="glass rounded-[1.75rem] p-2.5">
          <BrandVideoPlayer
            src={DEMO_VIDEO}
            poster={DEMO_POSTER}
            posterAlt="Illustrated warehouse worker holding a box beside a colleague in a warehouse aisle"
            captions={DEMO_CAPTIONS}
            title="eLearnify360 video"
            cta={{
              label: 'Book a discovery call',
              href: 'https://calendly.com/elearnify360/30min',
            }}
          />
        </div>
      </motion.div>
    </section>
  )
}
