"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { 
  Search, 
  Clock, 
  Users, 
  Award, 
  CheckCircle2,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Globe,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

// Course type definition
interface Course {
  id: number
  slug: string
  title: string
  category: string
  duration: string
  learners: string
  level: string
  description: string
  topics: string[]
  certification: boolean
  featured: boolean
}

// Course data
const courses: Course[] = [
  {
    id: 1,
    title: "New Employee Onboarding Essentials",
    slug: "new-employee-onboarding-essentials",
    category: "Employee Onboarding",
    duration: "45 min",
    learners: "2.5k+",
    level: "Beginner",
    description: "Comprehensive introduction to your company culture, values, and expectations for new hires.",
    topics: ["Company Culture", "Team Structure", "First Week Guide", "Resources"],
    certification: true,
    featured: true,
  },
  {
    id: 2,
    title: "Workplace Safety Fundamentals",
    slug: "workplace-safety-fundamentals",
    category: "Workplace Safety",
    duration: "30 min",
    learners: "1.8k+",
    level: "Beginner",
    description: "Essential safety protocols and procedures every employee must know.",
    topics: ["Emergency Procedures", "Ergonomics", "Hazard Identification", "Incident Reporting"],
    certification: true,
    featured: false,
  },
  {
    id: 3,
    slug: "data-privacy-gdpr-compliance",
    title: "Data Privacy & GDPR Compliance",
    category: "Data Privacy & Security",
    duration: "60 min",
    learners: "3.2k+",
    level: "Intermediate",
    description: "Understanding GDPR requirements and best practices for handling customer data.",
    topics: ["GDPR Basics", "Data Protection", "Privacy Rights", "Compliance"],
    certification: true,
    featured: true,
  },
  {
    id: 4,
    slug: "anti-harassment-discrimination-training",
    title: "Anti-Harassment & Discrimination Training",
    category: "HR & Compliance",
    duration: "40 min",
    learners: "2.9k+",
    level: "Beginner",
    description: "Creating a respectful workplace free from harassment and discrimination.",
    topics: ["Workplace Respect", "Legal Requirements", "Reporting", "Prevention"],
    certification: true,
    featured: false,
  },
  {
    id: 5,
    slug: "unconscious-bias-awareness",
    title: "Unconscious Bias Awareness",
    category: "Diversity & Inclusion",
    duration: "35 min",
    learners: "1.5k+",
    level: "Intermediate",
    description: "Recognize and mitigate unconscious biases in decision-making and interactions.",
    topics: ["Bias Recognition", "Impact on Decisions", "Mitigation Strategies", "Inclusive Culture"],
    certification: true,
    featured: false,
  },
  {
    id: 6,
    slug: "business-ethics-code-of-conduct",
    title: "Business Ethics & Code of Conduct",
    category: "Ethics & Code of Conduct",
    duration: "50 min",
    learners: "2.1k+",
    level: "Beginner",
    description: "Understanding ethical standards and decision-making in business contexts.",
    topics: ["Ethical Principles", "Conflicts of Interest", "Confidentiality", "Decision Framework"],
    certification: true,
    featured: true,
  },
  {
    id: 7,
    slug: "cybersecurity-awareness-for-employees",
    title: "Cybersecurity Awareness for Employees",
    category: "Data Privacy & Security",
    duration: "45 min",
    learners: "4.1k+",
    level: "Beginner",
    description: "Protect company data and systems from cyber threats and attacks.",
    topics: ["Phishing", "Password Security", "Social Engineering", "Data Protection"],
    certification: true,
    featured: true,
  },
  {
    id: 8,
    slug: "remote-work-best-practices",
    title: "Remote Work Best Practices",
    category: "Employee Onboarding",
    duration: "30 min",
    learners: "3.5k+",
    level: "Beginner",
    description: "Thrive in a remote work environment with proven productivity strategies.",
    topics: ["Communication", "Time Management", "Work-Life Balance", "Collaboration Tools"],
    certification: true,
    featured: false,
  },
  {
    id: 9,
    slug: "sexual-harassment-prevention-training",
    title: "Fire Safety & Emergency Response",
    category: "Workplace Safety",
    duration: "25 min",
    learners: "1.2k+",
    level: "Beginner",
    description: "Critical fire safety knowledge and emergency evacuation procedures.",
    topics: ["Fire Prevention", "Evacuation Routes", "Fire Extinguishers", "Emergency Contacts"],
    certification: true,
    featured: false,
  },
]

