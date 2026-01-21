"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { notFound } from "next/navigation"
import Link from "next/link"
import { 
  Clock, 
  Users, 
  Award, 
  CheckCircle2,
  ArrowRight,
  BookOpen,
  PlayCircle,
  Download,
  BarChart3,
  Shield,
  ChevronLeft,
  Target,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { use } from "react"


// Course type (same as in courses/page.tsx - ideally move to shared types file)
interface Course {
  id: number
  slug: string
  title: string
  category: string
  duration: string
  learners: string
  level: string
  description: string
  longDescription: string
  topics: string[]
  learningObjectives: string[]
  certification: boolean
  featured: boolean
  prerequisites: string[]
  targetAudience: string[]
  courseOutline: {
    module: string
    lessons: string[]
  }[]
}

// Mock course data (in production, this would come from a CMS or API)
const coursesData: Course[] = [
  {
    id: 1,
    slug: "new-employee-onboarding-essentials",
    title: "New Employee Onboarding Essentials",
    category: "Employee Onboarding",
    duration: "45 min",
    learners: "2.5k+",
    level: "Beginner",
    description: "Comprehensive introduction to your company culture, values, and expectations for new hires.",
    longDescription: "Welcome your new team members with a comprehensive onboarding experience that sets them up for success from day one. This course covers everything new employees need to know about your organization, from company culture and values to practical day-to-day operations. Customize this course with your company-specific policies, team structures, and resources to create a seamless onboarding experience that reduces time-to-productivity and increases employee engagement.",
    topics: ["Company Culture", "Team Structure", "First Week Guide", "Resources & Tools"],
    learningObjectives: [
      "Understand your company's mission, vision, and core values",
      "Navigate organizational structure and key departments",
      "Access essential tools and resources for daily work",
      "Build connections with team members and stakeholders",
      "Complete first-week tasks and compliance requirements"
    ],
    certification: true,
    featured: true,
    prerequisites: [],
    targetAudience: [
      "New full-time employees",
      "Contract workers joining the organization",
      "Interns and temporary staff",
      "Managers onboarding new team members"
    ],
    courseOutline: [
      {
        module: "Welcome to the Company",
        lessons: [
          "Company history and milestones",
          "Mission, vision, and values",
          "Leadership team introduction",
          "Company culture overview"
        ]
      },
      {
        module: "Your Role & Team",
        lessons: [
          "Understanding your position",
          "Team structure and reporting lines",
          "Key stakeholders and collaborators",
          "Communication channels and protocols"
        ]
      },
      {
        module: "Tools & Resources",
        lessons: [
          "Essential software and platforms",
          "IT setup and support",
          "HR systems and benefits portal",
          "Internal knowledge bases"
        ]
      },
      {
        module: "First Week Success",
        lessons: [
          "Week one checklist",
          "Setting up your workspace",
          "Initial training requirements",
          "Building early relationships"
        ]
      }
    ]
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
    longDescription: "Navigate the complex landscape of data privacy regulations with confidence. This comprehensive course covers GDPR fundamentals, data protection principles, and practical implementation strategies for your organization. Learn how to handle personal data responsibly, respond to data subject requests, and maintain compliance with evolving privacy regulations across global markets.",
    topics: ["GDPR Basics", "Data Protection", "Privacy Rights", "Compliance Frameworks"],
    learningObjectives: [
      "Understand GDPR principles and key requirements",
      "Identify and classify personal data in your systems",
      "Implement data protection by design and default",
      "Respond to data subject access requests (DSARs)",
      "Recognize and report data breaches appropriately"
    ],
    certification: true,
    featured: true,
    prerequisites: ["Basic understanding of data handling"],
    targetAudience: [
      "All employees handling customer data",
      "Marketing and sales professionals",
      "Product and engineering teams",
      "Customer support representatives"
    ],
    courseOutline: [
      {
        module: "GDPR Fundamentals",
        lessons: [
          "What is GDPR and why it matters",
          "Key principles of data protection",
          "Scope and territorial reach",
          "Penalties for non-compliance"
        ]
      },
      {
        module: "Personal Data Management",
        lessons: [
          "Defining personal and sensitive data",
          "Lawful basis for processing",
          "Data minimization practices",
          "Retention and deletion policies"
        ]
      },
      {
        module: "Individual Rights",
        lessons: [
          "Right to access and portability",
          "Right to rectification and erasure",
          "Right to restrict processing",
          "Handling data subject requests"
        ]
      },
      {
        module: "Compliance & Accountability",
        lessons: [
          "Privacy by design and default",
          "Data protection impact assessments",
          "Breach notification procedures",
          "Documentation and record-keeping"
        ]
      }
    ]
  },
  {
    id: 7,
    slug: "cybersecurity-awareness-employees",
    title: "Cybersecurity Awareness for Employees",
    category: "Data Privacy & Security",
    duration: "45 min",
    learners: "4.1k+",
    level: "Beginner",
    description: "Protect company data and systems from cyber threats and attacks.",
    longDescription: "Empower your workforce to be the first line of defense against cyber threats. This essential course covers common attack vectors, security best practices, and practical steps employees can take to protect sensitive information. Through real-world scenarios and interactive examples, learners will develop the skills to recognize, avoid, and report security incidents before they impact your organization.",
    topics: ["Phishing Detection", "Password Security", "Social Engineering", "Data Protection"],
    learningObjectives: [
      "Identify phishing emails and suspicious communications",
      "Create and manage strong, unique passwords",
      "Recognize social engineering tactics and manipulation",
      "Secure devices and protect sensitive information",
      "Report security incidents through proper channels"
    ],
    certification: true,
    featured: true,
    prerequisites: [],
    targetAudience: [
      "All employees with computer access",
      "Remote and hybrid workers",
      "Contractors and temporary staff",
      "Team leads and managers"
    ],
    courseOutline: [
      {
        module: "Understanding Cyber Threats",
        lessons: [
          "Common types of cyberattacks",
          "The cost of security breaches",
          "Your role in cybersecurity",
          "Real-world breach case studies"
        ]
      },
      {
        module: "Phishing & Email Security",
        lessons: [
          "Recognizing phishing attempts",
          "Analyzing suspicious emails",
          "Safe link and attachment practices",
          "Reporting phishing incidents"
        ]
      },
      {
        module: "Password & Access Management",
        lessons: [
          "Creating strong passwords",
          "Multi-factor authentication (MFA)",
          "Password managers and tools",
          "Avoiding credential sharing"
        ]
      },
      {
        module: "Safe Work Practices",
        lessons: [
          "Securing physical workspaces",
          "Public Wi-Fi and remote work risks",
          "Mobile device security",
          "Data handling and disposal"
        ]
      }
    ]
  }
]

interface CourseDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = use(params)
  const course = coursesData.find(c => c.slug === slug)

  if (!course) {
    notFound()
  }

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb & Back */}
      <BreadcrumbSection course={course} />

      {/* Hero Section */}
      <CourseHero course={course} />

      {/* Course Overview */}
      <CourseOverview course={course} />

      {/* Learning Objectives */}
      <LearningObjectives objectives={course.learningObjectives} />

      {/* Course Outline */}
      <CourseOutline outline={course.courseOutline} />

      {/* Target Audience & Prerequisites */}
      <AudiencePrerequisites course={course} />

      {/* CTA Section */}
      <CTASection course={course} />

      {/* Related Courses */}
      <RelatedCourses currentCourse={course} />

      <Footer />
    </>
  )
}

