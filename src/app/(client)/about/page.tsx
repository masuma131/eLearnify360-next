"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { 
  ArrowRight,
  CheckCircle2,
  Users,
  Target,
  Zap,
  Award,
  Globe,
  TrendingUp,
  Shield,
  Heart,
  Lightbulb,
  Rocket
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* Our Story */}
      <StorySection />

      {/* Core Values */}
      <ValuesSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* Stats Section */}
      <StatsSection />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#392A6E] via-[#392A6E] to-[#392A6E] px-6 py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
            <Rocket className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">About eLearnify360</span>
          </div>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Simplifying Compliance Training
            <span className="block text-blue-200">For Tech Startups</span>
          </h1>

          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            We believe employee onboarding and compliance training shouldn't be complicated. 
            That's why we create ready-to-deploy courses that save you time, money, and headaches.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 gap-2 text-lg px-8 py-6">
              Get Started <ArrowRight className="h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 gap-2 text-lg px-8 py-6"
            >
              View Courses
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Mission & Vision Section
function MissionVisionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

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
            Our Mission & Vision
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering companies to build compliant, engaged workforces through exceptional training experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 h-full border-2 hover:border-blue-200 transition-colors">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To eliminate the complexity and cost barriers of compliance training for growing tech companies. 
                We deliver professional, ready-to-deploy courses that teams actually want to complete.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-8 h-full border-2 hover:border-purple-200 transition-colors">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                A world where every startup can onboard employees and maintain compliance without expensive 
                consultants or months of content development. Training that's accessible, affordable, and actually works.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Story Section
function StorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="inline-flex h-32 w-32 items-center justify-center rounded-full bg-blue-600 mb-6">
                  <Rocket className="h-16 w-16 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">2024</h3>
                <p className="text-gray-600">Founded to solve real problems</p>
              </div>
            </div>
            

            
            {/* Floating stat cards */}
            <div className="absolute -right-4 top-1/4 bg-white rounded-lg shadow-xl p-4 w-48">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Companies Served</p>
                  <p className="font-bold text-gray-900">50+</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-1/4 bg-white rounded-lg shadow-xl p-4 w-48">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Learners Trained</p>
                  <p className="font-bold text-gray-900">15,000+</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-6">
              <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
              <span className="text-sm font-medium text-blue-600">Our Story</span>
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Born From Real Startup Challenges
            </h2>

            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                We started eLearnify360 after experiencing the pain of building compliance training 
                from scratch at multiple tech startups. Every company faced the same challenges: 
                expensive consultants, months of development time, and courses that employees dreaded.
              </p>
              
              <p>
                There had to be a better way. That's when we discovered Articulate 360 and realized 
                we could create professional, engaging courses that startups could deploy immediately—no 
                custom development required.
              </p>
              
              <p>
                Today, we serve growing tech companies across North America, providing the same 
                high-quality training that enterprise companies spend millions to develop. Whether 
                you need our hosted solution or SCORM files for your own LMS, we make compliance 
                training simple, affordable, and actually enjoyable.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700">
                Our Courses <ArrowRight className="h-5 w-5" />
              </Button>
              <Link href="/contact" className="text-blue-600 hover:text-blue-700 font-medium">
                Get in Touch →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Core Values Section
function ValuesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const values = [
    {
      icon: Zap,
      title: "Speed & Simplicity",
      description: "Deploy professional training in 24 hours, not 24 weeks. We eliminate complexity so you can focus on growth.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-100",
      iconColor: "text-yellow-600"
    },
    {
      icon: Heart,
      title: "Learner-Centric",
      description: "Training should be engaging, not exhausting. We design courses people actually want to complete.",
      color: "from-pink-500 to-red-500",
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600"
    },
    {
      icon: Shield,
      title: "Quality & Compliance",
      description: "Expert-designed content that meets regulatory standards while exceeding learner expectations.",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Enterprise-grade training at startup-friendly prices. Everyone deserves world-class onboarding.",
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600"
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
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <Award className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">What Drives Us</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These principles guide everything we do, from course design to customer support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all hover:-translate-y-1 border-2 hover:border-blue-200">
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4`}>
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Why Choose Us Section
function WhyChooseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const reasons = [
    {
      title: "Built by Experts",
      description: "Instructional designers with decades of experience creating compliance training for Fortune 500 companies.",
      icon: Award
    },
    {
      title: "Articulate 360 Powered",
      description: "Industry-leading authoring tools ensure professional, interactive, and mobile-responsive courses.",
      icon: Zap
    },
    {
      title: "Flexible Deployment",
      description: "Choose hosted solution or download SCORM files. Your business, your choice.",
      icon: Globe
    },
    {
      title: "White-Label Ready",
      description: "Every course can be branded with your logo, colors, and company-specific content.",
      icon: Target
    },
    {
      title: "Constantly Updated",
      description: "Quarterly content updates ensure you're always compliant with the latest regulations.",
      icon: TrendingUp
    },
    {
      title: "Exceptional Support",
      description: "Dedicated account managers and priority support for all customers.",
      icon: Users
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
            Why Choose eLearnify360?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just another course provider—we're your compliance training partner
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <reason.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {reason.description}
                    </p>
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

// Stats Section
function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const stats = [
    { number: "100+", label: "Ready-to-Deploy Courses" },
    { number: "50+", label: "Tech Startups Served" },
    { number: "15,000+", label: "Employees Trained" },
    { number: "98%", label: "Customer Satisfaction" },
  ]

  return (
    <section ref={ref} className="bg-gradient-to-br from-blue-600 to-indigo-700 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-blue-100">
            Helping companies build better workforces, one course at a time
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-blue-100 text-lg">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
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
          Join the growing number of tech startups that trust eLearnify360 for compliance training.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-lg px-10 py-7 shadow-2xl shadow-blue-500/50">
            Request Demo <ArrowRight className="h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 text-lg px-10 py-7 bg-white/10 text-white border-white/20 hover:bg-white/20">
            View Pricing
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 text-gray-400 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Setup in 24 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>No long-term contracts</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>White-label included</span>
          </div>
        </div>
      </div>
    </section>
  )
}