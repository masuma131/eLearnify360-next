"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { FileText, Mail, AlertTriangle, Download } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <TermsContent />
      <ContactSection />
      <Footer />
    </>
  )
}

function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 mb-6">
            <FileText className="h-8 w-8 text-white" />
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-300 mb-6">Last updated: January 3, 2025</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Please read these terms carefully before using eLearnify360 services. 
            By using our platform, you agree to be bound by these terms.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Badge className="bg-blue-600 text-white">Governed by Canadian Law</Badge>
            <Badge className="bg-green-600 text-white">Version 1.0</Badge>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TermsContent() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section ref={ref} className="bg-gray-50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 lg:p-12 bg-white shadow-lg">
            
            {/* Important Notice */}
            <div className="mb-12 p-6 bg-amber-50 rounded-lg border-2 border-amber-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Important Legal Agreement</h3>
                  <p className="text-gray-700 text-sm">
                    This is a legally binding contract between you and eLearnify360. By accessing or using our 
                    Services, you agree to comply with and be bound by these Terms of Service. If you do not agree, 
                    you must not use our Services.
                  </p>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div className="mb-12 p-6 bg-blue-50 rounded-lg border border-blue-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Table of Contents</h2>
              <nav className="grid md:grid-cols-2 gap-2">
                {[
                  "Acceptance of Terms",
                  "Description of Services",
                  "User Accounts",
                  "Subscription and Payments",
                  "Use of Services",
                  "Intellectual Property Rights",
                  "User Content",
                  "SCORM Files and Licensing",
                  "Warranties and Disclaimers",
                  "Limitation of Liability",
                  "Indemnification",
                  "Termination",
                  "Dispute Resolution",
                  "Changes to Terms",
                  "General Provisions"
                ].map((item, idx) => (
                <a
                    key={idx}
                    href={`#section-${idx + 1}`}
                    className="text-blue-600 hover:text-blue-700 hover:underline text-sm"
                >
                    {idx + 1}. {item}
                </a>
                ))}
            </nav>
            </div>

            <div className="prose prose-lg max-w-none">
              
              {/* Section 1 */}
              <div id="section-1" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  1. Acceptance of Terms
                </h2>
                <p className="text-gray-700 mb-4">
                  These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you 
                  (&quot;you,&quot; &quot;your,&quot; or &quot;User&quot;) and eLearnify360 
                  (&quot;we,&quot; &quot;us,&quot; &quot;our,&quot; or &quot;Company&quot;), a company incorporated 
                  under the laws of Ontario, Canada, regarding your access to and use of our website 
                  <strong> www.elearnify360.com</strong>, our hosted learning management system, SCORM course packages, 
                  and all related services (collectively, the &quot;Services&quot;).
                </p>
                <p className="text-gray-700 mb-4">
                  By accessing, browsing, or using our Services, you acknowledge that you have read, understood, 
                  and agree to be bound by these Terms and our Privacy Policy, which is incorporated herein by reference.
                </p>
                <p className="text-gray-700 mb-4 font-semibold">
                  If you are entering into these Terms on behalf of a company or organization (&quot;Entity&quot;), 
                  you represent and warrant that you have the authority to bind that Entity to these Terms, and 
                  references to &quot;you&quot; shall refer to both you individually and the Entity.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border mt-4">
                  <p className="text-sm text-gray-700">
                    <strong>Company Information:</strong><br />
                    eLearnify360<br />
                    Toronto, Ontario, Canada<br />
                    Email: legal@elearnify360.com<br />
                    Phone: +1 (888) 555-1234
                  </p>
                </div>
              </div>

              {/* Section 2 */}
              <div id="section-2" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  2. Description of Services
                </h2>
                <p className="text-gray-700 mb-4">
                  eLearnify360 provides compliance training and employee onboarding solutions through:
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.1 Hosted Learning Management System</h3>
                <p className="text-gray-700 mb-4">
                  A cloud-based platform that allows organizations to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Enroll employees in compliance and onboarding courses</li>
                  <li>Track learner progress and course completion</li>
                  <li>Generate and issue completion certificates</li>
                  <li>Access analytics and reporting dashboards</li>
                  <li>Customize branding (white-label capabilities)</li>
                  <li>Integrate with existing HR and business systems (Enterprise plans)</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.2 SCORM Course Packages</h3>
                <p className="text-gray-700 mb-4">
                  Downloadable SCORM 1.2 and SCORM 2004 compliant course files that can be:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Uploaded to your own Learning Management System</li>
                  <li>Customized with your organization&apos;s branding</li>
                  <li>Deployed across multiple locations or subsidiaries</li>
                  <li>Modified using authoring tools (source files included in certain packages)</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.3 Course Library</h3>
                <p className="text-gray-700 mb-4">
                  Access to our library of compliance and onboarding courses covering topics including but not 
                  limited to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Workplace safety and health</li>
                  <li>Anti-harassment and discrimination</li>
                  <li>Cybersecurity and data privacy</li>
                  <li>Ethics and compliance</li>
                  <li>Leadership and management</li>
                  <li>Industry-specific regulatory training</li>
                </ul>

                <p className="text-gray-700 mb-4">
                  We reserve the right to modify, suspend, or discontinue any aspect of the Services at any time, 
                  with or without notice, though we will make reasonable efforts to notify paying customers of 
                  material changes.
                </p>
              </div>

              {/* Section 3 */}
              <div id="section-3" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  3. User Accounts
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.1 Account Registration</h3>
                <p className="text-gray-700 mb-4">
                  To access certain features of our Services, you must create an account by providing accurate, 
                  current, and complete information. You agree to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Provide truthful and accurate registration information</li>
                  <li>Maintain and promptly update your account information</li>
                  <li>Maintain the security and confidentiality of your login credentials</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                  <li>Accept responsibility for all activities that occur under your account</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.2 Eligibility</h3>
                <p className="text-gray-700 mb-4">
                  You must be at least 18 years old and have the legal capacity to enter into binding contracts 
                  to use our Services. Our Services are intended for business and professional use only.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.3 Account Security</h3>
                <p className="text-gray-700 mb-4">
                  You are solely responsible for maintaining the confidentiality of your account credentials. 
                  We are not liable for any loss or damage arising from your failure to protect your account information.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.4 Account Suspension or Termination</h3>
                <p className="text-gray-700 mb-4">
                  We reserve the right to suspend or terminate your account immediately, without prior notice or 
                  liability, if:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>You breach these Terms</li>
                  <li>You provide false or misleading information</li>
                  <li>Your account is used for fraudulent or illegal activities</li>
                  <li>Your payment fails or your account becomes delinquent</li>
                  <li>We are required to do so by law or legal process</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div id="section-4" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  4. Subscription and Payments
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.1 Subscription Plans</h3>
                <p className="text-gray-700 mb-4">
                  Our hosted Services are available through monthly or annual subscription plans. By subscribing, 
                  you agree to pay all applicable fees as described on our pricing page or in your order confirmation.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.2 Billing and Payment</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Monthly Subscriptions:</strong> Billed in advance on the same day each month</li>
                  <li><strong>Annual Subscriptions:</strong> Billed in advance for the entire year</li>
                  <li><strong>Payment Methods:</strong> Credit card, debit card, or approved payment methods</li>
                  <li><strong>Currency:</strong> All prices are in US Dollars (USD) or Canadian Dollars (CAD)</li>
                  <li><strong>Taxes:</strong> Prices exclude applicable taxes (GST/HST, PST, sales tax), which will be added at checkout</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.3 Automatic Renewal</h3>
                <p className="text-gray-700 mb-4">
                  Subscriptions automatically renew at the end of each billing period unless you cancel before 
                  the renewal date. You authorize us to charge your payment method for the renewal amount.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.4 Price Changes</h3>
                <p className="text-gray-700 mb-4">
                  We reserve the right to modify our pricing at any time. Price changes will:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Take effect at the start of your next billing cycle</li>
                  <li>Be communicated to you at least 30 days in advance</li>
                  <li>Not affect your current subscription until renewal</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.5 Refund Policy</h3>
                <p className="text-gray-700 mb-4">
                  <strong>Hosted Subscriptions:</strong>
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>14-day free trial available for new customers (credit card required)</li>
                  <li>Monthly subscriptions: No refunds after the billing date</li>
                  <li>Annual subscriptions: Pro-rated refund available within 30 days of initial purchase</li>
                  <li>No refunds for partial months or unused time after cancellation</li>
                </ul>

                <p className="text-gray-700 mb-4">
                  <strong>SCORM File Purchases:</strong>
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>30-day money-back guarantee if files are defective or not as described</li>
                  <li>No refunds after files have been downloaded and used</li>
                  <li>Custom course development: 50% deposit non-refundable</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.6 Failed Payments</h3>
                <p className="text-gray-700 mb-4">
                  If we cannot process your payment:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>We will attempt to charge your payment method up to 3 times</li>
                  <li>Your account may be suspended until payment is received</li>
                  <li>You remain liable for all unpaid fees</li>
                  <li>We may charge a $25 CAD fee for failed payment processing</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">4.7 Cancellation</h3>
                <p className="text-gray-700 mb-4">
                  You may cancel your subscription at any time through your account settings or by contacting 
                  customer support. Cancellation will:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Take effect at the end of your current billing period</li>
                  <li>Stop future charges</li>
                  <li>Allow you to access the Services until the end of the paid period</li>
                  <li>Not result in a refund for the current billing period</li>
                </ul>
              </div>

              {/* Section 5 */}
              <div id="section-5" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  5. Use of Services
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.1 Acceptable Use</h3>
                <p className="text-gray-700 mb-4">You agree to use the Services only for lawful purposes and in accordance with these Terms. You agree NOT to:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe upon the intellectual property rights of others</li>
                  <li>Upload or transmit viruses, malware, or other malicious code</li>
                  <li>Attempt to gain unauthorized access to our systems or networks</li>
                  <li>Interfere with or disrupt the Services or servers</li>
                  <li>Use automated tools to access the Services without permission (scraping, bots)</li>
                  <li>Resell, redistribute, or sublicense the Services without written authorization</li>
                  <li>Remove or alter any copyright notices, trademarks, or proprietary markings</li>
                  <li>Use the Services to harass, abuse, or harm others</li>
                  <li>Impersonate any person or entity</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.2 User Responsibilities</h3>
                <p className="text-gray-700 mb-4">You are responsible for:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Obtaining and maintaining all equipment and services needed to access the Services</li>
                  <li>Ensuring your use of the Services complies with all applicable employment and training regulations</li>
                  <li>Verifying that course content meets your organization&apos;s specific compliance requirements</li>
                  <li>Maintaining backups of any data you upload to the Services</li>
                  <li>Training your employees on proper use of the Services</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.3 Service Availability</h3>
                <p className="text-gray-700 mb-4">
                  We strive to maintain 99.9% uptime for our hosted Services, excluding scheduled maintenance. 
                  However, we do not guarantee uninterrupted access and are not liable for:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Temporary interruptions for maintenance or updates</li>
                  <li>Service disruptions beyond our reasonable control</li>
                  <li>Issues caused by your internet connection or equipment</li>
                  <li>Third-party service provider outages</li>
                </ul>
              </div>

              {/* Section 6 */}
              <div id="section-6" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  6. Intellectual Property Rights
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.1 Our Intellectual Property</h3>
                <p className="text-gray-700 mb-4">
                  All content, features, and functionality of the Services, including but not limited to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Course content, text, graphics, videos, and interactive elements</li>
                  <li>Software code, databases, and architecture</li>
                  <li>Trademarks, service marks, and logos</li>
                  <li>User interface design and user experience</li>
                  <li>Documentation and training materials</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  are owned by eLearnify360 or our licensors and are protected by Canadian and international 
                  copyright, trademark, patent, trade secret, and other intellectual property laws.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.2 Limited License</h3>
                <p className="text-gray-700 mb-4">
                  Subject to your compliance with these Terms, we grant you a limited, non-exclusive, 
                  non-transferable, revocable license to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Access and use the hosted Services for your internal business purposes</li>
                  <li>Download and use SCORM files in accordance with the licensing terms of your purchase</li>
                  <li>Display our content to your employees for training purposes</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  This license does not include any right to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Resell or commercially exploit the Services</li>
                  <li>Modify, reverse engineer, or create derivative works</li>
                  <li>Remove proprietary notices or labels</li>
                  <li>Use the Services for competitive purposes</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.3 Trademarks</h3>
                <p className="text-gray-700 mb-4">
                  &quot;eLearnify360&quot; and our logo are trademarks of our company. You may not use our 
                  trademarks without our prior written consent, except as part of permitted white-label customization.
                </p>
              </div>

              {/* Section 7 */}
              <div id="section-7" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  7. User Content
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.1 User-Generated Content</h3>
                <p className="text-gray-700 mb-4">
                  You may upload, submit, or transmit content to the Services, including company logos, custom 
                  branding, and employee data (&quot;User Content&quot;). You retain all ownership rights to your User Content.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.2 License to User Content</h3>
                <p className="text-gray-700 mb-4">
                  By uploading User Content, you grant us a worldwide, non-exclusive, royalty-free license to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Store, process, and display your User Content as necessary to provide the Services</li>
                  <li>Make backup copies for disaster recovery</li>
                  <li>Use aggregated, anonymized data for analytics and service improvement</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  This license terminates when you delete your User Content or close your account, except for 
                  data retained for legal or backup purposes.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.3 User Content Representations</h3>
                <p className="text-gray-700 mb-4">You represent and warrant that:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>You own or have the necessary rights to the User Content</li>
                  <li>Your User Content does not infringe any third-party rights</li>
                  <li>Your User Content complies with all applicable laws</li>
                  <li>Your User Content does not contain viruses or malicious code</li>
                </ul>
              </div>

              {/* Section 8 */}
              <div id="section-8" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  8. SCORM Files and Licensing
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.1 SCORM File License</h3>
                <p className="text-gray-700 mb-4">
                  When you purchase SCORM course packages, you receive a perpetual, non-exclusive license to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Upload and deploy courses on your organization&apos;s LMS</li>
                  <li>Use courses for training unlimited employees within your organization</li>
                  <li>Customize branding (logos, colors) as specified in your package</li>
                  <li>Make backup copies for archival purposes</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.2 SCORM File Restrictions</h3>
                <p className="text-gray-700 mb-4">You may NOT:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Resell, redistribute, or sublicense the courses to third parties</li>
                  <li>Share courses with entities outside your organization</li>
                  <li>Modify course content without purchasing source file rights</li>
                  <li>Remove or alter copyright notices</li>
                  <li>Reverse engineer the course files</li>
                  <li>Use courses for commercial training services (unless specifically licensed)</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.3 Multi-Entity Use</h3>
                <p className="text-gray-700 mb-4">
                  If your organization has multiple legal entities or subsidiaries, each entity requires a 
                  separate license unless you purchase an enterprise multi-entity license.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.4 Updates and Support</h3>
                <p className="text-gray-700 mb-4">
                  SCORM file purchases include:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Free updates for 1 year from purchase date</li>
                  <li>Technical support for installation and deployment</li>
                  <li>Replacement of defective files within 30 days</li>
                </ul>
              </div>

              {/* Section 9 */}
              <div id="section-9" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  9. Warranties and Disclaimers
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.1 Limited Warranty</h3>
                <p className="text-gray-700 mb-4">
                  We warrant that the Services will perform substantially in accordance with our published 
                  documentation under normal use. If you report a material defect during your subscription period, 
                  we will use commercially reasonable efforts to correct it or provide a workaround.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.2 Disclaimer of Warranties</h3>
                <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200 mb-6">
                  <p className="text-gray-700 mb-4 font-semibold uppercase">
                    EXCEPT AS EXPRESSLY PROVIDED IN SECTION 9.1, THE SERVICES ARE PROVIDED &quot;AS IS&quot; 
                    AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                  </p>
                  <p className="text-gray-700 mb-4">
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:
                  </p>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT</li>
                    <li>WARRANTIES REGARDING ACCURACY, RELIABILITY, OR COMPLETENESS OF CONTENT</li>
                    <li>WARRANTIES THAT THE SERVICES WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE</li>
                    <li>WARRANTIES REGARDING RESULTS OBTAINED FROM USE OF THE SERVICES</li>
                  </ul>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.3 Compliance Disclaimer</h3>
                <p className="text-gray-700 mb-4">
                  While our courses are designed to address common compliance requirements, we do not guarantee 
                  that the Services will satisfy all legal obligations specific to your industry, jurisdiction, 
                  or organization. You are solely responsible for:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Determining whether our courses meet your specific compliance needs</li>
                  <li>Ensuring employees complete required training within mandated timeframes</li>
                  <li>Maintaining documentation of compliance activities</li>
                  <li>Consulting with legal counsel regarding your compliance obligations</li>
                </ul>
              </div>

              {/* Section 10 */}
              <div id="section-10" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  10. Limitation of Liability
                </h2>

                <div className="bg-red-50 p-6 rounded-lg border-2 border-red-200 mb-6">
                  <p className="text-gray-700 mb-4 font-semibold uppercase">
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:
                  </p>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">10.1 Exclusion of Damages</h3>
                  <p className="text-gray-700 mb-4">
                    IN NO EVENT SHALL ELEARNIFY360, ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, OR AFFILIATES BE 
                    LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING 
                    BUT NOT LIMITED TO:
                  </p>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>Loss of profits, revenue, or business opportunities</li>
                    <li>Loss of data or information</li>
                    <li>Business interruption</li>
                    <li>Loss of goodwill or reputation</li>
                    <li>Cost of substitute services</li>
                  </ul>
                  <p className="text-gray-700 mb-4">
                    WHETHER BASED ON CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR ANY OTHER LEGAL 
                    THEORY, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                  </p>

                  <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">10.2 Cap on Liability</h3>
                  <p className="text-gray-700 mb-4">
                    OUR TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THESE TERMS OR THE SERVICES SHALL 
                    NOT EXCEED THE GREATER OF:
                  </p>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>The amounts you paid to us in the 12 months preceding the claim, OR</li>
                    <li>$1,000 CAD</li>
                  </ul>

                  <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">10.3 Exceptions</h3>
                  <p className="text-gray-700 mb-2">
                    The limitations in this section do not apply to:
                  </p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Liability that cannot be excluded or limited under applicable law</li>
                    <li>Our obligations under Section 11 (Indemnification)</li>
                    <li>Gross negligence or willful misconduct by eLearnify360</li>
                    <li>Death or personal injury caused by our negligence</li>
                  </ul>
                </div>
              </div>

              {/* Section 11 */}
              <div id="section-11" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  11. Indemnification
                </h2>
                <p className="text-gray-700 mb-4">
                  You agree to indemnify, defend, and hold harmless eLearnify360, its officers, directors, 
                  employees, agents, and affiliates from and against any and all claims, liabilities, damages, 
                  losses, costs, expenses, or fees (including reasonable attorneys&apos; fees) arising from:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Your use or misuse of the Services</li>
                  <li>Your breach of these Terms</li>
                  <li>Your violation of any law or regulation</li>
                  <li>Your violation of any rights of a third party</li>
                  <li>Your User Content</li>
                  <li>Any dispute between you and your employees or learners</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  We reserve the right to assume the exclusive defense and control of any matter subject to 
                  indemnification by you, and you agree to cooperate with our defense of such claims.
                </p>
              </div>

              {/* Section 12 */}
              <div id="section-12" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  12. Termination
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.1 Termination by You</h3>
                <p className="text-gray-700 mb-4">
                  You may terminate your subscription at any time as described in Section 4.7. Upon termination:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Your access will continue until the end of the current billing period</li>
                  <li>No refunds will be provided for unused time</li>
                  <li>You may download your data within 30 days of termination</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.2 Termination by Us</h3>
                <p className="text-gray-700 mb-4">
                  We may terminate or suspend your access immediately, without prior notice, if:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>You materially breach these Terms</li>
                  <li>Your account becomes delinquent</li>
                  <li>We are required to do so by law</li>
                  <li>We discontinue the Services (with 90 days notice to paying customers)</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.3 Effect of Termination</h3>
                <p className="text-gray-700 mb-4">Upon termination:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>All licenses granted to you under these Terms will immediately cease</li>
                  <li>You must stop using the Services</li>
                  <li>We will delete your data in accordance with our Privacy Policy</li>
                  <li>Sections that by their nature should survive will remain in effect (payment obligations, disclaimers, limitations of liability)</li>
                </ul>
              </div>

              {/* Section 13 */}
              <div id="section-13" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  13. Dispute Resolution
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">13.1 Governing Law</h3>
                <p className="text-gray-700 mb-4">
                  These Terms are governed by and construed in accordance with the laws of the Province of Ontario 
                  and the federal laws of Canada applicable therein, without regard to conflict of law principles.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">13.2 Jurisdiction</h3>
                <p className="text-gray-700 mb-4">
                  You irrevocably submit to the exclusive jurisdiction of the courts located in Toronto, Ontario, 
                  Canada for the resolution of any disputes arising out of or relating to these Terms or the Services.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">13.3 Informal Resolution</h3>
                <p className="text-gray-700 mb-4">
                  Before filing any formal legal action, you agree to contact us at legal@elearnify360.com and 
                  attempt to resolve the dispute informally. We commit to working with you in good faith to reach 
                  a mutually acceptable resolution.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">13.4 Class Action Waiver</h3>
                <p className="text-gray-700 mb-4">
                  TO THE EXTENT PERMITTED BY LAW, YOU AGREE THAT ANY DISPUTE RESOLUTION PROCEEDINGS WILL BE 
                  CONDUCTED ONLY ON AN INDIVIDUAL BASIS AND NOT IN A CLASS, CONSOLIDATED, OR REPRESENTATIVE ACTION.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">13.5 Time Limitation</h3>
                <p className="text-gray-700 mb-4">
                  Any claim arising out of or related to these Terms or the Services must be filed within one (1) 
                  year after the cause of action arose, or the claim will be permanently barred.
                </p>
              </div>

              {/* Section 14 */}
              <div id="section-14" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  14. Changes to Terms
                </h2>
                <p className="text-gray-700 mb-4">
                  We reserve the right to modify these Terms at any time. When we make changes:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>We will update the &quot;Last Updated&quot; date</li>
                  <li>We will notify you via email (for material changes)</li>
                  <li>Changes will be effective 30 days after posting</li>
                  <li>Your continued use of the Services constitutes acceptance</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  If you do not agree to the modified Terms, you must stop using the Services and may cancel your 
                  subscription in accordance with Section 4.7.
                </p>
              </div>

              {/* Section 15 */}
              <div id="section-15" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  15. General Provisions
                </h2>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.1 Entire Agreement</h3>
                <p className="text-gray-700 mb-4">
                  These Terms, together with our Privacy Policy and any additional terms specific to certain features, 
                  constitute the entire agreement between you and eLearnify360 regarding the Services.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.2 Severability</h3>
                <p className="text-gray-700 mb-4">
                  If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions 
                  will remain in full force and effect.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.3 Waiver</h3>
                <p className="text-gray-700 mb-4">
                  Our failure to enforce any right or provision of these Terms will not constitute a waiver of 
                  that right or provision.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.4 Assignment</h3>
                <p className="text-gray-700 mb-4">
                  You may not assign or transfer these Terms or your account without our prior written consent. 
                  We may assign these Terms without restriction.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.5 Force Majeure</h3>
                <p className="text-gray-700 mb-4">
                  We will not be liable for any delay or failure to perform resulting from causes beyond our 
                  reasonable control, including acts of God, war, terrorism, riots, embargoes, acts of civil or 
                  military authorities, fire, floods, accidents, pandemics, strikes, or shortages of transportation, 
                  fuel, energy, labor, or materials.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.6 No Third-Party Beneficiaries</h3>
                <p className="text-gray-700 mb-4">
                  These Terms do not create any third-party beneficiary rights.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.7 Notice</h3>
                <p className="text-gray-700 mb-4">
                  Notices to you may be sent to the email address associated with your account. Notices to us 
                  should be sent to legal@elearnify360.com.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">15.8 Export Control</h3>
                <p className="text-gray-700 mb-4">
                  You agree to comply with all applicable export and import control laws and regulations in your 
                  use of the Services.
                </p>
              </div>

              {/* Contact Section */}
              <div className="mt-12 p-6 bg-gray-50 rounded-lg border">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About These Terms?</h2>
                <p className="text-gray-700 mb-4">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> <a href="mailto:legal@elearnify360.com" className="text-blue-600 hover:underline">legal@elearnify360.com</a></p>
                  <p><strong>Phone:</strong> +1 (888) 555-1234</p>
                  <p><strong>Address:</strong> eLearnify360, Toronto, ON, Canada</p>
                </div>
              </div>

              {/* Acknowledgment */}
              <div className="mt-6 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Acknowledgment</h3>
                <p className="text-gray-700 mb-3">
                  BY USING THE SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ THESE TERMS OF SERVICE, UNDERSTOOD THEM, 
                  AND AGREE TO BE BOUND BY THEM.
                </p>
                <p className="text-gray-700 text-sm">
                  <strong>Last Updated:</strong> January 3, 2025<br />
                  <strong>Version:</strong> 1.0<br />
                  <strong>Effective Date:</strong> January 3, 2025
                </p>
              </div>

            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="bg-white px-6 py-16 border-t">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Need Legal Assistance?</h2>
          <p className="text-gray-600">Our legal team is here to help with any questions</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Email Legal Team</h3>
            <a href="mailto:legal@elearnify360.com" className="text-blue-600 hover:underline text-sm">
              legal@elearnify360.com
            </a>
            <p className="text-xs text-gray-500 mt-2">Response within 48 hours</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 mb-4">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Privacy Policy</h3>
            <Link href="/privacy" className="text-blue-600 hover:underline text-sm">
              Read Privacy Policy
            </Link>
            <p className="text-xs text-gray-500 mt-2">Updated Jan 2025</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 mb-4">
              <Download className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Download Terms</h3>
            <button className="text-blue-600 hover:underline text-sm">
              Terms of Service PDF
            </button>
            <p className="text-xs text-gray-500 mt-2">Version 1.0</p>
          </Card>
        </div>
      </div>
    </section>
  )
}