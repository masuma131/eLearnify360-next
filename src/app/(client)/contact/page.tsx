"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { 
  Mail,
  MessageSquare,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Globe,
  Zap,
  Calendar
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"



export default function ContactPage() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Contact Form & Info */}
      <ContactSection />

      {/* FAQ Section */}
      <QuickFAQSection />

      {/* Alternative Contact Methods */}
      {/* <AlternativeContactSection /> */}

      <Footer />
    </>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#392A6E] via-[#392A6E] to-[#392A6E] px-6 py-20 lg:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
            <MessageSquare className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">We're Here to Help</span>
          </div>

          <h1 className="text-5xl font-bold text-white lg:text-6xl mb-6">
            Get in Touch
          </h1>

          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Have questions about our courses or pricing? Want to schedule a demo? 
            We'd love to hear from you.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { icon: Clock, text: "24hr Response Time" },
              { icon: Globe, text: "North America Coverage" },
              { icon: Zap, text: "Same-Day Demos" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/20 mb-2">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm text-blue-100">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Contact Section with Form
function ContactSection() {
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jobTitle: "",
    phone: "",
    companySize: "",
    interest: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setIsSubmitted(true)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          company: "",
          jobTitle: "",
          phone: "",
          companySize: "",
          interest: "",
          message: ""
        })
      }, 3000)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Contact Information
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Fill out the form and we'll get back to you within 24 hours. 
              For urgent inquiries, feel free to reach out directly.
            </p>

            <div className="space-y-6 mb-8">
              <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email Us</h3>
                    <a href="mailto:contact@elearnify360.com" className="text-blue-600 hover:text-blue-700">
                      info@elearnify360.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Call Us</h3>
                    <a href="tel:+16476731483" className="text-blue-600 hover:text-blue-700">
                      +1 (647) 673-1483
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri, 8am-6pm EST</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Office</h3>
                    <p className="text-gray-600">
                      Toronto, ON<br />
                      Canada
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Trust Indicators */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 className="font-bold text-gray-900 mb-4">What to Expect:</h3>
              <ul className="space-y-3">
                {[
                  "Response within 24 hours",
                  "Free consultation call",
                  "Custom pricing quote",
                  "Demo access if requested"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card className="p-8 shadow-xl border-2">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-600">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="mt-2"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="mt-2"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="company">Company *</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="mt-2"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input
                        id="jobTitle"
                        name="jobTitle"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        className="mt-2"
                        placeholder="HR Manager"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="mt-2"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label htmlFor="companySize">Company Size</Label>
                      <Select 
                        value={formData.companySize} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, companySize: value }))}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 employees</SelectItem>
                          <SelectItem value="11-50">11-50 employees</SelectItem>
                          <SelectItem value="51-200">51-200 employees</SelectItem>
                          <SelectItem value="201-500">201-500 employees</SelectItem>
                          <SelectItem value="500+">500+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="interest">I'm interested in *</Label>
                    <Select 
                      value={formData.interest} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}
                      required
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="demo">Scheduling a demo</SelectItem>
                        <SelectItem value="hosted">Hosted solution pricing</SelectItem>
                        <SelectItem value="scorm">SCORM files purchase</SelectItem>
                        <SelectItem value="custom">Custom course development</SelectItem>
                        <SelectItem value="partnership">Partnership opportunities</SelectItem>
                        <SelectItem value="other">Other inquiries</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="mt-2 min-h-[120px]"
                      placeholder="Tell us more about your training needs..."
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        Send Message <Send className="h-5 w-5" />
                      </>
                    )}
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Quick FAQ Section
function QuickFAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const faqs = [
    {
      question: "How quickly will I get a response?",
      answer: "We respond to all inquiries within 24 hours during business days. Urgent requests are prioritized."
    },
    {
      question: "Can I schedule a demo right away?",
      answer: "Absolutely! Mention it in your message and we'll send you calendar availability within a few hours."
    },
    {
      question: "Do you offer custom pricing?",
      answer: "Yes, we create custom quotes based on your team size, course selection, and deployment preferences."
    },
    {
      question: "What information should I include?",
      answer: "Company size, courses of interest, and preferred deployment method help us provide accurate pricing faster."
    }
  ]

  return (
    <section ref={ref} className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Quick Questions
          </h2>
          <p className="text-lg text-gray-600">
            Common questions about contacting us
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 text-sm">
                  {faq.answer}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Alternative Contact Methods
// function AlternativeContactSection() {
//   return (
//     <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-24 lg:px-8 overflow-hidden">
//       <div className="absolute inset-0 opacity-10">
//         <div className="absolute h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.5),transparent_50%)]"></div>
//       </div>

//       <div className="relative mx-auto max-w-4xl text-center">
//         <h2 className="text-4xl font-bold text-white mb-6">
//           Prefer a Different Way to Connect?
//         </h2>
//         <p className="text-xl text-gray-300 mb-10">
//           We're flexible. Reach out however works best for you.
//         </p>
        
//         <div className="grid md:grid-cols-3 gap-6">
//           <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors">
//             <div className="h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4">
//               <Calendar className="h-7 w-7 text-white" />
//             </div>
//             <h3 className="text-lg font-bold text-white mb-2">Book a Call</h3>
//             <p className="text-gray-300 text-sm mb-4">
//               Schedule directly on our calendar
//             </p>
//             <Button variant="outline" className="border-white text-white hover:bg-white/10">
//               View Calendar
//             </Button>
//           </Card>

//           <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors">
//             <div className="h-14 w-14 rounded-full bg-green-600 flex items-center justify-center mx-auto mb-4">
//               <MessageSquare className="h-7 w-7 text-white" />
//             </div>
//             <h3 className="text-lg font-bold text-white mb-2">Live Chat</h3>
//             <p className="text-gray-300 text-sm mb-4">
//               Get instant answers to quick questions
//             </p>
//             <Button variant="outline" className="border-white text-white hover:bg-white/10">
//               Start Chat
//             </Button>
//           </Card>

//           <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors">
//             <div className="h-14 w-14 rounded-full bg-purple-600 flex items-center justify-center mx-auto mb-4">
//               <Phone className="h-7 w-7 text-white" />
//             </div>
//             <h3 className="text-lg font-bold text-white mb-2">Call Direct</h3>
//             <p className="text-gray-300 text-sm mb-4">
//               Speak with our team immediately
//             </p>
//             <Button variant="outline" className="border-white text-white hover:bg-white/10">
//               +1 (888) 555-1234
//             </Button>
//           </Card>
//         </div>
//       </div>
//     </section>
//   )
// }