"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import {
  FileText,
  Monitor,
  Layout,
  Layers,
  Play,
  ArrowRight,
  Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Category = "All" | "Storyline" | "Rise" | "Storyboard" | "Other"

const portfolioItems = [
  // ── Storyline ──────────────────────────────────────────────────────────────
  {
    id: 1,
    category: "Storyline" as const,
    title: "Cybersecurity Awareness Training",
    description:
      "Interactive Storyline 360 course covering phishing recognition, social engineering, strong passwords & MFA, safe data handling, incident reporting, and remote security best practices.",
    topics: ["Security", "Compliance"],
    duration: "40 min",
    meta: "3 modules",
    gradient: "from-blue-600 via-blue-700 to-indigo-800",
    image: "/images/work/cybersecurity-awareness.png",
    icon: Monitor,
    highlight: "Course",
    features: ["Scenario-Based", "Interactives", "Assessments"],
    demoUrl: "https://elearnify360-cybersecurity-awareness.netlify.app/",
  },
  {
    id: 35,
    category: "Storyline" as const,
    title: "AI Fundamentals",
    description:
      "A short introductory lesson on AI concepts, featuring Synthesia AI avatar videos and cinematic visuals created with NotebookLM — all assembled in Articulate Storyline.",
    topics: ["AI", "Technology"],
    duration: "15 min",
    meta: "1 module",
    gradient: "from-violet-600 via-indigo-600 to-blue-700",
    image: "/images/work/ai-fundamentals.png",
    icon: Monitor,
    highlight: "AI Video Design",
    features: ["Synthesia AI Videos", "NotebookLM Visuals", "Storyline Build"],
    demoUrl: "https://elearnify360-ai-fundamentals.netlify.app/",
  },
  {
    id: 3,
    category: "Storyline" as const,
    title: "Office Ergonomics 360° Scenario",
    description:
      "Immersive 360° office environment where learners identify ergonomic hazards, adjust workstation setups, and make safety decisions through interactive hotspots.",
    topics: ["Safety", "Wellbeing"],
    duration: "30 min",
    meta: "3 scenarios",
    gradient: "from-orange-500 via-orange-600 to-red-700",
    image: "/images/work/office-ergonomics.png",
    icon: Monitor,
    highlight: "360° Scenario",
    features: ["360° Hotspots", "Decision Points"],
    demoUrl: "https://elearnify360-office-ergonomics.netlify.app/",
  },
  {
    id: 34,
    category: "Storyline" as const,
    title: "Fall Protection",
    description:
      "A course on working at height safety, covering fall hazards, proper use of fall protection equipment, and safe practices to prevent incidents on the job.",
    topics: ["Safety", "Compliance"],
    duration: "30 min",
    meta: "1 module",
    gradient: "from-yellow-500 via-orange-500 to-red-600",
    image: "/images/work/fall-protection.png",
    icon: Monitor,
    highlight: "Safety Training",
    features: ["Auto-Advance", "Animated Slides", "Visual Storytelling"],
    demoUrl: "https://elearnify360-fall-protection-module.netlify.app/",
  },
  {
    id: 18,
    category: "Storyline" as const,
    title: "Quick Excel Tips For Better Productivity",
    description:
      "Explore our course featuring a software simulation that provides quick tips for better productivity in Excel.",
    topics: ["Excel", "Productivity"],
    duration: "50 min",
    meta: "75 slides",
    gradient: "from-cyan-600 via-sky-700 to-blue-800",
    image: "/images/work/quick-tips-excel.png",
    icon: Monitor,
    highlight: "Software Simulation",
    features: ["Try/Show Modes", "Screen Capture", "Auto-Hints"],
    demoUrl: "https://elearnify360-quick-excel-tips.netlify.app/",
  },
  {
    id: 32,
    category: "Storyline" as const,
    title: "Dental Implant Procedure",
    description:
      "An interactive video course on the dental implant procedure. The video pauses at key moments to present questions — answer and continue to build understanding step by step.",
    topics: ["Healthcare", "Medical"],
    duration: "20 min",
    meta: "1 module",
    gradient: "from-sky-500 via-cyan-600 to-teal-700",
    image: "/images/work/dental-implant-procedure.png",
    icon: Monitor,
    highlight: "Interactive Video",
    features: ["Interactive Video", "Knowledge Checks", "SCORM Ready"],
    demoUrl: "https://elearnify360-dental-implant-procedure.netlify.app/",
  },
  {
    id: 23,
    category: "Storyline" as const,
    title: "Brewing the Perfect Cup",
    description:
      "Most likely, you have already savoured a cup that stopped you mid-sip. Quite plausible that you want to recreate that magic at home. Let's see how to brew a pour-over so good that your morning routine will never be the same again!",
    topics: ["Design Showcase", "Glassmorphism"],
    duration: "15 min",
    meta: "12 slides",
    gradient: "from-purple-500 via-pink-500 to-orange-400",
    image: "/images/work/brewing-the-perfect-cup.png",
    icon: Monitor,
    highlight: "Glassmorphism UI",
    features: ["Frosted Glass Effects", "Visual Storytelling", "Animated UI"],
    demoUrl: "https://elearnify360-brewing-perfect-cup.netlify.app/",
  },

  // ── Rise ───────────────────────────────────────────────────────────────────
  {
    id: 36,
    category: "Rise" as const,
    title: "Effective Communication Skills",
    description:
      "A course on effective communication in the workplace, with real-world scenarios to practise active listening, clarity, and confident messaging.",
    topics: ["Communication", "Soft Skills"],
    duration: "20 min",
    meta: "5 lessons",
    gradient: "from-rose-500 via-pink-500 to-fuchsia-600",
    image: "/images/work/effective-communication-skills.png",
    icon: Layout,
    highlight: "Microlearning",
    features: ["Scenario-Based", "Bite-Sized Lessons", "Mobile Responsive"],
    demoUrl: "https://elearnify360-effective-communication.netlify.app/",
  },
  {
    id: 24,
    category: "Rise" as const,
    title: "Introduction to Cryptocurrency",
    description:
      "Beginner-friendly Rise 360 course covering blockchain fundamentals, how digital currencies work, key crypto assets, and real-world applications in today's financial landscape.",
    topics: ["Finance", "Crypto"],
    duration: "45 min",
    meta: "8 lessons",
    gradient: "from-blue-500 via-indigo-600 to-violet-700",
    image: "/images/work/intro-to-cryptocurrency.png",
    icon: Layout,
    highlight: "Vector Illustrations",
    features: ["Interactive Blocks", "Assessments", "Mobile Responsive"],
    demoUrl: "https://elearnify360-intro-to-cryptocurrency.netlify.app/",
  },
  {
    id: 25,
    category: "Rise" as const,
    title: "How to Spot Phishing Email in 3 Minutes",
    description:
      "Bite-sized microlearning course that teaches employees how to recognise phishing emails, suspicious links, and social engineering tactics before they cause harm.",
    topics: ["Security", "Compliance"],
    duration: "10 min",
    meta: "5 lessons",
    gradient: "from-red-500 via-orange-500 to-amber-500",
    image: "/images/work/how-to-spot-phising.png",
    icon: Layout,
    highlight: "Microlearning Format",
    features: ["Bite-Sized Lessons", "Real Examples", "Mobile Responsive"],
    demoUrl: "https://elearnify360-how-to-spot-phishing.netlify.app/",
  },
  {
    id: 26,
    category: "Rise" as const,
    title: "Foundations of Healthy Living",
    description:
      "A practical Rise 360 course covering nutrition, physical activity, sleep, and mental wellbeing — helping learners build simple, sustainable habits for a healthier life.",
    topics: ["Wellbeing", "Health"],
    duration: "30 min",
    meta: "6 lessons",
    gradient: "from-green-400 via-emerald-500 to-teal-600",
    image: "/images/work/healthy-living-2.png",
    icon: Layout,
    highlight: "Wellness",
    features: ["Practical Tips", "Reflection Activities", "Mobile Responsive"],
    demoUrl: "https://elearnify360-healthy-living.netlify.app/",
  },
  {
    id: 27,
    category: "Rise" as const,
    title: "Introduction to Strategic Management",
    description:
      "A clean Rise 360 template showcasing a professional course layout for strategic management topics — ready to customise with your own content and branding.",
    topics: ["Management", "Template"],
    duration: "Self-paced",
    meta: "5 lessons",
    gradient: "from-slate-600 via-blue-700 to-indigo-800",
    image: "/images/work/intro-to-strategic-management-2.png",
    icon: Layout,
    highlight: "Rise Template",
    features: ["Clean Layout", "Fully Customisable", "Mobile Responsive"],
    demoUrl: "https://elearnify360-strategic-management.netlify.app/",
  },
  {
    id: 28,
    category: "Rise" as const,
    title: "Data Privacy and Protection",
    description:
      "Rise 360 course covering core data privacy principles, employee responsibilities, and best practices for handling personal data securely and in line with regulations.",
    topics: ["Privacy", "Compliance"],
    duration: "35 min",
    meta: "6 lessons",
    gradient: "from-cyan-600 via-teal-600 to-emerald-700",
    image: "/images/work/data-privacy-and-protection.png",
    icon: Layout,
    highlight: "Compliance Ready",
    features: ["GDPR Aligned", "Scenario Blocks", "Mobile Responsive"],
    demoUrl: "https://elearnify360-data-privacy-protection.netlify.app/",
  },
  // ── Storyboard ─────────────────────────────────────────────────────────────
  {
    id: 10,
    category: "Storyboard" as const,
    title: "PIPEDA Privacy Fundamentals",
    description:
      "A screen-by-screen storyboard for a Rise 360 course on PIPEDA privacy principles, covering employee responsibilities, data handling, and compliance requirements.",
    topics: ["Privacy", "Compliance"],
    duration: "1 module",
    meta: "Rise 360 Storyboard",
    gradient: "from-indigo-600 via-violet-700 to-purple-800",
    image: "/images/work/PIPEDA-and-privacy-fundamentals.png",
    icon: FileText,
    highlight: "PIPEDA Compliance",
    features: ["Screen-by-Screen Plan", "Rise 360 Format"],
    demoUrl: "https://drive.google.com/file/d/1BZy5GOVbgVUsstapd0LFwM5PZdO8SBTI/view?usp=sharing",
  },
  {
    id: 9,
    category: "Storyboard" as const,
    title: "Chemical Safety in the Workplace",
    description:
      "A screen-by-screen build plan for the GHS hazard communication module in Articulate Storyline, covering text, narration, visuals, and interactions.",
    topics: ["Safety", "Compliance"],
    duration: "1 module",
    meta: "GHS Labeling",
    gradient: "from-slate-600 via-slate-700 to-gray-800",
    image: "/images/work/chemical-safety-in-workplace.png",
    icon: FileText,
    highlight: "GHS Labeling Storyboard",
    features: ["Screen-by-Screen Plan", "Narration Scripts", "Interaction Specs"],
    demoUrl: "https://drive.google.com/file/d/1UaJ0v6V6A6YTp1UsWjGxWMVenHoYzuAH/view?usp=sharing",
  },

  // ── Other ──────────────────────────────────────────────────────────────────
  {
    id: 33,
    category: "Other" as const,
    tool: "Synthesia",
    title: "Sales AI System",
    description:
      "An AI sales coach teaches simple, practical ways to guide conversations, build trust, and turn prospects into customers.",
    topics: ["Sales", "Synthesia"],
    duration: "Self-paced",
    meta: "1 module",
    gradient: "from-blue-600 via-violet-600 to-purple-700",
    image: "/images/work/sales-ai-system.png",
    icon: Package,
    highlight: "AI Sales Coach",
    features: ["AI Avatar", "Video Editing", "Practical Techniques"],
    demoUrl: "/work/sales-ai-system",
  },
  {
    id: 29,
    category: "Other" as const,
    tool: "ScormStack",
    title: "New Employee Onboarding",
    description:
      "New employee onboarding course for onboarding employees, featuring a variety of activities and assessments.",
    topics: ["Onboarding", "HR"],
    duration: "30 min",
    meta: "4 modules",
    gradient: "from-blue-500 via-indigo-600 to-violet-700",
    image: "/images/work/employee-onboarding.png",
    icon: Package,
    highlight: "Onboarding",
    features: ["Assessments", "Web Simulation", "Responsive"],
    outputFormats: ["SCORM 1.2", "SCORM 2004", "HTML5"],
    demoUrl: "https://elearnify360-employee-onboarding.netlify.app/",
  },
  {
    id: 30,
    category: "Other" as const,
    tool: "iSpring",
    title: "Fire Safety",
    description:
      "iSpring course covering rules and behaviour during emergencies, with quizzes, drag-and-drop activities, and branching scenarios to prepare employees for real situations.",
    topics: ["Safety", "Emergency Preparedness"],
    duration: "25 min",
    meta: "4 modules",
    gradient: "from-orange-500 via-red-500 to-rose-600",
    image: "/images/work/fire-safety.png",
    icon: Package,
    highlight: "Safety",
    features: ["Drag-and-Drop", "Scenarios", "Quizzes"],
    outputFormats: ["SCORM 1.2", "SCORM 2004", "xAPI", "AICC", "cmi5", "HTML5", "PDF"],
    demoUrl: "https://elearnify360-fire-safety.netlify.app/",
  },
  {
    id: 31,
    category: "Other" as const,
    tool: "Canva",
    title: "Ethics and Code of Conduct",
    description:
      "A quick, visually polished course built in Canva covering workplace ethics, expected behaviours, and code of conduct essentials for employees.",
    topics: ["Ethics", "Code of Conduct"],
    duration: "15 min",
    meta: "1 module",
    gradient: "from-violet-500 via-purple-600 to-indigo-700",
    image: "/images/work/ethics-and-code-of-conduct.png",
    icon: Package,
    highlight: "Ethics",
    features: ["Self-Paced", "Visual Storytelling"],
    outputFormats: ["PDF", "MP4", "Web"],
    demoUrl: "https://canva.link/t9foj2wauuumqme",
  },
]

