'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  AudioLines,
  ChartNoAxesCombined,
  ChevronDown,
  Clapperboard,
  LayoutPanelLeft,
  type LucideIcon,
  Menu,
  MousePointerClick,
  NotebookPen,
  PackageCheck,
  PanelsTopLeft,
  PencilRuler,
  Presentation,
  ScanFace,
  ServerCog,
  X,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'

const CALENDLY_URL = 'https://calendly.com/elearnify360/30min'

type ServiceLink = { label: string; href: string; icon: LucideIcon }

// Service `href`s match the landing page's placeholders: point them at the
// real service pages once they exist.
const serviceGroups: { title: string; items: ServiceLink[] }[] = [
  {
    title: 'Course development',
    items: [
      {
        label: 'Content development',
        href: '/services/content-writing',
        icon: NotebookPen,
      },
      {
        label: 'Instructional design',
        href: '/services/instructional-design',
        icon: PencilRuler,
      },
      {
        label: 'Storyboarding',
        href: '/services/storyboarding',
        icon: LayoutPanelLeft,
      },
      {
        label: 'Storyline 360',
        href: '/services/storyline-360',
        icon: MousePointerClick,
      },
      { label: 'Rise 360', href: '/services/rise-360', icon: PanelsTopLeft },
      { label: 'iSpring', href: '/services/ispring', icon: Presentation },
    ],
  },
  {
    title: 'Video and LMS',
    items: [
      {
        label: 'AI avatar videos',
        href: '/services/ai-avatar-videos',
        icon: ScanFace,
      },
      {
        label: 'Animated explainers',
        href: '/services/animated-explainers',
        icon: Clapperboard,
      },
      {
        label: 'Voiceover & narration',
        href: '/services/voiceover',
        icon: AudioLines,
      },
      { label: 'LMS setup', href: '/services/lms-setup', icon: ServerCog },
      {
        label: 'SCORM / xAPI packaging',
        href: '/services/scorm-packaging',
        icon: PackageCheck,
      },
      {
        label: 'Tracking & reporting',
        href: '/services/tracking-reporting',
        icon: ChartNoAxesCombined,
      },
    ],
  },
]

// Shown after the Services dropdown. "Our work" is rendered before it.
const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const workLink = { label: 'Our work', href: '/work' }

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
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between lg:h-24">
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
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            <Link href={workLink.href} className={linkClass}>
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
                onClick={(e) => {
                  const opening = !servicesOpen
                  setServicesOpen(opening)
                  // Keyboard activation (Enter/Space reports detail 0): move focus
                  // into the panel, since it sits after the other nav links in the DOM.
                  if (opening && e.detail === 0)
                    requestAnimationFrame(() =>
                      panelRef.current?.querySelector<HTMLElement>('a')?.focus()
                    )
                }}
                className={`${linkClass} inline-flex items-center gap-1.5 ${
                  servicesOpen ? 'bg-brand-tint text-brand-text-hover' : ''
                }`}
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
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden items-center md:flex">
            <Button
              asChild
              className="h-11 rounded-full bg-brand px-6 text-brand-ink hover:bg-brand-hover"
            >
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Start a project
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="rounded-full p-2 transition-colors hover:bg-brand-tint md:hidden"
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
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              <Link
                href={workLink.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-tint hover:text-brand-text-hover"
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
                <div className="space-y-4 px-3 pb-2 pt-1">
                  {serviceGroups.map((group) => (
                    <div key={group.title}>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        {group.title}
                      </p>
                      <ul className="mt-2">
                        {group.items.map(({ label, href, icon: Icon }) => (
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
                    </div>
                  ))}
                </div>
              )}

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-tint hover:text-brand-text-hover"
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
                    Start a project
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
          className="absolute inset-x-0 top-full hidden pt-3 md:block"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
            <div className="animate-rise rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-900/10 [animation-duration:0.3s] motion-reduce:animate-none lg:p-10">
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                {serviceGroups.map((group) => (
                  <div key={group.title}>
                    <p className="px-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      {group.title}
                    </p>
                    <ul className="mt-5 grid gap-1 sm:grid-cols-2">
                      {group.items.map(({ label, href, icon: Icon }) => (
                        <li key={label}>
                          <Link
                            href={href}
                            className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                          >
                            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand text-brand-ink">
                              <Icon className="h-5 w-5" strokeWidth={1.75} />
                            </span>
                            <span className="text-base font-medium text-slate-900 transition-colors group-hover:text-brand-text-hover">
                              {label}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
