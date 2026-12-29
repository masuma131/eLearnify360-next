import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'

import FooterCta from './FooterCta'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <FooterCta />
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-3 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/logo/logo-light.svg"
                  alt="eLearnify360 Logo"
                  width={300}
                  height={40}
                  unoptimized
                  className="h-auto w-[200px] max-w-full object-contain"
                />
              </Link>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Custom eLearning that people actually finish.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/enterprise"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  Enterprise
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-brand-accent" />
                <a
                  href="mailto:info@elearnify360.com"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  info@elearnify360.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-brand-accent" />
                <a
                  href="tel:+1234567890"
                  className="text-sm transition-colors hover:text-brand-accent"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-accent" />
                <span className="text-sm">North America</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-slate-400">
            © 2025 eLearnify360. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-slate-400 transition-colors hover:text-brand-accent"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-slate-400 transition-colors hover:text-brand-accent"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
