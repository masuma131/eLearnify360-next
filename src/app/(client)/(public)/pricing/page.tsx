"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { 
  Check,
  X,
  ArrowRight,
  Zap,
  Shield,
  Users,
  Download,
  Globe,
  Award,
  BarChart3,
  Clock,
  Sparkles,
  HelpCircle,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function PricingPage() {
  return (
    <>
      
      {/* Hero Section */}
      <HeroSection />

      {/* Pricing Options */}
      <PricingOptionsSection />

      {/* Feature Comparison */}
      <FeatureComparisonSection />

      {/* Enterprise Section */}
      <EnterpriseSection />

      {/* FAQ */}
      <PricingFAQSection />

      {/* CTA Section */}
      <CTASection />

    </>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#2d1b69] via-[#1e1254] to-[#0f0a2e] px-6 py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-500 opacity-10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500 opacity-10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Simple, Transparent Pricing</span>
          </div>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Choose Your Deployment Method
          </h1>

          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Whether you want us to host your courses or prefer SCORM files for your own LMS, 
            we've got flexible options that scale with your team.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-blue-100">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-300" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-300" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-300" />
              <span>White-label included</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Pricing Options Section
function PricingOptionsSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const hostedPricing = {
    monthly: { price: 499, savings: 0 },
    annual: { price: 399, savings: 1200 }
  }

  const scormPricing = {
    starter: 2999,
    professional: 4999,
    enterprise: "Custom"
  }

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Billing Toggle for Hosted Solution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Flexible Pricing for Every Team
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start small, scale as you grow
          </p>

          <div className="inline-flex items-center gap-3 bg-white rounded-full p-1 shadow-md">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full font-medium transition-[background-color,color] duration-200 ease-out ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-full font-medium transition-[background-color,color] duration-200 ease-out ${
                billingCycle === "annual"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Annual
              <Badge className="ml-2 bg-green-500 text-white">Save 20%</Badge>
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Hosted Solution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="relative overflow-hidden border-2 border-blue-200 shadow-xl h-full">
              <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium">
                Most Popular
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Hosted Solution</h3>
                    <p className="text-gray-600">We host, you train</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-gray-900">
                      ${hostedPricing[billingCycle].price}
                    </span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  {billingCycle === "annual" && (
                    <p className="text-sm text-green-600 font-medium">
                      Save ${hostedPricing[billingCycle].savings}/year
                    </p>
                  )}
                  <p className="text-gray-600 mt-2">Per company, unlimited learners</p>
                </div>

                <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 mb-6">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <div className="space-y-3 mb-6">
                  <p className="font-semibold text-gray-900">Everything included:</p>
                  {[
                    "Full course library access (100+ courses)",
                    "Unlimited learners",
                    "White-label branding",
                    "Progress tracking & analytics",
                    "Compliance certificates",
                    "Automatic content updates",
                    "Mobile & desktop access",
                    "Dedicated support",
                    "SSO integration available",
                    "API access"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Clock className="h-4 w-4" />
                    <span>Setup in 24 hours</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4" />
                    <span>SOC 2 & GDPR compliant</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* SCORM Files */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-2 hover:border-purple-200 transition-colors shadow-lg h-full">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                    <Download className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">SCORM Files</h3>
                    <p className="text-gray-600">Host on your LMS</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 mb-4">
                    One-time purchase, lifetime access. Choose your package:
                  </p>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 rounded-lg border hover:border-purple-200 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-900">Starter Pack</h4>
                        <span className="text-2xl font-bold text-gray-900">${scormPricing.starter.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-600">10 courses of your choice</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-gray-900">Professional Pack</h4>
                          <Badge className="bg-purple-600">Best Value</Badge>
                        </div>
                        <span className="text-2xl font-bold text-gray-900">${scormPricing.professional.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-gray-600">30 courses of your choice</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border hover:border-purple-200 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-900">Full Library</h4>
                        <span className="text-lg font-bold text-purple-600">Contact Us</span>
                      </div>
                      <p className="text-sm text-gray-600">All 100+ courses included</p>
                    </div>
                  </div>
                </div>

                <Button size="lg" variant="outline" className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 mb-6">
                  Request Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <div className="space-y-3 mb-6">
                  <p className="font-semibold text-gray-900">What's included:</p>
                  {[
                    "SCORM 1.2 & 2004 packages",
                    "Full source files included",
                    "White-label customization",
                    "Lifetime access & updates",
                    "Multi-LMS compatible",
                    "Custom branding support",
                    "Technical documentation",
                    "Email support"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Download className="h-4 w-4" />
                    <span>Instant download after purchase</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4" />
                    <span>One-time payment, no recurring fees</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-br from-gray-50 to-blue-50 border-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Optional Add-Ons</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Custom Course Development</h4>
                  <p className="text-sm text-gray-600">Starting at $5,000/course</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Dedicated Account Manager</h4>
                  <p className="text-sm text-gray-600">$500/month</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Advanced Analytics</h4>
                  <p className="text-sm text-gray-600">$200/month</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

// Feature Comparison Table
function FeatureComparisonSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const features = [
    { name: "Course Library Access", hosted: "100+ courses", scorm: "Per package", info: "Access to our full library of compliance courses" },
    { name: "Learner Limit", hosted: "Unlimited", scorm: "Unlimited", info: "No restrictions on number of employees" },
    { name: "White-Label Branding", hosted: true, scorm: true, info: "Customize with your logo and colors" },
    { name: "Hosting", hosted: "We host", scorm: "You host", info: "Who manages the infrastructure" },
    { name: "Updates", hosted: "Automatic", scorm: "Manual", info: "How content updates are delivered" },
    { name: "Analytics", hosted: "Built-in", scorm: "Your LMS", info: "Progress tracking and reporting" },
    { name: "Mobile Access", hosted: true, scorm: "LMS dependent", info: "Accessibility on mobile devices" },
    { name: "Certificates", hosted: true, scorm: true, info: "Completion certificates" },
    { name: "Setup Time", hosted: "24 hours", scorm: "Instant", info: "How quickly you can deploy" },
    { name: "Payment", hosted: "Monthly/Annual", scorm: "One-time", info: "Billing structure" },
    { name: "Support", hosted: "Priority", scorm: "Email", info: "Customer support level" },
    { name: "SSO Integration", hosted: true, scorm: "LMS dependent", info: "Single sign-on capability" },
  ]

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Compare Deployment Options
          </h2>
          <p className="text-xl text-gray-600">
            Choose the solution that best fits your infrastructure
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="overflow-hidden border-2">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-blue-900">Hosted Solution</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-purple-900">SCORM Files</th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">{feature.name}</span>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <HelpCircle className="h-4 w-4 text-gray-400" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="max-w-xs">{feature.info}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof feature.hosted === "boolean" ? (
                          feature.hosted ? (
                            <Check className="h-6 w-6 text-blue-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{feature.hosted}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof feature.scorm === "boolean" ? (
                          feature.scorm ? (
                            <Check className="h-6 w-6 text-purple-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{feature.scorm}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

// Enterprise Section
function EnterpriseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            Enterprise
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Custom Solutions for Large Teams
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Need more than 500 learners or custom course development? Let's build a tailored solution.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Users,
              title: "500+ Employees",
              description: "Volume discounts and dedicated support"
            },
            {
              icon: Sparkles,
              title: "Custom Development",
              description: "Bespoke courses for your specific needs"
            },
            {
              icon: Shield,
              title: "Advanced Security",
              description: "Enhanced compliance and data protection"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors h-full">
                <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link href="/contact">
            <Button size="lg" className="bg-white text-brand-hover hover:bg-brand-tint gap-2">
              Contact Sales <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// Pricing FAQ
function PricingFAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pricing Questions?
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our pricing
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                What's included in the free trial?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Our 14-day free trial includes full access to all 100+ courses, white-label branding, 
              analytics, and support. No credit card required. You can invite up to 50 learners during the trial.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Can I switch between hosted and SCORM later?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Absolutely! Many customers start with our hosted solution and later purchase SCORM files 
              for specific courses. We'll work with you to make the transition seamless.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Are there any hidden fees?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              No. The prices you see are what you pay. No setup fees, no per-learner charges, 
              no surprise costs. Add-ons are clearly priced and completely optional.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                What happens if I cancel my hosted subscription?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              You can cancel anytime. You'll retain access through the end of your billing period. 
              We can export your learner data and completion records before cancellation.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Do you offer discounts for non-profits?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              Yes! We offer 20% discounts for verified non-profit organizations and educational 
              institutions. Contact our sales team for eligibility verification.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="bg-white border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline">
              <span className="text-lg font-semibold text-gray-900">
                Can I purchase individual courses instead of packages?
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-base pt-1 pb-4">
              SCORM files are sold in packages for better value, but we can create custom packages 
              for specific course selections. Contact us to discuss your exact needs.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="gap-2">
              <MessageSquare className="h-5 w-5" />
              Contact Sales
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-6 py-24 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.5),transparent_50%)]"></div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-5xl font-bold text-white lg:text-6xl mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Start your 14-day free trial today. No credit card required.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Button size="lg" className="gap-2 bg-white text-brand-hover hover:bg-brand-tint text-lg px-10 py-7 shadow-2xl">
            Start Free Trial <ArrowRight className="h-5 w-5" />
          </Button>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="gap-2 text-lg px-10 py-7 border-2 border-white text-white bg-transparent hover:bg-white/10 hover:text-white">
              Talk to Sales
            </Button>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-8 text-blue-100 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-300" />
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-300" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-300" />
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  )
}