import { cn } from '@/lib/utils'

// Stax, the brand mascot. Each animation plays once and then rests, and
// visitors who prefer reduced motion get the still drawing instead.
// Sources live in brand/stax; the copies in public are set to play once.
const DIR = '/images/stax'
const moods = {
  cheering: { motion: 'stax-cheering.webp', still: 'stax-cheering.svg' },
  // Starts in pieces, stacks himself up and ends on a wave
  stackUp: { motion: 'stax-stack-up-once.webp', still: 'stax-hello.svg' },
} as const

// Decorative by default: the text beside him always carries the message.
export default function Stax({
  mood,
  alt = '',
  className,
}: {
  mood: keyof typeof moods
  alt?: string
  className?: string
}) {
  const { motion, still } = moods[mood]
  return (
    <picture>
      <source
        media="(prefers-reduced-motion: reduce)"
        srcSet={`${DIR}/${still}`}
        type="image/svg+xml"
      />
      <img
        src={`${DIR}/${motion}`}
        alt={alt}
        width={600}
        height={720}
        className={cn('h-auto', className)}
      />
    </picture>
  )
}
