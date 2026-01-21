"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { Shield, Mail, FileText, Download, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PolicyContent />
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
            <Shield className="h-8 w-8 text-white" />
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-300 mb-6">Last updated: January 3, 2025</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            At eLearnify360, we take your privacy seriously. This policy explains how we collect, 
            use, and protect your personal information in compliance with Canadian privacy laws.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Badge className="bg-blue-600 text-white">PIPEDA Compliant</Badge>
            <Badge className="bg-green-600 text-white">GDPR Ready</Badge>
            <Badge className="bg-purple-600 text-white">CCPA Compliant</Badge>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function PolicyContent() {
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
                <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Important Legal Notice</h3>
                  <p className="text-gray-700 text-sm">
                    This privacy policy complies with the Personal Information Protection and Electronic Documents 
                    Act (PIPEDA) and other applicable Canadian privacy laws. By using our services, you consent to 
                    the collection, use, and disclosure of your personal information as described in this policy.
                  </p>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div className="mb-12 p-6 bg-blue-50 rounded-lg border border-blue-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Table of Contents</h2>

            <nav className="grid md:grid-cols-2 gap-2">
                {[
                "Introduction",
                "Information We Collect",
                "How We Use Your Information",
                "Legal Basis for Processing",
                "Information Sharing and Disclosure",
                "Data Security",
                "Your Privacy Rights",
                "Cookies and Tracking",
                "Data Retention",
                "International Transfers",
                "Children's Privacy",
                "Changes to This Policy",
                "Contact Us",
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
              {/* Section 1: Introduction */}
              <div id="section-1" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  1. Introduction
                </h2>
                <p className="text-gray-700 mb-4">
                  eLearnify360 (&quot;we,&quot; &quot;our,&quot; &quot;us,&quot; or &quot;Company&quot;) operates 
                  the website <strong>www.elearnify360.com</strong> and provides compliance training and onboarding 
                  solutions (&quot;Services&quot;). We are committed to protecting your privacy and complying with 
                  the Personal Information Protection and Electronic Documents Act (PIPEDA) and all applicable 
                  Canadian privacy legislation.
                </p>
                <p className="text-gray-700 mb-4">
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information 
                  when you access our website, use our hosted learning management system, purchase SCORM course packages, 
                  or otherwise interact with our Services.
                </p>
                <p className="text-gray-700 mb-4 font-semibold">
                  By using our Services, you acknowledge that you have read and understood this Privacy Policy and 
                  consent to the collection, use, and disclosure of your personal information as described herein.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border mt-4">
                  <p className="text-sm text-gray-700">
                    <strong>Company Details:</strong><br />
                    eLearnify360<br />
                    Toronto, Ontario, Canada<br />
                    Email: privacy@elearnify360.com<br />
                    Phone: +1 (888) 555-1234
                  </p>
                </div>
              </div>

              {/* Section 2: Information We Collect */}
              <div id="section-2" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  2. Information We Collect
                </h2>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.1 Personal Information You Provide</h3>
                <p className="text-gray-700 mb-4">We collect personal information that you voluntarily provide to us:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Account Registration:</strong> Name, email address, company name, job title, phone number, and password</li>
                  <li><strong>Payment Information:</strong> Credit card details, billing address, and transaction history (processed through secure third-party payment processors)</li>
                  <li><strong>Contact Forms:</strong> Name, email, phone number, company details, and message content when you request demos or contact support</li>
                  <li><strong>Profile Information:</strong> Additional details you choose to add to your profile, such as department, location, or preferences</li>
                  <li><strong>Communications:</strong> Correspondence with our support team, feedback, and survey responses</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.2 Learning and Usage Data</h3>
                <p className="text-gray-700 mb-4">When you use our learning platform, we automatically collect:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Course enrollment dates and completion status</li>
                  <li>Quiz and assessment scores</li>
                  <li>Time spent on courses, modules, and lessons</li>
                  <li>Progress tracking and learning milestones</li>
                  <li>Certificate generation and issuance data</li>
                  <li>Login history and session duration</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.3 Technical and Device Information</h3>
                <p className="text-gray-700 mb-4">We automatically collect technical information when you visit our website:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Device Data:</strong> IP address, browser type and version, operating system, device type and identifiers</li>
                  <li><strong>Usage Analytics:</strong> Pages viewed, features used, time spent on pages, click paths, referring URLs</li>
                  <li><strong>Location Data:</strong> General geographic location derived from IP address (country, province/state, city)</li>
                  <li><strong>Cookies and Identifiers:</strong> See Section 8 for detailed information on cookies</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">2.4 Information from Third Parties</h3>
                <p className="text-gray-700 mb-4">We may receive information about you from:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Your employer (if they purchase our Services for organizational use)</li>
                  <li>Payment processors and financial institutions</li>
                  <li>Marketing and analytics partners</li>
                  <li>Publicly available sources (business directories, LinkedIn)</li>
                </ul>
              </div>

              {/* Section 3: How We Use Your Information */}
              <div id="section-3" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  3. How We Use Your Information
                </h2>
                <p className="text-gray-700 mb-4">
                  We use your personal information only for purposes that a reasonable person would consider 
                  appropriate in the circumstances. Specifically, we use your information to:
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.1 Provide and Improve Services</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Deliver our learning management system and course content</li>
                  <li>Process and fulfill your orders and subscriptions</li>
                  <li>Create and manage your account</li>
                  <li>Track course progress and issue completion certificates</li>
                  <li>Provide customer support and respond to inquiries</li>
                  <li>Analyze usage patterns to improve platform functionality</li>
                  <li>Develop new features and services</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.2 Communication and Marketing</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Send transactional emails (order confirmations, password resets, account notifications)</li>
                  <li>Provide customer support and respond to your requests</li>
                  <li>Send newsletters, promotional materials, and product updates (you may opt-out at any time)</li>
                  <li>Conduct surveys and request feedback to improve our Services</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.3 Compliance and Legal Obligations</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Maintain records for regulatory compliance (workplace safety, professional development requirements)</li>
                  <li>Comply with legal obligations under Canadian and international law</li>
                  <li>Respond to lawful requests from public authorities</li>
                  <li>Enforce our Terms of Service and protect our legal rights</li>
                  <li>Prevent fraud, security breaches, and other illegal activities</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">3.4 Business Operations</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Process payments and manage billing</li>
                  <li>Conduct internal audits and quality assurance</li>
                  <li>Analyze business performance and market trends</li>
                  <li>Facilitate business transfers (mergers, acquisitions, asset sales)</li>
                </ul>
              </div>

              {/* Section 4: Legal Basis */}
              <div id="section-4" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  4. Legal Basis for Processing (PIPEDA & GDPR)
                </h2>
                <p className="text-gray-700 mb-4">
                  Under PIPEDA and GDPR, we process your personal information based on the following legal grounds:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-3">
                  <li><strong>Consent:</strong> You have given express or implied consent for specific purposes (e.g., marketing communications, account creation)</li>
                  <li><strong>Contractual Necessity:</strong> Processing is necessary to perform our contract with you (delivering Services, processing payments)</li>
                  <li><strong>Legal Obligations:</strong> We must process your information to comply with Canadian and international laws</li>
                  <li><strong>Legitimate Interests:</strong> Processing is necessary for our legitimate business interests (fraud prevention, service improvement) while respecting your privacy rights</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  You have the right to withdraw consent at any time where we rely on consent as the legal basis. 
                  Withdrawal will not affect the lawfulness of processing before withdrawal.
                </p>
              </div>

              {/* Section 5: Sharing */}
              <div id="section-5" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  5. Information Sharing and Disclosure
                </h2>
                <p className="text-gray-700 mb-4 font-semibold">
                  We do not sell, rent, or trade your personal information to third parties.
                </p>
                <p className="text-gray-700 mb-4">
                  We may share your information in the following limited circumstances:
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.1 Service Providers</h3>
                <p className="text-gray-700 mb-4">
                  We engage trusted third-party service providers who process personal information on our behalf:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Payment Processors:</strong> Stripe, PayPal (credit card processing, fraud detection)</li>
                  <li><strong>Cloud Infrastructure:</strong> Amazon Web Services (AWS), Google Cloud Platform (hosting, data storage)</li>
                  <li><strong>Email Services:</strong> SendGrid, Mailchimp (transactional emails, newsletters)</li>
                  <li><strong>Analytics:</strong> Google Analytics (website usage analysis)</li>
                  <li><strong>Customer Support:</strong> Zendesk, Intercom (helpdesk and chat support)</li>
                  <li><strong>CRM:</strong> HubSpot, Salesforce (customer relationship management)</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  All service providers are contractually obligated to protect your personal information and use it 
                  only for the purposes we specify. They are prohibited from using your information for their own purposes.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.2 Business Transfers</h3>
                <p className="text-gray-700 mb-4">
                  If we are involved in a merger, acquisition, financing, reorganization, bankruptcy, or sale of assets, 
                  your personal information may be transferred as part of that transaction. We will provide notice via 
                  email and/or prominent website notice before your information is transferred and becomes subject to 
                  a different privacy policy.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.3 Legal Requirements</h3>
                <p className="text-gray-700 mb-4">We may disclose your information if required by law or in good faith belief that such action is necessary to:</p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Comply with legal obligations, court orders, or government requests</li>
                  <li>Respond to subpoenas or search warrants</li>
                  <li>Protect the rights, property, or safety of eLearnify360, our users, or the public</li>
                  <li>Detect, prevent, or address fraud, security, or technical issues</li>
                  <li>Enforce our Terms of Service or other agreements</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.4 With Your Consent</h3>
                <p className="text-gray-700 mb-4">
                  We may share your information with third parties when you give us explicit consent to do so, 
                  such as when you authorize integration with third-party applications.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">5.5 Aggregated and Anonymized Data</h3>
                <p className="text-gray-700 mb-4">
                  We may share aggregated or anonymized information that cannot reasonably be used to identify you 
                  for business analytics, market research, or improving our Services.
                </p>
              </div>

              {/* Section 6: Security */}
              <div id="section-6" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  6. Data Security
                </h2>
                <p className="text-gray-700 mb-4">
                  We implement comprehensive administrative, technical, and physical safeguards to protect your 
                  personal information from unauthorized access, use, disclosure, alteration, or destruction:
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.1 Technical Safeguards</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Encryption:</strong> All data transmitted between you and our servers is encrypted using TLS 1.3 (Transport Layer Security)</li>
                  <li><strong>Data at Rest:</strong> Personal information stored on our servers is encrypted using AES-256 encryption</li>
                  <li><strong>Secure Authentication:</strong> Password hashing using bcrypt with strong salt values</li>
                  <li><strong>Multi-Factor Authentication (MFA):</strong> Available for all user accounts</li>
                  <li><strong>Firewall Protection:</strong> Network-level firewalls and intrusion detection systems</li>
                  <li><strong>Regular Security Audits:</strong> Annual penetration testing and vulnerability assessments</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.2 Administrative Safeguards</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Access Controls:</strong> Strict role-based access controls limiting employee access to personal information</li>
                  <li><strong>Employee Training:</strong> Regular security and privacy training for all staff</li>
                  <li><strong>Confidentiality Agreements:</strong> All employees sign confidentiality agreements</li>
                  <li><strong>Incident Response:</strong> 24/7 security monitoring and documented incident response procedures</li>
                  <li><strong>Background Checks:</strong> Criminal record checks for employees with access to sensitive data</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.3 Physical Safeguards</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Secure data centers with restricted physical access</li>
                  <li>24/7 video surveillance and security personnel</li>
                  <li>Environmental controls (fire suppression, climate control)</li>
                  <li>Secure disposal procedures for physical media</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">6.4 Compliance Certifications</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>SOC 2 Type II Certified</li>
                  <li>ISO 27001 Information Security Management</li>
                  <li>PCI DSS Compliant (for payment processing)</li>
                  <li>PIPEDA Compliant</li>
                </ul>

                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-6">
                  <p className="text-gray-700 text-sm">
                    <strong>Important:</strong> While we implement industry-standard security measures, no method of 
                    transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute 
                    security of your personal information. You are responsible for maintaining the confidentiality of 
                    your account credentials.
                  </p>
                </div>
              </div>

              {/* Section 7: Your Rights */}
              <div id="section-7" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  7. Your Privacy Rights
                </h2>
                <p className="text-gray-700 mb-4">
                  Under Canadian privacy law (PIPEDA) and international regulations (GDPR, CCPA), you have the 
                  following rights regarding your personal information:
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.1 Right to Access</h3>
                <p className="text-gray-700 mb-4">
                  You have the right to request access to the personal information we hold about you. We will provide 
                  you with a copy of your information in a commonly used electronic format within 30 days of your request.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.2 Right to Correction</h3>
                <p className="text-gray-700 mb-4">
                  You can update your account information at any time through your account settings. If you believe 
                  any information we hold is inaccurate or incomplete, you may request correction.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.3 Right to Deletion (Right to be Forgotten)</h3>
                <p className="text-gray-700 mb-4">
                  You may request deletion of your personal information, subject to certain legal obligations that 
                  require us to retain specific records (tax, employment, compliance certifications). We will delete 
                  or anonymize your information within 90 days unless legally required to retain it.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.4 Right to Data Portability</h3>
                <p className="text-gray-700 mb-4">
                  You have the right to receive your personal information in a structured, commonly used, 
                  machine-readable format and to transmit that data to another service provider.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.5 Right to Withdraw Consent</h3>
                <p className="text-gray-700 mb-4">
                  Where we rely on your consent to process personal information, you may withdraw that consent at 
                  any time. This will not affect the lawfulness of processing before withdrawal.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.6 Right to Object</h3>
                <p className="text-gray-700 mb-4">
                  You may object to the processing of your personal information for direct marketing purposes at any 
                  time by clicking &quot;unsubscribe&quot; in marketing emails or contacting us directly.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.7 Right to Restrict Processing</h3>
                <p className="text-gray-700 mb-4">
                  You may request that we limit the processing of your personal information in certain circumstances 
                  (e.g., while we verify accuracy or assess your objection to processing).
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">7.8 Right to Lodge a Complaint</h3>
                <p className="text-gray-700 mb-4">
                  If you believe we have not handled your personal information appropriately, you have the right to 
                  lodge a complaint with:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border mb-4">
                  <p className="text-sm text-gray-700">
                    <strong>Office of the Privacy Commissioner of Canada</strong><br />
                    30 Victoria Street<br />
                    Gatineau, Quebec K1A 1H3<br />
                    Toll-free: 1-800-282-1376<br />
                    Website: <a href="https://www.priv.gc.ca" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.priv.gc.ca</a>
                  </p>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">How to Exercise Your Rights</h3>
                <p className="text-gray-700 mb-4">
                  To exercise any of these rights, please contact us at:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Email: <a href="mailto:privacy@elearnify360.com" className="text-blue-600 hover:underline">privacy@elearnify360.com</a></li>
                  <li>Phone: +1 (888) 555-1234</li>
                  <li>Mail: eLearnify360, Privacy Officer, Toronto, ON, Canada</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  We will respond to all requests within 30 days. We may request verification of your identity before 
                  processing your request. There is no fee for most requests, but we may charge a reasonable fee for 
                  excessive, repetitive, or manifestly unfounded requests.
                </p>
              </div>

              {/* Section 8: Cookies */}
              <div id="section-8" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  8. Cookies and Tracking Technologies
                </h2>
                <p className="text-gray-700 mb-4">
                  We use cookies and similar tracking technologies to collect and store information about how you 
                  interact with our Services.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.1 What Are Cookies?</h3>
                <p className="text-gray-700 mb-4">
                  Cookies are small text files stored on your device that help us recognize you, remember your 
                  preferences, and analyze website usage.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.2 Types of Cookies We Use</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h4 className="font-bold text-gray-900 mb-2">Essential Cookies (Strictly Necessary)</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      Required for the website to function properly. Cannot be disabled.
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Session management and authentication</li>
                      <li>Security and fraud prevention</li>
                      <li>Load balancing and performance</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-green-600 pl-4">
                    <h4 className="font-bold text-gray-900 mb-2">Functional Cookies</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      Remember your preferences and settings.
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Language preferences</li>
                      <li>Font size and display settings</li>
                      <li>Form auto-fill information</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-purple-600 pl-4">
                    <h4 className="font-bold text-gray-900 mb-2">Analytics Cookies</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      Help us understand how visitors use our website.
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Google Analytics (visitor statistics, page views)</li>
                      <li>Heat mapping and session recording</li>
                      <li>A/B testing and optimization</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-orange-600 pl-4">
                    <h4 className="font-bold text-gray-900 mb-2">Marketing Cookies</h4>
                    <p className="text-gray-700 text-sm mb-2">
                      Track your activity for advertising purposes. Require consent.
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Remarketing and retargeting ads</li>
                      <li>Conversion tracking</li>
                      <li>Social media integration</li>
                    </ul>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.3 Managing Cookies</h3>
                <p className="text-gray-700 mb-4">
                  You can control cookies through your browser settings. Most browsers allow you to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>View what cookies are stored and delete them individually</li>
                  <li>Block third-party cookies</li>
                  <li>Block all cookies from specific websites</li>
                  <li>Block all cookies completely</li>
                  <li>Delete all cookies when you close your browser</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  Please note that blocking or deleting cookies may impact the functionality of our website. 
                  Essential cookies cannot be disabled as they are necessary for the site to work.
                </p>
                <p className="text-gray-700 mb-4">
                  For more information about cookies and how to manage them, visit:{" "}
                  <a href="https://www.aboutcookies.org" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                    www.aboutcookies.org
                  </a>
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">8.4 Do Not Track Signals</h3>
                <p className="text-gray-700 mb-4">
                  Some browsers have a &quot;Do Not Track&quot; feature that lets you tell websites you do not want 
                  your online activities tracked. Currently, our website does not respond to Do Not Track signals, 
                  as there is no industry consensus on how to interpret these signals.
                </p>
              </div>

              {/* Section 9: Data Retention */}
              <div id="section-9" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  9. Data Retention
                </h2>
                <p className="text-gray-700 mb-4">
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined 
                  in this Privacy Policy, unless a longer retention period is required or permitted by law.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.1 Retention Periods</h3>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-3">
                  <li><strong>Active Accounts:</strong> Personal information is retained for the duration of your active account</li>
                  <li><strong>Inactive Accounts:</strong> Accounts inactive for 3 years may be archived or deleted after notification</li>
                  <li><strong>Closed Accounts:</strong> After account closure, personal information is deleted within 90 days, except as required by law</li>
                  <li><strong>Financial Records:</strong> Billing and payment information retained for 7 years (Canadian tax law requirements)</li>
                  <li><strong>Compliance Certificates:</strong> Training completion records retained for 7 years (employment standards requirements)</li>
                  <li><strong>Marketing Data:</strong> Deleted within 2 years of last engagement or immediately upon opt-out</li>
                  <li><strong>Support Tickets:</strong> Customer service records retained for 3 years</li>
                  <li><strong>Website Logs:</strong> Server logs retained for 90 days</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.2 Deletion Procedures</h3>
                <p className="text-gray-700 mb-4">
                  When we delete personal information, we use secure deletion methods including:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Overwriting data multiple times to prevent recovery</li>
                  <li>Physical destruction of hardware containing personal information</li>
                  <li>Deletion from backup systems within 90 days</li>
                  <li>Certificate of destruction for sensitive physical documents</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">9.3 Legal Obligations</h3>
                <p className="text-gray-700 mb-4">
                  We may retain certain information beyond standard retention periods when:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Required by Canadian law (tax, employment, corporate records)</li>
                  <li>Necessary to resolve disputes or enforce agreements</li>
                  <li>Subject to legal hold (litigation, government investigation)</li>
                  <li>Needed to protect our legal rights or defend against claims</li>
                </ul>
              </div>

              {/* Section 10: International Transfers */}
              <div id="section-10" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  10. International Data Transfers
                </h2>
                <p className="text-gray-700 mb-4">
                  eLearnify360 is based in Canada. Your personal information may be transferred to, stored, and 
                  processed in Canada, the United States, or other countries where our service providers operate.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">10.1 Data Processing Locations</h3>
                <p className="text-gray-700 mb-4">
                  We primarily store and process data in:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li><strong>Canada:</strong> Primary data center location (complies with PIPEDA)</li>
                  <li><strong>United States:</strong> Cloud hosting and analytics services (Privacy Shield Framework successors)</li>
                  <li><strong>European Union:</strong> EU-specific data residency options available for GDPR compliance</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">10.2 Safeguards for International Transfers</h3>
                <p className="text-gray-700 mb-4">
                  When we transfer personal information outside Canada, we ensure appropriate safeguards are in place:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
                  <li>Adequacy decisions recognizing equivalent data protection standards</li>
                  <li>Binding Corporate Rules for intra-organization transfers</li>
                  <li>Specific consent for transfers where required</li>
                  <li>Contractual obligations requiring foreign service providers to provide comparable protection</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">10.3 Your Rights Regarding International Transfers</h3>
                <p className="text-gray-700 mb-4">
                  If your personal information is transferred outside Canada, you have the right to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Receive information about the transfer</li>
                  <li>Obtain a copy of the safeguards put in place</li>
                  <li>Object to the transfer in certain circumstances</li>
                  <li>Request that we use alternative service providers located in Canada</li>
                </ul>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-6">
                  <p className="text-gray-700 text-sm">
                    <strong>Important for EU Residents:</strong> When we transfer personal data from the European 
                    Economic Area (EEA) to countries outside the EEA, we comply with Chapter V of the GDPR and use 
                    appropriate transfer mechanisms such as Standard Contractual Clauses.
                  </p>
                </div>
              </div>

              {/* Section 11: Children */}
              <div id="section-11" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  11. Children's Privacy
                </h2>
                <p className="text-gray-700 mb-4">
                  Our Services are designed for business and professional use and are not intended for individuals 
                  under the age of 18 (or the age of majority in your jurisdiction).
                </p>
                <p className="text-gray-700 mb-4">
                  We do not knowingly collect personal information from children under 18. If you are a parent or 
                  guardian and believe your child has provided us with personal information, please contact us 
                  immediately at <a href="mailto:privacy@elearnify360.com" className="text-blue-600 hover:underline">privacy@elearnify360.com</a>.
                </p>
                <p className="text-gray-700 mb-4">
                  Upon verification, we will delete such information from our systems within 30 days. If we discover 
                  that we have inadvertently collected personal information from a child under 18, we will delete 
                  it promptly without parental request.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border mt-4">
                  <p className="text-gray-700 text-sm">
                    <strong>Note for Organizations:</strong> If you are an employer using our Services for employee 
                    training, you are responsible for ensuring that young workers (16-17 years old) have appropriate 
                    parental consent where required by law.
                  </p>
                </div>
              </div>

              {/* Section 12: Changes */}
              <div id="section-12" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  12. Changes to This Privacy Policy
                </h2>
                <p className="text-gray-700 mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our practices, 
                  technology, legal requirements, or other factors.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.1 Notification of Changes</h3>
                <p className="text-gray-700 mb-4">
                  When we make changes to this Privacy Policy, we will:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Update the &quot;Last Updated&quot; date at the top of this page</li>
                  <li>Post a notice on our website homepage for 30 days</li>
                  <li>Send an email notification to active account holders (for material changes)</li>
                  <li>Maintain an archive of previous versions upon request</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.2 Material Changes</h3>
                <p className="text-gray-700 mb-4">
                  For material changes that significantly affect your privacy rights (such as new purposes for 
                  data collection or sharing with new third parties), we will:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Provide at least 30 days advance notice</li>
                  <li>Obtain your consent where required by law</li>
                  <li>Provide the option to close your account if you do not agree to the changes</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">12.3 Your Acceptance</h3>
                <p className="text-gray-700 mb-4">
                  Your continued use of our Services after the effective date of any changes constitutes your 
                  acceptance of the updated Privacy Policy. If you do not agree to the changes, you must stop 
                  using our Services and may request deletion of your account.
                </p>

                <p className="text-gray-700 mb-4">
                  We encourage you to review this Privacy Policy periodically to stay informed about how we protect 
                  your personal information.
                </p>
              </div>

              {/* Section 13: Contact */}
              <div id="section-13" className="mb-12 scroll-mt-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
                  13. Contact Us
                </h2>
                <p className="text-gray-700 mb-4">
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy 
                  practices, please contact us:
                </p>

                <div className="bg-gray-50 p-6 rounded-lg border mb-6">
                  <h3 className="font-bold text-gray-900 mb-4">Privacy Officer</h3>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Company:</strong> eLearnify360</p>
                    <p><strong>Email:</strong> <a href="mailto:privacy@elearnify360.com" className="text-blue-600 hover:underline">privacy@elearnify360.com</a></p>
                    <p><strong>Phone:</strong> +1 (888) 555-1234</p>
                    <p><strong>Mailing Address:</strong><br />
                      eLearnify360 Privacy Officer<br />
                      Toronto, Ontario<br />
                      Canada
                    </p>
                    <p className="mt-4"><strong>Response Time:</strong> We will respond to all privacy inquiries within 30 days.</p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">Data Protection Officer (GDPR)</h3>
                <p className="text-gray-700 mb-4">
                  For GDPR-specific inquiries, you may contact our Data Protection Officer:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border mb-6">
                  <p className="text-gray-700">
                    Email: <a href="mailto:dpo@elearnify360.com" className="text-blue-600 hover:underline">dpo@elearnify360.com</a>
                  </p>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 mt-6">Regulatory Authorities</h3>
                <p className="text-gray-700 mb-4">
                  You have the right to lodge a complaint with your local data protection authority:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <p className="font-bold text-gray-900 mb-2">Canada (PIPEDA)</p>
                    <p className="text-sm text-gray-700">
                      Office of the Privacy Commissioner of Canada<br />
                      30 Victoria Street, Gatineau, Quebec K1A 1H3<br />
                      Toll-free: 1-800-282-1376<br />
                      Website: <a href="https://www.priv.gc.ca" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.priv.gc.ca</a>
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <p className="font-bold text-gray-900 mb-2">European Union (GDPR)</p>
                    <p className="text-sm text-gray-700">
                      Find your local Data Protection Authority:{" "}
                      <a href="https://edpb.europa.eu/about-edpb/board/members_en" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                        edpb.europa.eu
                      </a>
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <p className="font-bold text-gray-900 mb-2">California (CCPA)</p>
                    <p className="text-sm text-gray-700">
                      California Attorney General<br />
                      Privacy Enforcement and Protection Unit<br />
                      Website: <a href="https://oag.ca.gov/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">oag.ca.gov/privacy</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Jurisdiction Sections */}
              <div className="mt-12 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Additional Rights for Specific Jurisdictions</h2>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-6">California Residents (CCPA)</h3>
                <p className="text-gray-700 mb-3">
                  If you are a California resident, you have additional rights under the California Consumer Privacy 
                  Act (CCPA):
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li><strong>Right to Know:</strong> You can request information about the personal information we have collected about you in the past 12 months</li>
                  <li><strong>Right to Delete:</strong> You can request deletion of personal information we have collected from you</li>
                  <li><strong>Right to Opt-Out:</strong> We do not sell personal information. If we ever do, you will have the right to opt-out</li>
                  <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your CCPA rights</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  To exercise these rights, contact us at <a href="mailto:privacy@elearnify360.com" className="text-blue-600 hover:underline">privacy@elearnify360.com</a> or call 1-888-555-1234.
                </p>
                <p className="text-gray-700 text-sm">
                  <strong>California &quot;Shine the Light&quot; Law:</strong> California residents may request 
                  information about disclosures of personal information to third parties for direct marketing purposes. 
                  We do not share personal information with third parties for their direct marketing purposes.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-8">European Economic Area Residents (GDPR)</h3>
                <p className="text-gray-700 mb-3">
                  If you are in the EEA, you have additional rights under the General Data Protection Regulation (GDPR):
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li><strong>Right to Access:</strong> Obtain confirmation that we process your personal data and receive a copy</li>
                  <li><strong>Right to Rectification:</strong> Correct inaccurate personal data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion in certain circumstances</li>
                  <li><strong>Right to Restrict Processing:</strong> Limit how we use your personal data</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in machine-readable format</li>
                  <li><strong>Right to Object:</strong> Object to processing based on legitimate interests</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for consent-based processing</li>
                  <li><strong>Right to Lodge Complaint:</strong> File a complaint with your supervisory authority</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  We will respond to GDPR requests within one month (extendable to three months for complex requests).
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-8">Quebec Residents (Law 25)</h3>
                <p className="text-gray-700 mb-3">
                  If you are a Quebec resident, you have additional rights under Quebec&apos;s Law 25 (modernized privacy law):
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li>Right to access your personal information held by us</li>
                  <li>Right to request correction of inaccurate information</li>
                  <li>Right to withdraw consent for certain processing activities</li>
                  <li>Right to portability of your personal information</li>
                  <li>Right to be informed of any privacy breach affecting your personal information</li>
                </ul>
                <p className="text-gray-700">
                  Contact the Commission d&apos;accès à l&apos;information du Québec for complaints:{" "}
                  <a href="https://www.cai.gouv.qc.ca" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.cai.gouv.qc.ca</a>
                </p>
              </div>

              {/* Acknowledgment */}
              <div className="mt-12 p-6 bg-green-50 rounded-lg border-2 border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Acknowledgment and Consent</h3>
                <p className="text-gray-700 mb-3">
                  By using our Services, you acknowledge that you have read, understood, and agree to be bound by 
                  this Privacy Policy. You consent to the collection, use, disclosure, and processing of your personal 
                  information as described in this policy.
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Privacy Questions?</h2>
          <p className="text-gray-600">We're here to help you understand your privacy rights</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Email Privacy Officer</h3>
            <a href="mailto:privacy@elearnify360.com" className="text-blue-600 hover:underline text-sm">
              privacy@elearnify360.com
            </a>
            <p className="text-xs text-gray-500 mt-2">Response within 30 days</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 mb-4">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Terms of Service</h3>
            <Link href="/terms" className="text-blue-600 hover:underline text-sm">
              Read our Terms
            </Link>
            <p className="text-xs text-gray-500 mt-2">Updated Jan 2025</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 mb-4">
              <Download className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Download Policy</h3>
            <button className="text-blue-600 hover:underline text-sm">
              Privacy Policy PDF
            </button>
            <p className="text-xs text-gray-500 mt-2">Version 1.0</p>
          </Card>
        </div>
      </div>
    </section>
  )
}