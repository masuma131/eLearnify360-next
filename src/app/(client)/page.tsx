"use client"

import { useRef } from "react"
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, Users, User, Clock, BookOpen, Award, ChevronRight, Star, Play, Zap, Shield, BarChart3, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { motion, useInView } from "framer-motion"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 py-20 lg:px-8 lg:py-32">
          {/* Background Image with Parallax Effect */}
          <motion.div 
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Image
              src="/images/hero-image.png"
              alt="Background"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left Content - Stagger Animation */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.div 
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
                  <span className="text-sm font-medium text-white">Powered by Articulate 360</span>
                </motion.div>

                <motion.h1 
                  className="text-5xl font-bold tracking-tight text-white lg:text-7xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  Employee Onboarding &
                  <span className="block text-blue-300">
                    Compliance Made Simple
                  </span>
                </motion.h1>

                <motion.p 
                  className="mt-6 text-xl text-gray-200 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  Ready-to-deploy onboarding and compliance courses for tech startups. Host with us or download SCORM files for your LMS. Customizable and white-labeled to your brand.
                </motion.p>

                <motion.div 
                  className="mt-10 flex flex-col sm:flex-row items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <Button 
                    size="lg" 
                    className="gap-2 bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 shadow-xl hover:scale-105 transition-transform"
                  >
                    Request Demo <ArrowRight className="h-5 w-5" />
                  </Button>
                  <Button 
                    size="lg" 
                    className="gap-2 text-lg px-8 py-6 border-2 bg-blue-600 hover:bg-blue-800 text-white hover:scale-105 transition-transform"
                  >
                    <Play className="h-5 w-5" />
                    Watch Overview
                  </Button>
                </motion.div>
              </motion.div>

              {/* Right Image - Advanced Animations */}
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                <motion.div 
                  className="relative rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-2 shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Image
                        src="/images/dashboard.jpg"
                        alt="Dashboard Analytics"
                        width={1200}
                        height={900}
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Floating Card 1 - Simplified */}
                <motion.div 
                  className="absolute -left-4 top-1/4 w-48 rounded-lg bg-white p-4 shadow-xl"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    delay: 0.8, 
                    duration: 0.6,
                    type: "spring",
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Compliance Ready</p>
                      <p className="font-semibold text-sm">SOC 2 & GDPR</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Card 2 - Simplified */}
                <motion.div 
                  className="absolute -right-4 bottom-1/4 w-48 rounded-lg bg-white p-4 shadow-xl"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    delay: 1, 
                    duration: 0.6,
                    type: "spring",
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Award className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Your Brand</p>
                      <p className="font-semibold text-sm">100% Customizable</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Pulse Effect */}
                <motion.div
                  className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-blue-500/20 blur-xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <FeaturesSection />

        {/* Course Categories */}
        <CourseCategoriesSection />

        {/* Custom Courses Section */}
        <CustomCoursesSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Testimonial Section */}
        <TestimonialsSection />
      </div>
      <Footer />
    </>
  )
}