// Breadcrumb Section
function BreadcrumbSection({ course }: { course: Course }) {
  return (
    <section className="bg-gray-50 px-6 py-6 border-b">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/courses" className="hover:text-blue-600 transition-colors">
            Courses
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{course.title}</span>
        </div>
        <Link 
          href="/courses" 
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mt-4 font-medium"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to all courses
        </Link>
      </div>
    </section>
  )
}

// Course Hero Section
function CourseHero({ course }: { course: Course }) {
  return (
    <section className="relative bg-gradient-to-br from-[#392A6E] via-[#392A6E] to-[#392A6E] px-6 py-16 lg:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 h-96 w-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 h-96 w-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Course Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              {course.category}
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {course.title}
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              {course.description}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2 text-white">
                <Clock className="h-5 w-5" />
                <span className="font-medium">{course.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Users className="h-5 w-5" />
                <span className="font-medium">{course.learners} learners</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <BarChart3 className="h-5 w-5" />
                <span className="font-medium">{course.level}</span>
              </div>
              {course.certification && (
                <div className="flex items-center gap-2 text-green-300">
                  <Award className="h-5 w-5" />
                  <span className="font-medium">Certificate included</span>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 gap-2 text-lg px-8 py-6 shadow-xl">
                Request Demo <ArrowRight className="h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white/10 gap-2 text-lg px-8 py-6"
              >
                <Download className="h-5 w-5" />
                Download SCORM
              </Button>
            </div>
          </motion.div>

          {/* Right: Course Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="overflow-hidden bg-white shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 mb-4 hover:bg-blue-700 transition-colors cursor-pointer">
                    <PlayCircle className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">Preview Course</p>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">What's Included:</h3>
                <ul className="space-y-3">
                  {[
                    "Full course access",
                    "Downloadable resources",
                    "Certificate of completion",
                    "Lifetime access",
                    "Mobile & desktop compatible"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Separator className="my-6" />
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>SOC 2 & GDPR Compliant</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Course Overview Section
function CourseOverview({ course }: { course: Course }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-white px-6 py-16 lg:py-24">
      <motion.div 
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Overview</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          {course.longDescription}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 border-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">For Your Team</h3>
            </div>
            <p className="text-gray-600">
              Deploy to your entire organization with our hosted LMS solution. Track progress, issue certificates, and ensure compliance across all departments.
            </p>
          </Card>

          <Card className="p-6 border-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Download className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">For Your LMS</h3>
            </div>
            <p className="text-gray-600">
              Download SCORM 1.2 or 2004 packages to host on your own learning management system. Full ownership and customization available.
            </p>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}

// Learning Objectives Section
function LearningObjectives({ objectives }: { objectives: string[] }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Learning Objectives</h2>
          <p className="text-lg text-gray-600 mb-8">
            By the end of this course, learners will be able to:
          </p>

          <div className="grid gap-4">
            {objectives.map((objective, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex items-start gap-4 bg-white p-4 rounded-lg border hover:border-blue-200 transition-colors"
              >
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <p className="text-gray-700 pt-1">{objective}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Course Outline Section
function CourseOutline({ outline }: { outline: Course['courseOutline'] }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section ref={ref} className="bg-white px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Course Outline</h2>
          
          <div className="space-y-6">
            {outline.map((module, idx) => (
              <Card key={idx} className="overflow-hidden border-2 hover:border-blue-200 transition-colors">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{idx + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{module.module}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {module.lessons.map((lesson, lessonIdx) => (
                      <li key={lessonIdx} className="flex items-start gap-3">
                        <PlayCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Audience & Prerequisites Section
function AudiencePrerequisites({ course }: { course: Course }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Target Audience */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Who Should Take This?</h3>
              </div>
              <ul className="space-y-3">
                {course.targetAudience.map((audience, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{audience}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Prerequisites */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Prerequisites</h3>
              </div>
              {course.prerequisites.length > 0 ? (
                <ul className="space-y-3">
                  {course.prerequisites.map((prereq, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{prereq}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-lg">
                  <Zap className="h-6 w-6 text-green-600" />
                  <p className="text-gray-700 font-medium">No prerequisites required - perfect for beginners!</p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection({ course }: { course: Course }) {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.5),transparent_50%)]"></div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Deploy This Course?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Get {course.title} set up for your team in under 24 hours. Choose hosted solution or download SCORM files.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-lg px-10 py-7 shadow-2xl shadow-blue-500/50">
            Request Demo <ArrowRight className="h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 text-lg px-10 py-7 bg-white/10 text-white border-white/20 hover:bg-white/20">
            Get Pricing
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 text-gray-400 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>White-label branding included</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Unlimited learners</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <span>Instant deployment</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Related Courses Section
function RelatedCourses({ currentCourse }: { currentCourse: Course }) {
  const relatedCourses = coursesData
    .filter(c => c.category === currentCourse.category && c.id !== currentCourse.id)
    .slice(0, 3)

  if (relatedCourses.length === 0) return null

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Courses</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Link href={`/courses/${course.slug}`}>
                  <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-blue-200 h-full">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 border-b">
                      <Badge variant="outline" className="mb-3">{course.category}</Badge>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {course.title}
                      </h3>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{course.learners}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}