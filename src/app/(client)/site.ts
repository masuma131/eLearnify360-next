// Single source of truth for site-wide SEO copy and URLs.
// Set NEXT_PUBLIC_SITE_URL per environment (e.g. preview deploys); production
// falls back to the live domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.elearnify360.com'
).replace(/\/$/, '')

export const SITE_NAME = 'eLearnify360'

export const SITE_TITLE =
  'eLearnify360 | Custom eLearning Development Agency, Toronto'

export const SITE_DESCRIPTION =
  'Custom eLearning courses for HR and L&D teams. Instructional design, Storyline and Rise development, SCORM and LMS setup. Book a free call.'

export const SITE_TAGLINE = 'Custom eLearning that people actually finish.'
