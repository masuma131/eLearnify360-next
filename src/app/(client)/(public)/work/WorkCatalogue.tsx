'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ImageIcon } from 'lucide-react'
import { useState } from 'react'

import { caseStudyHref } from '@/data/case-studies'
import { type WorkType, workItems, workTypes } from '@/data/work'
import { cn } from '@/lib/utils'

type Filter = 'All' | WorkType

const filterLabel: Record<Filter, string> = {
  All: 'All',
  'Case study': 'Case studies',
  Course: 'Courses',
  'AI video': 'AI video',
  Storyboard: 'Storyboards',
}

const pill =
  'inline-flex h-11 items-center gap-1.5 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus'

export default function WorkCatalogue() {
  const [filter, setFilter] = useState<Filter>('All')
  // Only offer filters that have at least one item.
  const filters: Filter[] = [
    'All',
    ...workTypes.filter((t) => workItems.some((i) => i.types.includes(t))),
  ]
  const items =
    filter === 'All'
      ? workItems
      : workItems.filter((item) => item.types.includes(filter))

  return (
    <>
      <div
        role="group"
        aria-label="Filter work by type"
        className="glass flex gap-1 overflow-x-auto rounded-full p-1.5"
      >
        {filters.map((f) => {
          const count =
            f === 'All'
              ? workItems.length
              : workItems.filter((i) => i.types.includes(f)).length
          const active = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                'inline-flex flex-shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-base font-medium text-slate-700 transition-colors hover:text-brand-text-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                active && 'bg-white text-brand-text-hover shadow-sm'
              )}
            >
              {filterLabel[f]}
              <span
                className={cn(
                  'text-sm tabular-nums',
                  active ? 'text-brand-text' : 'text-slate-400'
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {items.length} {items.length === 1 ? 'item' : 'items'}
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const external = item.demo && /^https?:/.test(item.demo.href)
          return (
            <li key={item.title} className="flex flex-col">
              <div className="glass rounded-3xl p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 450px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-brand-line bg-gradient-to-br from-wash-indigo to-wash-violet text-center">
                      <ImageIcon
                        aria-hidden="true"
                        className="h-7 w-7 text-brand-text/60"
                      />
                      <span className="text-sm font-medium text-slate-600">
                        [Course screenshot]
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-5 text-sm font-medium text-brand-text">
                {item.types[0]}
                <span className="text-slate-500"> · {item.tool}</span>
              </p>
              <h2 className="font-title mt-2 text-balance text-2xl leading-snug text-slate-900">
                {item.title}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {item.caseStudySlug && (
                  <Link
                    href={caseStudyHref(item.caseStudySlug)}
                    className={cn(
                      pill,
                      'border-brand bg-brand text-brand-ink hover:bg-brand-hover'
                    )}
                  >
                    Read case study
                  </Link>
                )}
                {item.demo &&
                  (external ? (
                    <a
                      href={item.demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        pill,
                        'border-slate-300 bg-white/60 text-slate-800 hover:border-brand-line hover:text-brand-text-hover'
                      )}
                    >
                      {item.demo.label}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">
                        for {item.title} (opens in a new tab)
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={item.demo.href}
                      className={cn(
                        pill,
                        'border-slate-300 bg-white/60 text-slate-800 hover:border-brand-line hover:text-brand-text-hover'
                      )}
                    >
                      {item.demo.label}
                      <span className="sr-only"> for {item.title}</span>
                    </Link>
                  ))}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