const categoryConfig: Record<
  Exclude<Category, "All">,
  {
    label: string
    activeClass: string
    borderClass: string
    iconBg: string
    icon: React.ElementType
    description: string
  }
> = {
  Storyline: {
    label: "Storyline 360",
    activeClass: "bg-brand border-brand text-brand-ink shadow-lg shadow-brand/20",
    borderClass: "border-blue-600",
    iconBg: "bg-blue-100 text-blue-600",
    icon: Monitor,
    description: "Interactive, scenario-rich courses built in Articulate Storyline 360",
  },
  Rise: {
    label: "Rise 360",
    activeClass: "bg-brand border-brand text-brand-ink shadow-lg shadow-brand/20",
    borderClass: "border-teal-600",
    iconBg: "bg-teal-100 text-teal-600",
    icon: Layout,
    description: "Clean, responsive microlearning built in Articulate Rise 360",
  },
  Other: {
    label: "Other Tools",
    activeClass: "bg-brand border-brand text-brand-ink shadow-lg shadow-brand/20",
    borderClass: "border-orange-500",
    iconBg: "bg-orange-100 text-orange-600",
    icon: Package,
    description: "Courses built with iSpring Suite, ScormStack, and other tools",
  },
  Storyboard: {
    label: "Storyboard",
    activeClass: "bg-brand border-brand text-brand-ink shadow-lg shadow-brand/20",
    borderClass: "border-violet-600",
    iconBg: "bg-violet-100 text-violet-600",
    icon: FileText,
    description: "Detailed design blueprints, scripts, and visual prototypes",
  },
}

