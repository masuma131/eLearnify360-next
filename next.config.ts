import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    reactCompiler: false,
    // Explicitly disable other experiments too
  },
}

export default withPayload(nextConfig)