// Features Section Component with Scroll Animation
function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section ref={ref} className="relative bg-gray-50 px-6 py-24 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 h-64 w-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute left-0 bottom-0 h-64 w-64 bg-purple-100 rounded-full blur-3xl opacity-50"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
            <span className="text-sm font-medium text-blue-600">Two Flexible Solutions</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 lg:text-5xl">
            Choose How You Want to <span className="text-blue-600">Deploy</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Host with us or use your own LMS - we make compliance training effortless
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mt-16">
          {[
            {
              icon: BookOpen,
              title: 'Hosted Solution',
              description: 'We host your courses on our secure platform. Just buy seats and get started instantly.',
              features: ['Instant setup', 'No LMS needed', 'Automatic updates'],
              iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
              iconColor: 'text-blue-600',
              bubbleBg: 'bg-blue-100'
            },
            {
              icon: Globe,
              title: 'SCORM Files',
              description: 'Download SCORM packages to host on your own LMS. Full control, same great content.',
              features: ['Your own LMS', 'One-time purchase', 'Full ownership'],
              iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
              iconColor: 'text-purple-600',
              bubbleBg: 'bg-purple-100'
            },
            {
              icon: Award,
              title: 'Custom Branding',
              description: 'Every course matches your brand identity. Logo, colors, and style - completely yours.',
              features: ['Your logo & colors', 'Custom certificates', 'White-label ready'],
              iconBg: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
              iconColor: 'text-indigo-600',
              bubbleBg: 'bg-indigo-100'
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="group relative overflow-hidden border hover:border-blue-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* Animated bubble on hover */}
                <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${feature.bubbleBg} opacity-0 group-hover:opacity-50 group-hover:scale-150 transition-all duration-500`}></div>
                
                <div className="relative p-8">
                  <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${feature.iconBg} shadow-lg`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className={`mt-0.5 h-5 w-5 flex-shrink-0 ${feature.iconColor}`} />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {[
            { icon: Shield, text: 'SOC 2 & GDPR Compliant', bg: 'bg-green-100', color: 'text-green-600' },
            { icon: Zap, text: 'Setup in 24 Hours', bg: 'bg-blue-100', color: 'text-blue-600' },
            { icon: BarChart3, text: 'Progress Tracking', bg: 'bg-purple-100', color: 'text-purple-600' },
            { icon: Users, text: 'Dedicated Support', bg: 'bg-orange-100', color: 'text-orange-600' }
          ].map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.4, delay: 0.3 + (idx * 0.1) }}
              className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm border hover:shadow-md transition-shadow"
            >
              <div className={`h-10 w-10 rounded-full ${benefit.bg} flex items-center justify-center`}>
                <benefit.icon className={`h-5 w-5 ${benefit.color}`} />
              </div>
              <span className="font-medium text-gray-900">{benefit.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Course Categories Section (No Animation - Navigational)
function CourseCategoriesSection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto text-center max-w-7xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
          <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
          <span className="text-sm font-medium text-blue-600">Courses</span>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Course Library
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need for onboarding and compliance
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Employee Onboarding', count: 25 },
            { title: 'Workplace Safety', count: 18 },
            { title: 'Data Privacy & Security', count: 22 },
            { title: 'HR & Compliance', count: 20 },
            { title: 'Diversity & Inclusion', count: 15 },
            { title: 'Ethics & Code of Conduct', count: 12 },
          ].map((category) => (
            <Card key={category.title} className="p-6 hover:shadow-lg transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.title}
                </h3>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {category.count}
                </span>
              </div>
              <div className="flex items-center text-sm font-medium text-gray-600 group-hover:text-blue-600">
                View courses
                <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline">
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

// Custom Courses Section (No Additional Animation - Background Already Animated)
function CustomCoursesSection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-24 lg:px-8 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-400 opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-purple-400 opacity-20 blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <Badge className="mb-6 bg-white/20 text-white border-white/30">
              Customization Available
            </Badge>
            <h2 className="text-4xl font-bold text-white lg:text-5xl mb-6">
              Need Course Customization?
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Select courses can be customized to match your company's specific needs, processes, and policies. Get the perfect fit for your startup.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                { icon: CheckCircle2, text: 'Add your company policies and procedures' },
                { icon: CheckCircle2, text: 'Include role-specific content' },
                { icon: CheckCircle2, text: 'Customize scenarios and examples' },
                { icon: CheckCircle2, text: 'Match your company culture' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-colors">
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-blue-50 text-lg">{item.text}</span>
                </div>
              ))}
            </div>

            <Button size="lg" variant="secondary" className="gap-2 text-lg px-8 py-6 shadow-xl">
              Discuss Customization <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex items-center">
            <Card className="w-full bg-white shadow-2xl border-0 overflow-hidden">
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 border-b">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-md bg-blue-100 flex items-center justify-center">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      What's Included
                    </div>
                    <div className="text-3xl font-bold text-gray-900">Custom Development</div>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-4">
                  {[
                    { icon: CheckCircle2, text: 'Full content customization' },
                    { icon: CheckCircle2, text: 'Your branding & policies' },
                    { icon: CheckCircle2, text: 'Compliance certificates' },
                    { icon: CheckCircle2, text: 'SCORM files + source' },
                    { icon: CheckCircle2, text: '4-6 week delivery' },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 group">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center transition-colors">
                        <item.icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{item.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-base py-6">
                    Request Quote
                  </Button>
                    <p className="text-xs text-gray-500 text-center">
                      Free consultation • No obligation
                    </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

// FAQ Section (Accordion Has Built-in Animation)
function FAQSection() {
  return (
    <section className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
            <span className="text-sm font-medium text-blue-600">FAQ</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our platform
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                How quickly can we get started?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Most companies are up and running within 24 hours. Simply choose your courses, 
              customize branding, and deploy to your team.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Can we customize the courses?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Yes! All courses can be white-labeled with your branding. Select courses can 
              also be customized with your company-specific policies and procedures.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                What's included in the hosted solution?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Our hosted solution includes unlimited course access, automatic updates, 
              progress tracking, compliance certificates, and dedicated support.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Do you offer SCORM files?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Absolutely! You can download SCORM 1.2 and 2004 packages to host on your 
              own LMS platform with full ownership.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                How often is content updated?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              We update our course library quarterly to reflect the latest compliance 
              requirements and industry best practices.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                What support do you provide?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              All plans include dedicated support via email and chat. Enterprise customers 
              get priority 24/7 support with a dedicated account manager.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}

// Testimonials Section with Scroll Animation
function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
            <span className="text-sm font-medium text-blue-600">Testimonials</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 lg:text-5xl mb-4">
            Loved by <span className="text-blue-600">Growing Teams</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how companies are transforming their training programs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              quote: "Setting up compliance training used to take weeks. With eLearnify360, we had everyone trained in 3 days.",
              author: "Sarah C.",
              role: "Head of People Ops",
              company: "Tech Startup",
              gradient: "from-blue-400 via-blue-500 to-purple-500"
            },
            {
              quote: "The SCORM files integrated perfectly with our existing LMS. Custom branding made it feel like our own content.",
              author: "Michael R.",
              role: "L&D Manager",
              company: "SaaS Company",
              gradient: "from-purple-400 via-pink-500 to-red-500"
            },
            {
              quote: "As a remote-first company, standardized onboarding was crucial. This solved it for us overnight.",
              author: "Emma T.",
              role: "HR Director",
              company: "Remote Team",
              gradient: "from-green-400 via-teal-500 to-blue-500"
            }
          ].map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
            >
              <Card className="p-8 border-2 hover:border-blue-200 transition-all hover:shadow-lg h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic flex-grow">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="flex items-center gap-3">
                  {/* Static Avatar - No Animation */}
                  <div className="relative h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient}`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <User className="h-6 w-6 text-white/90" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}