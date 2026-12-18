"use client"

import Link from "next/link"
import Image from "next/image"
import { Play, Clock, BookOpen, Video, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useRef, useState } from "react"

const features = ["AI Avatar", "Video Editing", "Practical Techniques"]
const topics = ["Sales", "Synthesia"]

export default function SalesAISystemPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function handleOverlayClick() {
    if (videoRef.current) {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0f14]">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-16 pb-10">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-blue-600 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-violet-600 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <Video className="h-3.5 w-3.5 text-blue-400" />
            <span className="text-xs font-medium text-blue-300">Video-Based Learning</span>
          </div>

          <h1 className="text-4xl font-bold text-white lg:text-5xl mb-4 leading-tight">
            Sales AI System
          </h1>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            This course features an AI sales coach, teaching simple, practical ways to guide
            conversations, build trust, and turn prospects into customers.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gray-500" />
              <span>Self-paced</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-gray-500" />
              <span>Synthesia + Video Editing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-gray-500" />
              <span>Sales Teams</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Video player */}
      <section className="px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(99,102,241,0.15)] bg-black">
            {/* Thumbnail overlay */}
            {!playing && (
              <button
                onClick={handleOverlayClick}
                className="absolute inset-0 z-10 flex items-center justify-center group"
                aria-label="Play video"
              >
                <Image
                  src="/images/work/sales-ai-system.png"
                  alt="Sales AI System thumbnail"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-2xl">
                  <Play className="h-8 w-8 text-gray-900 ml-1" fill="currentColor" />
                </div>
              </button>
            )}

            <video
              ref={videoRef}
              src="/videos/Sales%20AI%20System.mp4"
              controls
              className="w-full aspect-video"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
          </div>

          {/* Course details below video */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {/* About */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-3">
                About This Course
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Built with Synthesia and custom video editing, this course uses an AI avatar
                as a sales coach to simulate real selling situations. Learners practice
                guiding conversations naturally, handling objections, and closing deals with
                confidence.
              </p>
            </div>

            {/* Features & topics */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-3">
                Topics
              </h2>
              <div className="flex flex-wrap gap-2 mb-5">
                {topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-3">
                Features
              </h2>
              <div className="flex flex-wrap gap-2">
                {features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-white/10 bg-gradient-to-r from-blue-600/10 to-violet-600/10 p-6 backdrop-blur-sm">
            <div>
              <p className="font-semibold text-white">Want a course like this?</p>
              <p className="text-sm text-gray-400 mt-0.5">
                We build custom eLearning tailored to your team and goals.
              </p>
            </div>
            <Link href="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shrink-0">
                Request a Demo
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
