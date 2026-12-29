import type { Metadata } from 'next'

import WorkCatalogue from './WorkCatalogue'

export const metadata: Metadata = {
  title: 'Our work',
  description:
    'Case studies, interactive courses, AI video, and storyboards from eLearnify360, a custom eLearning studio in Toronto.',
  alternates: { canonical: '/work' },
  openGraph: { url: '/work' },
}

// The previous Work page is archived in .archive/work/page.tsx.
export default function WorkPage() {
  return (
    <section className="pb-20 pt-14 lg:pb-28 lg:pt-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <h1 className="font-display animate-rise text-balance text-5xl leading-[1] text-slate-900 motion-reduce:animate-none sm:text-6xl lg:text-7xl">
          Our work
        </h1>
        <p
          style={{ animationDelay: '60ms' }}
          className="mt-6 max-w-2xl animate-rise text-pretty text-lg leading-8 text-slate-600 motion-reduce:animate-none lg:text-xl lg:leading-9"
        >
          Case studies, interactive courses, AI video, and storyboards. Open any
          demo to try the course the way a learner would.
        </p>
        <div
          style={{ animationDelay: '120ms' }}
          className="mt-12 animate-rise motion-reduce:animate-none"
        >
          <WorkCatalogue />
        </div>
      </div>
    </section>
  )
}
