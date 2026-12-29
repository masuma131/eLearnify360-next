'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Accessibility,
  ArrowRightLeft,
  Clapperboard,
  ChevronDown,
  type LucideIcon,
  Menu,
  MousePointerClick,
  ServerCog,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'

type ServiceLink = {
  label: string
  description: string
  href: string
  icon: LucideIcon
}

// Services without their own page yet open the landing page's "What we do"
// section. Point each `href` at its page as the pages are built.
const SERVICES_HREF = '/#services'
const services: ServiceLink[] = [
  {
    label: 'eLearning content development',
    description:
      'Instructional design, storyboarding, custom courses, simulations, quizzes and assessments.',
    href: '/services/elearning-content-development',
    icon: MousePointerClick,
  },
  {
    label: 'Course conversion & modernization',
    description:
      'PDF-to-eLearning, PowerPoint conversion, legacy course redesign and content updates.',
    href: SERVICES_HREF,
    icon: ArrowRightLeft,
  },
  {
    label: 'Video & multimedia production',
    description:
      'AI presenter videos, animated explainers, voiceovers and training videos.',
    href: SERVICES_HREF,
    icon: Clapperboard,
  },
  {
    label: 'LMS & learning platforms',
    description:
      'LMS setup, custom learning portals, website development, SCORM/xAPI and integrations.',
    href: SERVICES_HREF,
    icon: ServerCog,
  },
  {
    label: 'Accessibility & quality assurance',
    description:
      'WCAG/AODA accessibility, screen reader testing and course audits.',
    href: SERVICES_HREF,
    icon: Accessibility,
  },
  {
    label: 'AI & learning automation',
    description:
      'AI tutors, intelligent assistants, automated enrolment, reporting and workflow automation.',
    href: SERVICES_HREF,
    icon: Sparkles,
  },
]

// Shown after the Services dropdown. "Our work" is rendered before it.
const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const workLink = { label: 'Our work', href: '/work' }

// Current section: exact match or any page beneath it (e.g. /work/case-study).
const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`)

const activeClass = 'bg-brand-tint text-brand-text-hover'
const mobileLinkClass =
  'rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-tint hover:text-brand-text-hover'

const linkClass =
  'rounded-full px-4 py-2 text-base font-medium text-slate-700 transition-colors hover:bg-brand-tint hover:text-brand-text-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus'

export default function Navbar() {
  const pathname = usePathname()
  const panelId = useId()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const lastPointerType = useRef<string>('')

  // Close menus whenever the route changes.
  useEffect(() => {
    setServicesOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

  // Escape closes (and returns focus); clicking outside closes.
  useEffect(() => {
    if (!servicesOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node
      if (
        !wrapperRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      )
        setServicesOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [servicesOpen])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // Hover opens on mouse only, with a short grace period on leave so the
  // pointer can travel from the button down into the panel.
  const openOnHover = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeOnLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 150)
  }

  return (
    <nav className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      {/* Floating frosted-glass bar */}
      <div className="glass glass-strong mx-auto max-w-[1440px] rounded-[2rem] px-5 lg:px-7">
        <div className="relative flex h-[4.5rem] items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo/logo-dark.svg"
              alt="eLearnify360 Logo"
              width={280}
              height={56}
              priority
              unoptimized
              className="h-9 w-auto object-contain lg:h-11"
            />
          </Link>

          {/* Centered navigation */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
            <Link
              href={workLink.href}
              aria-current={
                isActive(pathname, workLink.href) ? 'page' : undefined
              }
              className={cn(
                linkClass,
                isActive(pathname, workLink.href) && activeClass
              )}
            >
              {workLink.label}
            </Link>
            <div
              ref={wrapperRef}
              onPointerEnter={openOnHover}
              onPointerLeave={closeOnLeave}
            >
              <button
                ref={buttonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesOpen ? panelId : undefined}
                onPointerDown={(e) => {
                  lastPointerType.current = e.pointerType
                }}
                onClick={(e) => {
                  // A mouse already opened the panel on hover, so a click must
                  // not toggle it shut; mouse users close it by leaving or
                  // clicking outside. Keyboard and touch still toggle.
                  if (e.detail !== 0 && lastPointerType.current === 'mouse') {
                    window.clearTimeout(closeTimer.current)
                    setServicesOpen(true)
                    return
                  }
                  const opening = !servicesOpen
                  setServicesOpen(opening)
                  // Keyboard activation (Enter/Space reports detail 0): move focus
                  // into the panel, since it sits after the other nav links in the DOM.
                  if (opening && e.detail === 0)
                    requestAnimationFrame(() =>
                      panelRef.current?.querySelector<HTMLElement>('a')?.focus()
                    )
                }}
                className={cn(
                  linkClass,
                  'inline-flex items-center gap-1.5',
                  (servicesOpen || isActive(pathname, '/services')) &&
                    activeClass
                )}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  isActive(pathname, link.href) ? 'page' : undefined
                }
                className={cn(
                  linkClass,
                  isActive(pathname, link.href) && activeClass
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden items-center lg:flex">
            <Button
              asChild
              className="h-11 rounded-full bg-brand px-6 text-brand-ink hover:bg-brand-hover"
            >
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="rounded-full p-2 transition-colors hover:bg-brand-tint lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-slate-800" />
            ) : (
              <Menu className="h-6 w-6 text-slate-800" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              <Link
                href={workLink.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={
                  isActive(pathname, workLink.href) ? 'page' : undefined
                }
                className={cn(
                  mobileLinkClass,
                  isActive(pathname, workLink.href) && activeClass
                )}
              >
                {workLink.label}
              </Link>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((o) => !o)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium text-slate-700 hover:bg-brand-tint hover:text-brand-text-hover"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <ul className="px-3 pb-2 pt-1">
                  {services.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 rounded-lg py-2 text-base text-slate-700 hover:text-brand-text-hover"
                      >
                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand text-brand-ink">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={
                    isActive(pathname, link.href) ? 'page' : undefined
                  }
                  className={cn(
                    mobileLinkClass,
                    isActive(pathname, link.href) && activeClass
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 border-t border-slate-200 pt-4">
                <Button
                  asChild
                  className="w-full rounded-full bg-brand text-brand-ink hover:bg-brand-hover"
                >
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a call
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Services panel */}
      {servicesOpen && (
        <div
          id={panelId}
          ref={panelRef}
          onPointerEnter={openOnHover}
          onPointerLeave={closeOnLeave}
          className="absolute inset-x-0 top-full hidden pt-3 lg:block"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
            <div className="glass animate-rise rounded-3xl !bg-white/80 p-3 shadow-2xl shadow-slate-900/10 [animation-duration:0.3s] motion-reduce:animate-none lg:p-4">
              <ul className="grid content-start gap-1 sm:grid-cols-2 xl:grid-cols-3">
                {services.map(({ label, description, href, icon: Icon }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      onClick={() => setServicesOpen(false)}
                      className="group flex h-full items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-brand-tint/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand text-brand-ink">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block text-base font-medium text-slate-900 transition-colors group-hover:text-brand-text-hover">
                          {label}
                        </span>
                        <span className="mt-1 block text-pretty text-sm leading-6 text-slate-600">
                          {description}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