const categories = [
  "All Courses",
  "Employee Onboarding",
  "Workplace Safety",
  "Data Privacy & Security",
  "HR & Compliance",
  "Diversity & Inclusion",
  "Ethics & Code of Conduct",
]

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Courses")

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All Courses" || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredCourses = courses.filter(course => course.featured)

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Courses */}
      <FeaturedCoursesSection courses={featuredCourses} />

      {/* All Courses with Filters */}
      <section className="bg-gray-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          
          {/* Search & Filter */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              
              {/* Search Bar */}
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 h-12 bg-white"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Results Count */}
              <div className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredCourses.length}</span> courses
              </div>
            </div>

            {/* Category Filter */}
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Course Grid */}
          <CourseGrid courses={filteredCourses} />

          {/* No Results */}
          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter to find what you're looking for.</p>
              <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("All Courses") }}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </>
  )
}

// Hero Section Component
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#392A6E] via-[#392A6E] to-[#392A6E] px-6 py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
            <BookOpen className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">100+ Courses Available</span>
          </div>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Ready-to-Deploy
            <span className="block text-blue-200">Compliance Training</span>
          </h1>

          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Professional onboarding and compliance courses built by experts. 
            White-label with your branding or download SCORM files for your LMS.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 gap-2 text-lg px-8 py-6">
              Request Demo <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 gap-2 text-lg px-8 py-6">
              Browse Catalog
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { number: "100+", label: "Courses" },
              { number: "15k+", label: "Learners" },
              { number: "98%", label: "Satisfaction" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Featured Courses Section
function FeaturedCoursesSection({ courses }: { courses: Course[] }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-4">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Most Popular</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our most popular compliance and onboarding courses
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <CourseCard course={course} featured />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Course Grid Component
function CourseGrid({ courses }: { courses: Course[] }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course, idx) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.3, delay: idx * 0.05 }}
        >
          <CourseCard course={course} />
        </motion.div>
      ))}
    </div>
  )
}

// Individual Course Card Component
function CourseCard({ course, featured = false }: { course: Course; featured?: boolean }) {
  return (
    <Card className={`group overflow-hidden transition-all duration-300 hover:shadow-xl ${
      featured ? "border-2 border-blue-200" : "hover:border-blue-200"
    }`}>
      {/* Course Header */}
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-6 border-b">
        {featured && (
          <Badge className="absolute top-4 right-4 bg-blue-600 text-white">
            Featured
          </Badge>
        )}
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>
        <Badge variant="outline" className="text-xs">
          {course.category}
        </Badge>
      </div>

      {/* Course Details */}
      <div className="p-6">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Meta Information */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{course.learners}</span>
          </div>
          {course.certification && (
            <div className="flex items-center gap-1 text-green-600">
              <Award className="h-4 w-4" />
              <span className="text-xs font-medium">Certificate</span>
            </div>
          )}
        </div>

        {/* Topics */}
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-700 mb-2">What You'll Learn:</div>
          <div className="flex flex-wrap gap-2">
            {course.topics.slice(0, 3).map((topic, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                {topic}
              </Badge>
            ))}
            {course.topics.length > 3 && (
              <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                +{course.topics.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <Link href={`/courses/${course.slug}`}>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 group-hover:bg-blue-700 transition-all">
                View Details
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
        </Link>
      </div>
    </Card>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="relative bg-gradient-to-br from-[#392A6E] via-[#392A6E] to-[#392A6E] px-6 py-24 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.5),transparent_50%)]"></div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 mb-8">
          <Globe className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-medium text-blue-400">Available Worldwide</span>
        </div>
        
        <h2 className="text-5xl font-bold text-white lg:text-6xl mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Choose your courses and deploy to your team in 24 hours. Hosted solution or SCORM files - you decide.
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
            <span>White-label branding</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>SCORM compatible</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Instant setup</span>
          </div>
        </div>
      </div>
    </section>
  )
}