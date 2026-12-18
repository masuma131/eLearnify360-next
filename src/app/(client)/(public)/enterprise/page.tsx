"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { 
  ArrowRight,
  CheckCircle2,
  Users,
  Shield,
  Zap,
  BarChart3,
  Globe,
  Award,
  HeadphonesIcon,
  Lock,
  Workflow,
  Clock,
  DollarSign,
  TrendingUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function EnterprisePage() {
  return (
    <>
      
      <HeroSection />
      <FeaturesSection />
      <UseCasesSection />
      <SecuritySection />
      <SupportSection />
      <ROISection />
      <CTASection />

    </>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#2d1b69] via-[#1e1254] to-[#0f0a2e] px-6 py-20 lg:py-32 overflow-hidden">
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
          <Badge className="mb-6 bg-white/20 text-white border-white/30">
            Enterprise Solutions
          </Badge>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Compliance Training at
            <span className="block text-blue-400">Enterprise Scale</span>
          </h1>

          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Built for organizations with 500+ employees. Get dedicated support, custom integrations, 
            advanced security, and volume pricing that scales with your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 gap-2 text-lg px-8 py-6">
                Request Enterprise Demo <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-2 border-white text-white bg-transparent hover:bg-white/10 hover:text-white gap-2 text-lg px-8 py-6">
              Download Case Study
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-8 border-t border-white/20">
            {[
              { number: "500+", label: "Enterprise Clients" },
              { number: "50k+", label: "Employees Trained" },
              { number: "99.9%", label: "Uptime SLA" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Enterprise Features
function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const features = [
    {
      icon: Users,
      title: "Unlimited Scale",
      description: "Support for 500+ to 100,000+ employees with guaranteed performance and uptime.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 Type II, GDPR, HIPAA compliance. SSO, SAML, advanced encryption, and audit logs.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Workflow,
      title: "Custom Integrations",
      description: "Connect with your HRIS, ATS, and existing tools. REST API and webhook support.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description: "24/7 priority support with dedicated account manager and success team.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Custom reporting, data exports, completion tracking, and compliance dashboards.",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Globe,
      title: "Multi-Region Deployment",
      description: "Data residency options, multi-language support, and regional compliance.",
      color: "from-pink-500 to-pink-600"
    }
  ]

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Enterprise-Grade Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to train and maintain compliance at scale
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 transform-gpu border-2 hover:border-blue-200">
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Use Cases
function UseCasesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const useCases = [
    {
      title: "Multi-Location Organizations",
      description: "Deploy consistent training across 50+ offices with centralized management and local customization.",
      benefits: ["Standardized onboarding", "Regional compliance", "Centralized reporting"]
    },
    {
      title: "Rapid Scaling Companies",
      description: "Onboard 100+ new hires per month without slowing down your HR team.",
      benefits: ["Automated workflows", "Bulk enrollment", "Self-service access"]
    },
    {
      title: "Regulated Industries",
      description: "Meet strict compliance requirements with audit trails, version control, and certification management.",
      benefits: ["Audit-ready reports", "Compliance tracking", "Automated reminders"]
    }
  ]

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Built for Complex Organizations
          </h2>
          <p className="text-xl text-gray-600">
            Real solutions for real enterprise challenges
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-8 h-full border-2 hover:border-blue-200 transition-colors">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {useCase.description}
                </p>
                <ul className="space-y-3">
                  {useCase.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Security & Compliance
function SecuritySection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Enterprise-Grade Security & Compliance
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Your data security is our top priority. We maintain the highest standards 
              of security and compliance to protect your organization.
            </p>

            <div className="space-y-4">
              {[
                { icon: Lock, text: "SOC 2 Type II Certified" },
                { icon: Shield, text: "GDPR & CCPA Compliant" },
                { icon: Award, text: "ISO 27001 Certified" },
                { icon: Globe, text: "Data residency options" },
                { icon: BarChart3, text: "Complete audit trails" },
                { icon: Users, text: "Role-based access control" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-lg border">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-gray-900">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-8 bg-white border-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Security Features</h3>
            <ul className="space-y-4">
              {[
                "256-bit AES encryption at rest and in transit",
                "SSO integration (SAML, OAuth, OIDC)",
                "Multi-factor authentication (MFA)",
                "IP whitelisting and geo-restrictions",
                "Automated security updates",
                "Regular penetration testing",
                "99.9% uptime SLA with redundancy",
                "Dedicated security team monitoring 24/7"
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Support Section
function SupportSection() {
  return (
    <section className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          White-Glove Support for Enterprise
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          Your success is our priority. Every enterprise customer gets dedicated resources.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Users,
              title: "Dedicated Account Manager",
              description: "Single point of contact who knows your business and proactively ensures success."
            },
            {
              icon: HeadphonesIcon,
              title: "24/7 Priority Support",
              description: "Phone, email, and chat support with guaranteed response times and escalation paths."
            },
            {
              icon: Zap,
              title: "Onboarding & Training",
              description: "Comprehensive onboarding program with admin training and change management support."
            }
          ].map((item, idx) => (
            <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 mb-4">
                <item.icon className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// ROI Section
function ROISection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Proven ROI for Enterprise
          </h2>
          <p className="text-xl text-gray-600">
            Our enterprise customers see measurable impact within 90 days
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { metric: "75%", label: "Reduction in onboarding time" },
            { metric: "90%", label: "Employee completion rates" },
            { metric: "$250k", label: "Average annual savings" },
          ].map((stat, idx) => (
            <Card key={idx} className="p-6 text-center bg-gradient-to-br from-blue-50 to-indigo-50 border-2">
              <div className="text-5xl font-bold text-blue-600 mb-2">{stat.metric}</div>
              <div className="text-gray-700 font-medium">{stat.label}</div>
            </Card>
          ))}
        </div>

        <Card className="p-8 border-2">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Cost Savings Breakdown</h3>
          <div className="space-y-4">
            {[
              { icon: Clock, text: "Reduced HR admin time by 20 hours/week", value: "$52k/year" },
              { icon: Users, text: "Eliminated external training vendors", value: "$120k/year" },
              { icon: DollarSign, text: "Decreased compliance violations", value: "$75k/year" },
              { icon: TrendingUp, text: "Faster time-to-productivity for new hires", value: "$150k/year" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">{item.text}</span>
                </div>
                <span className="font-bold text-green-600">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-24 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.5),transparent_50%)]"></div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-5xl font-bold text-white lg:text-6xl mb-6">
          Ready to Transform Your Training?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Schedule a demo with our enterprise team to see how we can support your organization.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link href="/contact">
            <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-lg px-10 py-7 shadow-2xl shadow-blue-500/50">
              Schedule Enterprise Demo <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="gap-2 text-lg px-10 py-7 bg-white/10 text-white border-white/20 hover:bg-white/20">
            Download ROI Calculator
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 text-gray-400 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Custom pricing</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Volume discounts</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Dedicated support</span>
          </div>
        </div>
      </div>
    </section>
  )
}