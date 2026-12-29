// Everything shown on the Our work catalogue (/work). Order here is the order
// on the page. Add `caseStudySlug` once an item has a case study page
// (see src/data/case-studies.ts).

export const workTypes = [
  'Case study',
  'Course',
  'AI video',
  'Storyboard',
] as const
export type WorkType = (typeof workTypes)[number]

export type WorkItem = {
  title: string
  // First type is the card label; an item appears under every type it has.
  types: WorkType[]
  tool: string
  // '' shows a placeholder until the screenshot is added.
  image: string
  demo?: { href: string; label: string }
  caseStudySlug?: string
}

const demo = (href: string) => ({ href, label: 'View demo' })

export const workItems: WorkItem[] = [
  {
    title: 'Power of Your Money',
    types: ['Case study', 'Course'],
    tool: 'Storyline 360',
    // Placeholder until the course screenshot is added.
    image: '',
    caseStudySlug: 'power-of-your-money',
  },
  {
    title: 'Cybersecurity Awareness Training',
    types: ['Case study', 'Course'],
    tool: 'Storyline 360',
    image: '/images/work/cybersecurity-awareness.png',
    demo: demo('https://elearnify360-cybersecurity-awareness.netlify.app/'),
    caseStudySlug: 'cybersecurity-awareness-training',
  },
  {
    title: 'AI Fundamentals',
    types: ['AI video', 'Course'],
    tool: 'Synthesia + Storyline 360',
    image: '/images/work/ai-fundamentals.png',
    demo: demo('https://elearnify360-ai-fundamentals.netlify.app/'),
  },
  {
    title: 'Office Ergonomics 360° Scenario',
    types: ['Course'],
    tool: 'Storyline 360',
    image: '/images/work/office-ergonomics.png',
    demo: demo('https://elearnify360-office-ergonomics.netlify.app/'),
  },
  {
    title: 'Sales AI System',
    types: ['AI video'],
    tool: 'Synthesia',
    image: '/images/work/sales-ai-system.png',
    demo: { href: '/work/sales-ai-system', label: 'View video' },
  },
  {
    title: 'Fall Protection',
    types: ['Course'],
    tool: 'Storyline 360',
    image: '/images/work/fall-protection.png',
    demo: demo('https://elearnify360-fall-protection-module.netlify.app/'),
  },
  {
    title: 'Effective Communication Skills',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/effective-communication-skills.png',
    demo: demo('https://elearnify360-effective-communication.netlify.app/'),
  },
  {
    title: 'PIPEDA Privacy Fundamentals',
    types: ['Storyboard'],
    tool: 'Rise 360',
    image: '/images/work/PIPEDA-and-privacy-fundamentals.png',
    demo: {
      href: 'https://drive.google.com/file/d/1BZy5GOVbgVUsstapd0LFwM5PZdO8SBTI/view?usp=sharing',
      label: 'View storyboard',
    },
  },
  {
    title: 'Quick Excel Tips for Better Productivity',
    types: ['Course'],
    tool: 'Storyline 360',
    image: '/images/work/quick-tips-excel.png',
    demo: demo('https://elearnify360-quick-excel-tips.netlify.app/'),
  },
  {
    title: 'Introduction to Cryptocurrency',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/intro-to-cryptocurrency.png',
    demo: demo('https://elearnify360-intro-to-cryptocurrency.netlify.app/'),
  },
  {
    title: 'Dental Implant Procedure',
    types: ['Course'],
    tool: 'Storyline 360',
    image: '/images/work/dental-implant-procedure.png',
    demo: demo('https://elearnify360-dental-implant-procedure.netlify.app/'),
  },
  {
    title: 'How to Spot a Phishing Email in 3 Minutes',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/how-to-spot-phising.png',
    demo: demo('https://elearnify360-how-to-spot-phishing.netlify.app/'),
  },
  {
    title: 'New Employee Onboarding',
    types: ['Course'],
    tool: 'ScormStack',
    image: '/images/work/employee-onboarding.png',
    demo: demo('https://elearnify360-employee-onboarding.netlify.app/'),
  },
  {
    title: 'Chemical Safety in the Workplace',
    types: ['Storyboard'],
    tool: 'Storyline 360',
    image: '/images/work/chemical-safety-in-workplace.png',
    demo: {
      href: 'https://drive.google.com/file/d/1UaJ0v6V6A6YTp1UsWjGxWMVenHoYzuAH/view?usp=sharing',
      label: 'View storyboard',
    },
  },
  {
    title: 'Fire Safety',
    types: ['Course'],
    tool: 'iSpring',
    image: '/images/work/fire-safety.png',
    demo: demo('https://elearnify360-fire-safety.netlify.app/'),
  },
  {
    title: 'Data Privacy and Protection',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/data-privacy-and-protection.png',
    demo: demo('https://elearnify360-data-privacy-protection.netlify.app/'),
  },
  {
    title: 'Foundations of Healthy Living',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/healthy-living-2.png',
    demo: demo('https://elearnify360-healthy-living.netlify.app/'),
  },
  {
    title: 'Introduction to Strategic Management',
    types: ['Course'],
    tool: 'Rise 360',
    image: '/images/work/intro-to-strategic-management-2.png',
    demo: demo('https://elearnify360-strategic-management.netlify.app/'),
  },
  {
    title: 'Brewing the Perfect Cup',
    types: ['Course'],
    tool: 'Storyline 360',
    image: '/images/work/brewing-the-perfect-cup.png',
    demo: demo('https://elearnify360-brewing-perfect-cup.netlify.app/'),
  },
  {
    title: 'Ethics and Code of Conduct',
    types: ['Course'],
    tool: 'Canva',
    image: '/images/work/ethics-and-code-of-conduct.png',
    demo: demo('https://canva.link/t9foj2wauuumqme'),
  },
]