const cardBadgeClass: Record<Exclude<Category, "All">, string> = {
  Storyline: "bg-blue-100 text-blue-700 border-brand-line",
  Rise: "bg-teal-100 text-teal-700 border-teal-200",
  Storyboard: "bg-violet-100 text-violet-700 border-violet-200",
  Other: "bg-orange-100 text-orange-700 border-orange-200",
}


export default function WorkPage() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <ProcessSection />
    </>
  )
}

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
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
            <Layers className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Portfolio</span>
          </div>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Our eLearning
            <span className="block text-blue-300">Work & Portfolio</span>
          </h1>

          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of Articulate Storyline 360, Rise 360, storyboard examples,
            and courses built with iSpring, ScormStack, and more.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {(Object.entries(categoryConfig) as [Exclude<Category, "All">, typeof categoryConfig[keyof typeof categoryConfig]][]).map(([key, cfg]) => {
              const Icon = cfg.icon
              return (
                <div
                  key={key}
                  className="flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-5 py-2.5"
                >
                  <Icon className="h-4 w-4 text-white" />
                  <span className="text-sm font-medium text-white">{cfg.label}</span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function PortfolioSection() {
  const [active, setActive] = useState<Category>("All")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  const filtered = portfolioItems.filter((p) => active === "All" || p.category === active)

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
            <span className="text-sm font-medium text-blue-600">Sample Work</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Browse Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Filter by tool to explore Storyline interactions, Rise courses, storyboards, and more
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {(["All", "Storyline", "Rise", "Other", "Storyboard"] as Category[]).map((cat) => {
              const isActive = active === cat
              const activeClass =
                cat === "All"
                  ? "bg-brand border-brand text-brand-ink shadow-lg shadow-brand/20"
                  : categoryConfig[cat].activeClass
              const count =
                cat === "All"
                  ? portfolioItems.length
                  : portfolioItems.filter((p) => p.category === cat).length
              const label =
                cat === "All" ? "All Work" : categoryConfig[cat].label
              const Icon = cat !== "All" ? categoryConfig[cat].icon : null

              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`flex items-center gap-2 rounded-full border-2 px-6 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 ease-out ${
                    isActive
                      ? activeClass
                      : "bg-white border-brand-line text-brand-text-hover hover:border-brand hover:bg-brand-tint"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      isActive ? "bg-white/20" : "bg-brand-tint text-brand-text"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </motion.div>
        </div>

        {/* Category description banner */}
        {active !== "All" && (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center gap-4 rounded-xl border-l-4 bg-white p-5 mb-10 shadow-sm ${categoryConfig[active].borderClass}`}
          >
            {(() => {
              const Icon = categoryConfig[active].icon
              return (
                <div
                  className={`h-10 w-10 rounded-lg ${categoryConfig[active].iconBg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              )
            })()}
            <div>
              <p className="font-semibold text-gray-900">{categoryConfig[active].label}</p>
              <p className="text-sm text-gray-600">{categoryConfig[active].description}</p>
            </div>
          </motion.div>
        )}

        {/* Portfolio grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <PortfolioCard key={item.id} item={item} idx={idx} isInView={isInView} />
          ))}
        </div>

      </div>
    </section>
  )
}

function PortfolioCard({
  item,
  idx,
  isInView,
}: {
  item: (typeof portfolioItems)[number]
  idx: number
  isInView: boolean
}) {
  const Icon = item.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.4, delay: idx * 0.06 }}
    >
      <CardInner item={item} />
    </motion.div>
  )
}

function CardInner({ item }: { item: (typeof portfolioItems)[number] }) {
  const Icon = item.icon
  return (
    <Card className="group overflow-hidden border hover:border-brand-line hover:shadow-xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 transform-gpu h-full flex flex-col p-0 gap-0">
      {/* Thumbnail */}
      <div className={`relative h-56 bg-gradient-to-br ${item.gradient} overflow-hidden`}>
        {"image" in item ? (
          <Image src={item.image as string} alt={item.title} fill className="object-cover" />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                <Icon className="h-8 w-8 text-white" />
              </div>
            </div>
          </>
        )}
        <div className="absolute top-3 right-3">
          <span className="rounded-full bg-black/30 backdrop-blur-sm border border-white/20 px-3 py-1 text-xs font-medium text-white">
            {"tool" in item ? (item as typeof item & { tool: string }).tool : categoryConfig[item.category].label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.topics.map((topic) => (
            <span key={topic} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {topic}
            </span>
          ))}
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors leading-snug">
          {item.title}
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed flex-grow">
          {item.description}
        </p>

        {item.features.length > 0 && (
          <div className="mt-4 mb-4 flex flex-wrap gap-1.5">
            {item.features.map((f) => (
              <span key={f} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                {f}
              </span>
            ))}
          </div>
        )}

        {"demoUrl" in item ? (
          <a href={item.demoUrl} target="_blank" rel="noopener noreferrer" className="w-full">
            <Button size="sm" className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white">
              <Play className="h-3.5 w-3.5" />
              Preview Course
            </Button>
          </a>
        ) : (
          <Link href="/contact">
            <Button variant="outline" size="sm" className="w-full gap-2 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600">
              Request Sample
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </Card>
  )
}

function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We learn about your audience, goals, and content. A short call is all it takes to get aligned on scope and direction.",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      number: "02",
      title: "Storyboard",
      description:
        "We map out the course structure and script. If you have existing content, we shape it into a learning flow. If not, we write it from scratch.",
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-100",
    },
    {
      number: "03",
      title: "Build",
      description:
        "We design and develop the course using the right tool for your needs, whether that's Storyline, Rise, iSpring, or something else.",
      color: "text-orange-500",
      bg: "bg-orange-50",
      border: "border-orange-100",
    },
    {
      number: "04",
      title: "Deliver",
      description:
        "You receive a review-ready course. We incorporate feedback, finalise the build, and hand off files ready for your LMS.",
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-100",
    },
  ]

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8 border-t border-gray-100">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 mb-4">
            <span className="text-sm font-medium text-gray-600">How We Work</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">From Brief to Build</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A simple four-step process designed to keep things fast, clear, and collaborative.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className={`relative rounded-2xl border ${step.border} ${step.bg} p-8`}
            >
              <span className={`text-4xl font-black ${step.color} opacity-20 leading-none`}>
                {step.number}
              </span>
              <h3 className={`text-xl font-bold text-gray-900 mt-3 mb-3`}>{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              {idx < steps.length - 1 && (
                <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="h-5 w-5 text-gray-300" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 mt-12 shadow-lg shadow-blue-600/20"
        >
          <div>
            <p className="font-semibold text-white text-lg">Ready to build something great?</p>
            <p className="text-blue-100 text-sm mt-0.5">Tell us about your project and we'll take it from there.</p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6 gap-2">
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
