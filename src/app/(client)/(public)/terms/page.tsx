'use client'

import Link from 'next/link'
import { Mail, Printer, ShieldCheck } from 'lucide-react'

// DRAFT terms written for a custom eLearning studio. Have them reviewed by a
// qualified lawyer before relying on them. Project specifics (price, payment
// milestones, revision rounds, timeline) belong in each signed proposal.
const LAST_UPDATED = 'December 23, 2026'
const CONTACT_EMAIL = 'info@elearnify360.com'

const sections = [
  'About these terms',
  'Using our website',
  'Our services',
  'Proposals and scope',
  'Your responsibilities',
  'Timelines, feedback and revisions',
  'Fees and payment',
  'Ownership of the work',
  'AI tools and third-party assets',
  'Confidentiality',
  'LMS setup and hosting',
  'Quality and responsibility for content',
  'Limitation of liability',
  'Pausing or ending a project',
  'Privacy',
  'Governing law',
  'Changes to these terms',
  'Contact us',
]

const h2 =
  'font-display mb-6 border-b border-slate-200 pb-3 text-2xl text-slate-900 sm:text-3xl'
const p = 'mb-4 text-slate-600'
const ul = 'mb-6 list-disc space-y-2 pl-6 text-slate-600 marker:text-brand-line'
const a = 'font-medium text-brand-text underline-offset-4 hover:underline'

function Section({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div id={`section-${n}`} className="mb-14 scroll-mt-28">
      <h2 className={h2}>
        {n}. {sections[n - 1]}
      </h2>
      {children}
    </div>
  )
}

export default function TermsPage() {
  return (
    <>
      <HeroSection />
      <TermsContent />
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
          Terms of Service
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
          These terms cover how you can use our website and how we work with
          clients on custom eLearning projects. Your signed proposal sets out
          the details of each project.
        </p>
        <p className="mt-6 text-sm font-medium text-slate-500">
          Last updated: {LAST_UPDATED}
        </p>
      </div>
    </section>
  )
}

