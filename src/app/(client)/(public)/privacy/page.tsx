'use client'

import Link from 'next/link'
import { FileText, Mail, Printer } from 'lucide-react'

// DRAFT policy written from what the site and studio actually do. Have it
// reviewed by a qualified privacy professional before relying on it.
const LAST_UPDATED = 'December 23, 2026'
const PRIVACY_EMAIL = 'info@elearnify360.com'
const PRIVACY_OFFICER = 'Saloni Bansal, Co-founder'

const sections = [
  'Who we are',
  'Information we collect',
  'How we use your information',
  'Legal basis for processing',
  'Sharing your information',
  'Data security',
  'Your privacy rights',
  'Cookies',
  'How long we keep information',
  'International transfers',
  "Children's privacy",
  'Changes to this policy',
  'Contact us',
]

const h2 =
  'font-display mb-6 border-b border-slate-200 pb-3 text-2xl text-slate-900 sm:text-3xl'
const h3 = 'font-title mb-3 mt-8 text-xl text-slate-900'
const p = 'mb-4 text-slate-600'
const ul = 'mb-6 list-disc space-y-2 pl-6 text-slate-600 marker:text-brand-line'
const a = 'font-medium text-brand-text underline-offset-4 hover:underline'
const sectionClass = 'mb-14 scroll-mt-28'

function Section({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div id={`section-${n}`} className={sectionClass}>
      <h2 className={h2}>
        {n}. {sections[n - 1]}
      </h2>
      {children}
    </div>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <HeroSection />
      <PolicyContent />
      <ContactSection />
    </>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-6 pb-12 pt-16 lg:px-8 lg:pb-16 lg:pt-24">
        <h1 className="font-display animate-rise text-balance text-5xl leading-[1] text-slate-900 motion-reduce:animate-none sm:text-6xl lg:text-7xl">
          Privacy Policy
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
          This policy explains what personal information eLearnify360 collects,
          why, and how we look after it. We collect as little as we need, and we
          never sell it.
        </p>
        <p className="mt-6 text-sm font-medium text-slate-500">
          Last updated: {LAST_UPDATED}
        </p>
      </div>
    </section>
  )
}

