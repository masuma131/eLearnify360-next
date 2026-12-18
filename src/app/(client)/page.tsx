import type { Metadata } from 'next'

import HomePage from './HomePage'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from './site'

// Server wrapper: owns the home page's metadata and structured data, and
// renders the interactive landing page (a client component) below it.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo/logo-dark.png`,
  image: `${SITE_URL}/logo/logo-dark.png`,
  description: SITE_DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'Place', name: 'North America' },
  ],
  serviceType: [
    'Custom eLearning development',
    'Instructional design',
    'Articulate Storyline 360 development',
    'Rise 360 development',
    'AI explainer video production',
    'SCORM packaging and LMS setup',
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <HomePage />
    </>
  )
}
