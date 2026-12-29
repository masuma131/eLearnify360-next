import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Schibsted_Grotesk } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from './site'

// Self-hosted Geist variable font with its true italic (next/font/google only
// ships Geist roman, so italic headings would otherwise be faux-slanted).
const geistSans = localFont({
  src: [
    { path: './fonts/geist-latin.woff2', weight: '100 900', style: 'normal' },
    {
      path: './fonts/geist-italic-latin.woff2',
      weight: '100 900',
      style: 'italic',
    },
  ],
  variable: '--font-geist-sans',
  display: 'swap',
  // Only the original theme uses Geist now, so don't preload it for everyone.
  preload: false,
})

// The bright theme's single family (headings, titles and body). Preloaded,
// because bright is the default look.
const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
})

// Theme switch. Default is "bright" (indigo + Schibsted Grotesk).
// NEXT_PUBLIC_THEME=original rolls back to the Studio Reel look
// (blue + Geist italic), which is also saved on design/studio-reel-baseline.
const THEME =
  process.env.NEXT_PUBLIC_THEME === 'original' ? 'original' : 'bright'

// Development only: ?theme=bright|original overrides the env var, so both
// looks can be compared side by side in two tabs.
const devThemeOverride =
  process.env.NODE_ENV === 'development'
    ? `(function(){try{var t=new URLSearchParams(location.search).get("theme");if(t==="bright"||t==="original")document.documentElement.dataset.theme=t}catch(e){}})()`
    : null

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | eLearnify360' },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_CA',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-theme={THEME}
      className={`${geistSans.variable} ${schibsted.variable}`}
      suppressHydrationWarning
    >
      <head>
        {devThemeOverride && (
          <script dangerouslySetInnerHTML={{ __html: devThemeOverride }} />
        )}
      </head>
      <body className="font-sans antialiased">
        {children}{' '}
        {/* Cookie-free visit statistics (see the privacy policy, sections 2.3 and 8) */}
        <Analytics />
      </body>
    </html>
  )
}