function PolicyContent() {
  return (
    <section className="pb-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:px-8">
        {/* Table of contents: stays in view while reading */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Privacy policy sections"
            className="glass rounded-3xl p-6"
          >
            <p className="font-title text-base text-slate-900">On this page</p>
            <ol className="mt-4 space-y-1.5 text-sm">
              {sections.map((item, idx) => (
                <li key={item}>
                  <a
                    href={`#section-${idx + 1}`}
                    className="flex gap-2 rounded-lg px-2 py-1 text-slate-600 transition-colors hover:bg-brand-tint hover:text-brand-text-hover"
                  >
                    <span className="tabular-nums text-slate-400">
                      {idx + 1}.
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="glass rounded-3xl p-6 sm:p-10 lg:p-14">
          {/* Summary */}
          <div className="mb-12 rounded-2xl border border-brand-line bg-brand-tint/70 p-6">
            <h2 className="font-title mb-3 text-lg text-slate-900">
              The short version
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-brand-text">
              <li>
                Our website collects only what you send us through the contact
                form, plus anonymous, cookie-free visit statistics.
              </li>
              <li>
                When you hire us, we use your materials only to build your
                course, and we handle any learner data on your instructions.
              </li>
              <li>
                We don&apos;t sell personal information, and we don&apos;t use
                tracking or advertising cookies.
              </li>
              <li>
                You can ask to see, correct, or delete your information at any
                time by emailing{' '}
                <a href={`mailto:${PRIVACY_EMAIL}`} className={a}>
                  {PRIVACY_EMAIL}
                </a>
                .
              </li>
            </ul>
          </div>

          <div className="max-w-3xl">
            <Section n={1}>
              <p className={p}>
                eLearnify360 (&quot;we&quot;, &quot;our&quot;, or
                &quot;us&quot;) is a custom eLearning studio based in Toronto,
                Ontario, Canada. We design and build online courses, training
                video, and LMS setups for organisations. This policy covers our
                website, <strong>www.elearnify360.com</strong>, and the work we
                do for clients.
              </p>
              <p className={p}>
                We follow Canada&apos;s Personal Information Protection and
                Electronic Documents Act (PIPEDA). If you are outside Canada and
                your local privacy law gives you additional rights, contact us
                and we will help you use them.
              </p>
              <p className={p}>
                Our Privacy Officer, {PRIVACY_OFFICER}, is accountable for how
                we handle personal information and for answering privacy
                questions and requests.
              </p>
            </Section>

            <Section n={2}>
              <h3 className={h3}>2.1 Information you give us</h3>
              <ul className={ul}>
                <li>
                  <strong>Contact form:</strong> your name, work email, company
                  (optional), and the message you write about your project.
                </li>
                <li>
                  <strong>Booking a call:</strong> when you book through our
                  Calendly page, Calendly collects your name, email, and any
                  answers you give, and shares them with us.
                </li>
                <li>
                  <strong>Emails and calls:</strong> anything you share with us
                  directly while discussing or running a project.
                </li>
              </ul>

              <h3 className={h3}>2.2 Information in client projects</h3>
              <p className={p}>
                When you hire us, you may share course materials, documents,
                recordings, or brand assets. If a project includes LMS setup,
                hosting, or tracking, we may also handle information about the
                learners who take your course, such as names, email addresses,
                and completion results.
              </p>
              <p className={p}>
                For learner information, you (our client) decide what is
                collected and why. We act as your service provider and process
                it only to deliver the work you have asked for.
              </p>
              <p className={p}>
                We don&apos;t accept personal health information (for example,
                patient records) unless we have agreed in writing with you how
                it will be handled. If a project uses a real person&apos;s face
                or voice, such as a custom AI avatar, we ask for that
                person&apos;s written consent first.
              </p>

              <h3 className={h3}>2.3 Technical information and analytics</h3>
              <p className={p}>
                Like most websites, our hosting provider automatically records
                basic technical information when you visit, such as your IP
                address, browser type, and the pages you request. This is used
                to deliver the site and keep it secure.
              </p>
              <p className={p}>
                We also use Vercel Web Analytics to understand which pages are
                useful. It counts visits without cookies and without identifying
                you: it records things like the page viewed, the referring site,
                your country, and your device and browser type, and it does not
                track you across other websites.
              </p>
            </Section>

            <Section n={3}>
              <p className={p}>We use personal information to:</p>
              <ul className={ul}>
                <li>reply to your enquiry and arrange discovery calls</li>
                <li>scope, quote, and deliver the work you hire us for</li>
                <li>
                  send invoices and keep the business records we must keep
                </li>
                <li>keep our website and systems secure</li>
                <li>meet our legal obligations</li>
              </ul>
              <p className={p}>
                We don&apos;t add you to marketing lists without asking, and we
                never sell personal information.
              </p>
            </Section>

            <Section n={4}>
              <p className={p}>
                Under PIPEDA, we rely on your consent, which you give when you
                send us a message, book a call, or hire us. In practice, we use
                your information for these reasons:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Contract:</strong> to quote for and deliver work you
                  have asked for
                </li>
                <li>
                  <strong>Legitimate interests:</strong> to reply to enquiries
                  and run our business securely
                </li>
                <li>
                  <strong>Legal obligation:</strong> to keep records such as
                  invoices
                </li>
                <li>
                  <strong>Consent:</strong> where we ask for it, which you can
                  withdraw at any time
                </li>
              </ul>
            </Section>

            <Section n={5}>
              <p className={p}>
                We share personal information only with the services we use to
                run the business, and only as much as each one needs:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Resend:</strong> delivers contact form messages to our
                  inbox
                </li>
                <li>
                  <strong>Calendly:</strong> handles call bookings
                </li>
                <li>
                  <strong>Vercel:</strong> hosts our website and provides our
                  cookie-free visit statistics
                </li>
                <li>
                  <strong>Google Workspace:</strong> documents, file storage,
                  and sharing project materials with you
                </li>
                <li>
                  <strong>Namecheap Private Email:</strong> our business email
                </li>
                <li>
                  <strong>Netlify:</strong> hosts our public course demos
                </li>
                <li>
                  <strong>Production tools:</strong> authoring and AI media
                  tools such as Articulate 360 and Synthesia, when a project
                  uses them
                </li>
              </ul>
              <p className={p}>
                We may also disclose information if the law requires it, or to a
                buyer if the business is ever sold, in which case this policy
                would continue to apply.
              </p>
              <p className={p}>
                We never sell or rent personal information, and we don&apos;t
                share it with anyone for their own marketing.
              </p>
            </Section>

            <Section n={6}>
              <p className={p}>
                We use reasonable safeguards to protect personal information,
                including encrypted (HTTPS) connections, access limited to the
                people working on your project, and reputable providers for
                email, storage, and hosting.
              </p>
              <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
                <p className="text-sm text-slate-700">
                  <strong>Please note:</strong> no website or online service is
                  completely secure. If we ever learn of a breach that puts your
                  information at real risk of significant harm, we will tell you
                  and the Office of the Privacy Commissioner of Canada, and keep
                  a record of it, as PIPEDA requires.
                </p>
              </div>
            </Section>

            <Section n={7}>
              <p className={p}>You have the right to:</p>
              <ul className={ul}>
                <li>ask what personal information we hold about you</li>
                <li>ask us to correct it if it is wrong</li>
                <li>
                  ask us to delete it, unless we must keep it for legal reasons
                </li>
                <li>withdraw your consent at any time</li>
              </ul>
              <p className={p}>
                To make a request, email{' '}
                <a href={`mailto:${PRIVACY_EMAIL}`} className={a}>
                  {PRIVACY_EMAIL}
                </a>
                . We will reply within 30 days. If your information is part of a
                client project (for example, as a learner on a course we built),
                we may refer your request to that organisation.
              </p>
              <p className={p}>
                If you are not happy with how we handle your information, you
                can complain to the{' '}
                <a
                  href="https://www.priv.gc.ca"
                  className={a}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Office of the Privacy Commissioner of Canada
                </a>
                , or to your local data protection authority.
              </p>
            </Section>

            <Section n={8}>
              <p className={p}>
                Our website does not use tracking or advertising cookies. Our
                visit statistics (Vercel Web Analytics) work without cookies and
                don&apos;t identify you, so there is nothing to accept or turn
                off.
              </p>
              <p className={p}>
                When you follow a link to another service, such as Calendly to
                book a call or one of our course demos, that service may set its
                own cookies under its own privacy policy.
              </p>
            </Section>

            <Section n={9}>
              <p className={p}>
                We keep personal information only as long as we need it:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Enquiries</strong> that don&apos;t become projects: up
                  to two years, then deleted
                </li>
                <li>
                  <strong>Client project materials:</strong> for the length of
                  the project and a reasonable period afterwards so we can help
                  with updates, unless you ask us to delete them sooner
                </li>
                <li>
                  <strong>Learner information:</strong> as agreed with the
                  client, and returned or deleted when the work ends
                </li>
                <li>
                  <strong>Invoices and business records:</strong> six years from
                  the end of the tax year they relate to, as Canada Revenue
                  Agency rules require
                </li>
              </ul>
            </Section>

            <Section n={10}>
              <p className={p}>
                Some of the services we use store information outside Canada,
                including in the United States. When that happens, your
                information is protected by our agreements with those providers,
                but it may be subject to the laws of the country where it is
                stored, and may be accessed by the courts, law enforcement, and
                national security authorities of that country.
              </p>
            </Section>

            <Section n={11}>
              <p className={p}>
                Our website and services are for organisations and adults. We
                don&apos;t knowingly collect personal information from children.
                If you believe a child has sent us their information, contact us
                and we will delete it.
              </p>
            </Section>

            <Section n={12}>
              <p className={p}>
                We may update this policy as our services change. When we do, we
                will change the &quot;last updated&quot; date at the top of this
                page. For significant changes, we will let current clients know
                directly.
              </p>
            </Section>

            <Section n={13}>
              <p className={p}>
                For any privacy question or request, contact us at:
              </p>
              <div className="rounded-2xl border border-slate-200 bg-white/60 p-5 text-slate-700">
                <p className="font-title text-slate-900">eLearnify360</p>
                <p className="mt-1">Privacy Officer: {PRIVACY_OFFICER}</p>
                <p className="mt-1">Toronto, Ontario, Canada</p>
                <p className="mt-1">
                  Email:{' '}
                  <a href={`mailto:${PRIVACY_EMAIL}`} className={a}>
                    {PRIVACY_EMAIL}
                  </a>
                </p>
              </div>
            </Section>
          </div>
        </article>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <h2 className="font-display text-balance text-3xl text-slate-900 sm:text-4xl">
          Privacy questions?
        </h2>
        <p className="mt-3 text-pretty text-lg text-slate-600">
          We&apos;re happy to explain how we handle your information.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          <li className="glass rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-ink">
              <Mail className="h-5 w-5" />
            </span>
            <h3 className="font-title mt-5 text-lg text-slate-900">Email us</h3>
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className={`mt-1 inline-block text-sm ${a}`}
            >
              {PRIVACY_EMAIL}
            </a>
            <p className="mt-2 text-xs text-slate-500">Reply within 30 days</p>
          </li>
          <li className="glass rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-ink">
              <FileText className="h-5 w-5" />
            </span>
            <h3 className="font-title mt-5 text-lg text-slate-900">
              Terms of Service
            </h3>
            <Link href="/terms" className={`mt-1 inline-block text-sm ${a}`}>
              Read our Terms
            </Link>
          </li>
          <li className="glass rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-ink">
              <Printer className="h-5 w-5" />
            </span>
            <h3 className="font-title mt-5 text-lg text-slate-900">
              Keep a copy
            </h3>
            <button
              type="button"
              onClick={() => window.print()}
              className={`mt-1 text-sm ${a}`}
            >
              Print or save as PDF
            </button>
            <p className="mt-2 text-xs text-slate-500">
              Last updated {LAST_UPDATED}
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
