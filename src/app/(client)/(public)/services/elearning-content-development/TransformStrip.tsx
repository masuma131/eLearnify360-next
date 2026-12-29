'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1] as const

// The page's one authored motion moment: notes, storyboard, and finished
// screen arrive in order, as the work itself does.
export default function TransformStrip() {
  const reduce = useReducedMotion()
  const stage = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
          whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.8, delay: i * 0.35, ease },
        }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_auto_1fr] xl:items-stretch xl:gap-4">
      {/* 1. Your notes */}
      <motion.figure {...stage(0)} className="flex flex-col">
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 xl:aspect-[4/3] xl:flex-none">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3 text-xs text-slate-500">
            <FileText className="h-4 w-4" strokeWidth={1.75} />
            phishing-policy-draft.docx
          </div>
          <div className="flex-1 space-y-3 px-5 py-4 text-[0.8125rem] leading-6 text-slate-600">
            <p className="font-semibold text-slate-800">4.2 Suspicious email</p>
            <p>
              Staff must not open attachments or links from unknown senders.{' '}
              <span className="hero-mark" style={{ animation: 'none' }}>
                Report suspicious messages to IT within one hour
              </span>{' '}
              using the Report button. Common signs include urgent requests,
              mismatched sender addresses, and requests for passwords.
            </p>
            <p className="text-slate-400">
              See also: 4.3 Data handling, 6.1 Incident response…
            </p>
          </div>
        </div>
        <figcaption className="mt-4">
          <span className="font-title block text-lg text-slate-900">
            Your notes
          </span>
          <span className="mt-1 block text-sm leading-6 text-slate-600">
            Policies, slides, or what your experts know.
          </span>
        </figcaption>
      </motion.figure>

      <Connector />

      {/* 2. Our storyboard */}
      <motion.figure {...stage(1)} className="flex flex-col">
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 xl:aspect-[4/3] xl:flex-none">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 text-xs">
            <span className="font-semibold text-slate-800">
              Screen 3: Spot the phish
            </span>
            <span className="tabular-nums text-slate-500">3 / 6</span>
          </div>
          <dl className="grid flex-1 grid-cols-[5.5rem_1fr] content-start gap-x-3 gap-y-2.5 px-4 py-4 text-[0.8125rem] leading-5">
            <dt className="text-slate-500">Visual</dt>
            <dd className="text-slate-700">An inbox showing three emails</dd>
            <dt className="text-slate-500">Interaction</dt>
            <dd className="text-slate-700">
              Learner picks the suspicious email
            </dd>
            <dt className="text-slate-500">Feedback</dt>
            <dd className="text-slate-700">
              Highlights the red flags: urgency, wrong sender address
            </dd>
            <dt className="text-slate-500">Narration</dt>
            <dd className="italic text-slate-700">
              “One of these emails isn’t what it seems.”
            </dd>
          </dl>
        </div>
        <figcaption className="mt-4">
          <span className="font-title block text-lg text-slate-900">
            Our storyboard
          </span>
          <span className="mt-1 block text-sm leading-6 text-slate-600">
            Every screen planned and approved before we build.
          </span>
        </figcaption>
      </motion.figure>

      <Connector />

      {/* 3. The finished screen */}
      <motion.figure
        {...stage(2)}
        className="flex flex-col md:col-span-2 xl:col-span-1"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1626] shadow-xl shadow-slate-900/10 xl:aspect-[4/3]">
          <Image
            src="/images/work/how-to-spot-phising.png"
            alt="Title screen of the How to Spot a Phishing Email course"
            fill
            sizes="(max-width: 1280px) 90vw, 420px"
            className="object-contain"
          />
        </div>
        <figcaption className="mt-4">
          <span className="font-title block text-lg text-slate-900">
            The finished course
          </span>
          <span className="mt-1 block text-sm leading-6 text-slate-600">
            Interactive, on brand, and ready for your LMS.
          </span>
        </figcaption>
      </motion.figure>
    </div>
  )
}

function Connector() {
  return (
    <div aria-hidden="true" className="hidden items-center xl:flex xl:pb-24">
      <span className="glass flex h-9 w-9 items-center justify-center rounded-full text-brand-text">
        <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  )
}