function TermsContent() {
  return (
    <section className="pb-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:px-8">
        {/* Table of contents: stays in view while reading */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Terms of service sections"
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
                Every project starts with a written proposal that sets the
                scope, price, timeline, and revision rounds.
              </li>
              <li>
                No upfront deposit: we agree on milestones and you pay as each
                one is completed.
              </li>
              <li>
                You provide the subject-matter content and timely feedback; we
                design, build, and deliver the course.
              </li>
              <li>
                Once the project is paid in full, the finished course is yours
                to use.
              </li>
              <li>
                If your signed proposal says something different from these
                terms, the proposal wins.
              </li>
            </ul>
          </div>

          <div className="max-w-3xl">
            <Section n={1}>
              <p className={p}>
                These terms are an agreement between you and eLearnify360
                (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), a custom
                eLearning studio based in Toronto, Ontario, Canada. They apply
                when you use our website, <strong>www.elearnify360.com</strong>,
                and when you hire us for a project.
              </p>
              <p className={p}>
                Each project is also covered by a proposal, quote, or statement
                of work that you accept in writing (&quot;your proposal&quot;).
                Your proposal refers to these terms, and by accepting it you
                agree to them. If your proposal and these terms ever disagree,
                your proposal takes priority.
              </p>
            </Section>

            <Section n={2}>
              <p className={p}>
                You&apos;re welcome to browse our website, read about our
                services, and try our course demos. When you use the site,
                please don&apos;t:
              </p>
              <ul className={ul}>
                <li>
                  copy, resell, or republish our course demos, designs, or
                  content without permission
                </li>
                <li>
                  try to break, overload, or get unauthorised access to the site
                </li>
                <li>use the contact form to send spam or anything unlawful</li>
              </ul>
              <p className={p}>
                Our demos are shown to illustrate our work. Some include content
                created for clients and are shared with their permission.
              </p>
            </Section>

            <Section n={3}>
              <p className={p}>
                We provide custom eLearning services, including:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Content development:</strong> research, writing,
                  storyboarding, and instructional design
                </li>
                <li>
                  <strong>Learning development:</strong> interactive courses
                  built in tools such as Storyline 360 and Rise 360, or custom
                  builds
                </li>
                <li>
                  <strong>AI explainer video:</strong> AI presenters, animated
                  explainers, and voiceover
                </li>
                <li>
                  <strong>LMS integration:</strong> SCORM or xAPI packaging, LMS
                  setup, hosting, and tracking
                </li>
              </ul>
              <p className={p}>
                The exact work for your project is whatever your proposal
                describes. Our services are for businesses and organisations,
                not for personal or household use.
              </p>
            </Section>

            <Section n={4}>
              <p className={p}>
                We usually start with a free discovery call, then send a
                proposal setting out the scope, deliverables, price, project
                milestones, timeline, and number of revision rounds. Work begins
                once you accept the proposal in writing.
              </p>
              <p className={p}>
                If you&apos;d like to add or change something after the proposal
                is accepted, we&apos;ll confirm any effect on price or timeline
                in writing before doing the extra work.
              </p>
            </Section>

            <Section n={5}>
              <p className={p}>To keep your project on track, you agree to:</p>
              <ul className={ul}>
                <li>
                  provide the source materials, access, and subject-matter input
                  we need, when we need them
                </li>
                <li>
                  review drafts and give consolidated feedback within the agreed
                  review windows
                </li>
                <li>
                  make sure you have the right to share any materials, logos,
                  images, or data you send us
                </li>
                <li>
                  name one main contact who can approve work on your behalf
                </li>
                <li>
                  not send us personal health information or other sensitive
                  personal information unless we have agreed in writing how it
                  will be handled
                </li>
              </ul>
            </Section>

            <Section n={6}>
              <p className={p}>
                Timelines in your proposal assume we receive materials and
                feedback on schedule. If feedback or materials arrive late, the
                delivery date moves accordingly.
              </p>
              <p className={p}>
                Your proposal sets out how many rounds of revisions are
                included. Changes beyond those rounds, or changes to work you
                have already approved, may be quoted separately.
              </p>
            </Section>

            <Section n={7}>
              <p className={p}>
                We don&apos;t take upfront deposits. Instead, we agree on a set
                of milestones with you in the proposal, and we invoice as each
                milestone is completed. The amount for each milestone and when
                invoices are due are set out in your proposal and on each
                invoice. Prices are in the currency shown on your proposal, and
                applicable taxes (such as HST) are added where required.
              </p>
              <p className={p}>
                If an invoice is overdue, we may pause work until it is paid,
                and delivery dates may move as a result.
              </p>
            </Section>

            <Section n={8}>
              <ul className={ul}>
                <li>
                  <strong>Your materials stay yours.</strong> Anything you give
                  us remains your property. You let us use it only to deliver
                  your project.
                </li>
                <li>
                  <strong>The finished course is yours.</strong> Once your
                  project is paid in full, we assign to you the copyright in the
                  final deliverables we create for you, as set out in your
                  proposal, and you can use, edit, and deploy them as you wish.
                  Everyone who works on your course has agreed to waive their
                  moral rights, so you can change it freely.
                </li>
                <li>
                  <strong>Our tools stay ours.</strong> We keep ownership of our
                  own templates, code libraries, and know-how. Where they form
                  part of your course, you get a permanent licence to use them
                  as part of that course.
                </li>
                <li>
                  <strong>Portfolio use.</strong> We will only show your project
                  in our portfolio or demos with your permission.
                </li>
              </ul>
            </Section>

            <Section n={9}>
              <p className={p}>
                We use AI tools for things like presenter video, research, and
                first drafts. Our team reviews everything before you see it, but
                you should still check that the final content is accurate for
                your organisation.
              </p>
              <p className={p}>
                Some courses include third-party elements such as stock media,
                fonts, music, AI avatars, or voices. These are used under their
                providers&apos; licences, which may limit how they can be reused
                outside your course. We&apos;ll flag anything with unusual
                restrictions.
              </p>
              <p className={p}>
                Copyright law in Canada is still unsettled for content created
                by AI, so we can&apos;t guarantee that AI-generated parts of a
                course are protected by copyright or exclusive to you. If a
                project uses a real person&apos;s face or voice, such as a
                custom AI avatar, you must get that person&apos;s written
                consent first.
              </p>
            </Section>

            <Section n={10}>
              <p className={p}>
                We keep your materials and business information confidential and
                use them only for your project. We&apos;re happy to sign your
                non-disclosure agreement before you share anything sensitive.
              </p>
            </Section>

            <Section n={11}>
              <p className={p}>
                When we set up or publish a course on your LMS, you remain
                responsible for your LMS account, its licence, and how your
                organisation uses it. If your proposal includes hosting the
                course for you, the hosting period and any ongoing fees are set
                out there.
              </p>
              <p className={p}>
                Where a project involves learner information, we handle it on
                your instructions, as described in our{' '}
                <Link href="/privacy" className={a}>
                  Privacy Policy
                </Link>
                .
              </p>
            </Section>

            <Section n={12}>
              <p className={p}>
                We deliver our work with professional care and skill. If you
                find a defect in our work after final delivery, tell us and we
                will correct it as described in your proposal.
              </p>
              <p className={p}>
                You are responsible for the accuracy of the subject matter you
                provide and approve, including any legal, regulatory, medical,
                or compliance content. We can&apos;t guarantee specific business
                results, such as completion rates or audit outcomes.
              </p>
              <p className={p}>
                Your proposal states the accessibility standard your course is
                built to (for example, WCAG 2.1 AA). You remain responsible for
                meeting any accessibility laws that apply to your organisation,
                such as the Accessibility for Ontarians with Disabilities Act
                (AODA).
              </p>
            </Section>

            <Section n={13}>
              <p className={p}>
                To the extent the law allows, our total liability for any claim
                relating to a project is limited to the fees you paid us for
                that project. We are not liable for indirect or consequential
                losses, such as lost profits or lost data.
              </p>
              <p className={p}>
                Nothing in these terms limits liability that cannot be limited
                by law.
              </p>
            </Section>

            <Section n={14}>
              <p className={p}>
                Either of us can end a project by giving written notice. If a
                project ends early, you pay for the milestones already
                completed, plus a fair share of the milestone in progress based
                on the work done so far. We hand over the work in progress once
                it is paid for.
              </p>
              <p className={p}>
                If a project is put on hold for an extended period at your
                request, we may need to re-plan the schedule when it restarts.
              </p>
            </Section>

            <Section n={15}>
              <p className={p}>
                Our{' '}
                <Link href="/privacy" className={a}>
                  Privacy Policy
                </Link>{' '}
                explains how we collect and use personal information. It forms
                part of these terms.
              </p>
            </Section>

            <Section n={16}>
              <p className={p}>
                These terms are governed by the laws of the Province of Ontario
                and the federal laws of Canada that apply there. Any dispute
                will be handled by the courts in Toronto, Ontario, unless we
                agree otherwise in writing.
              </p>
            </Section>

            <Section n={17}>
              <p className={p}>
                We may update these terms from time to time. The version shown
                here, with its &quot;last updated&quot; date, applies to new
                projects. Projects already under way continue under the terms
                that applied when you accepted your proposal.
              </p>
            </Section>

            <Section n={18}>
              <p className={p}>Questions about these terms? Contact us at:</p>
              <div className="rounded-2xl border border-slate-200 bg-white/60 p-5 text-slate-700">
                <p className="font-title text-slate-900">eLearnify360</p>
                <p className="mt-1">Toronto, Ontario, Canada</p>
                <p className="mt-1">
                  Email:{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={a}>
                    {CONTACT_EMAIL}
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
          Questions about these terms?
        </h2>
        <p className="mt-3 text-pretty text-lg text-slate-600">
          We&apos;re happy to talk them through before you start a project.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          <li className="glass rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-ink">
              <Mail className="h-5 w-5" />
            </span>
            <h3 className="font-title mt-5 text-lg text-slate-900">Email us</h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`mt-1 inline-block text-sm ${a}`}
            >
              {CONTACT_EMAIL}
            </a>
          </li>
          <li className="glass rounded-3xl p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-ink">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h3 className="font-title mt-5 text-lg text-slate-900">
              Privacy Policy
            </h3>
            <Link href="/privacy" className={`mt-1 inline-block text-sm ${a}`}>
              How we handle your information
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
