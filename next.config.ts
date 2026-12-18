import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  images: {
    // AVIF first (~20-30% smaller than WebP for the photo-heavy landing page)
    formats: ['image/avif', 'image/webp'],
  },
}

export default withPayload(nextConfig)