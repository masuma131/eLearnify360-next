'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Menu, X, Calendar } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo/logo-dark.png"
                alt="eLearnify360 Logo"
                width={200}
                height={40}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/courses" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Courses
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Pricing
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          {/* <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
          </div> */}

          <div className="hidden md:flex items-center gap-4">
          <a 
            href="https://calendly.com/elearnify360/30min" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button variant="ghost" size="sm" className="w-full gap-2">
              <Calendar className="h-4 w-4" />
              Book Call
            </Button>
          </a>
            <Link href="/contact">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Request Demo
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <Link href="/courses" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Courses
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Pricing
              </Link>
              <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Contact
              </Link>
              <div className="flex flex-col gap-2 pt-4 border-t">
                <Button variant="ghost" size="sm">Sign In</Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}