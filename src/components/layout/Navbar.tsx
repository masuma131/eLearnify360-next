'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Menu, X } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Courses', href: '/courses' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-base font-medium text-slate-700 transition-colors hover:bg-brand-tint hover:text-brand-hover"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden items-center md:flex">
            <Button
              asChild
              className="h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-hover"
            >
              <a
                href="https://calendly.com/elearnify360/30min"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Calendar className="h-4 w-4" />
                Book a call
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="rounded-full p-2 transition-colors hover:bg-brand-tint md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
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
          <div className="border-t border-slate-200 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-tint hover:text-brand-hover"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 border-t border-slate-200 pt-4">
                <Button
                  asChild
                  className="w-full rounded-full bg-brand text-white hover:bg-brand-hover"
                >
                  <a
                    href="https://calendly.com/elearnify360/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Calendar className="h-4 w-4" />
                    Book a call
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
