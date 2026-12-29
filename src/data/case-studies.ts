// Case studies, served at /our-work/case-studies/<slug>.
// Text in [square brackets] is a placeholder to replace with real details.

// An empty `image` ('') renders a labelled placeholder box until the real
// screenshot is added; the alt text doubles as the placeholder label.
export type CaseStudy = {
  slug: string
  title: string
  summary: string
  facts: { label: string; value: string }[]
  demoUrl?: string
  hero: { image: string; alt: string }
  brief: string[]
  objectives?: string[]
  objectivesImage?: { image: string; alt: string }
  approach: { title: string; body: string; image: string; alt: string }[]
  gallery: { image: string; alt: string; caption: string }[]
  // Short outcome lines, shown as a checklist.
  resultPoints?: string[]
  result: string[]
  // Headline numbers shown under the result.
  stats?: { value: string; label: string }[]
  quote?: { text: string; name: string; role: string }
  // Closing call to action before "More work".
  cta?: { title: string; body: string }
}

const CYBER = '/images/case-studies/cybersecurity-awareness'

export const caseStudies: CaseStudy[] = [
  {
    slug: 'power-of-your-money',
    title:
      'Turning years of financial expertise into a six-figure education program',
    summary:
      'We partnered with Power of Your Money to develop two interactive financial education courses, one for the general public and another for entrepreneurs.',
    facts: [
      { label: 'Client', value: 'Power of Your Money' },
      { label: 'Industry', value: 'Financial education' },
      { label: 'Built in', value: 'Articulate Storyline 360' },
      { label: 'Scope', value: '2 courses, 28 modules' },
      { label: 'Timeline', value: '2 months per course' },
      { label: 'Delivered on', value: 'LearnWorlds, Moodle and Canvas' },
    ],
    hero: {
      image: '',
      alt: 'Screenshot: course title screen in the client’s brand',
    },
    brief: [
      'Tommy Stapleton, founder of Power of Your Money, is a financial advisor with years of experience helping people make informed financial decisions. He wanted to reach a wider audience by turning his expertise into an educational program he could sell to businesses and organizations.',
      'Tommy already had much of the content written, but most of it was text-heavy. After trying to develop a course on his own, he reached out to us for help turning his material into a professional, engaging learning experience.',
    ],
    approach: [
      {
        title: 'Shaping the content',
        body: "We worked closely with Tommy to understand his audience, define the learning objectives and structure his existing material into 14 focused modules. Our goal was to make financial concepts easy to follow, regardless of the learner's financial background.",
        image: '',
        alt: 'Screenshot: the module menu showing the course structure',
      },
      {
        title: 'Bringing financial concepts to life',
        body: 'We developed the course in Articulate Storyline 360, incorporating voiceovers, interactive activities and quizzes throughout. We also created AI-generated case study videos that illustrated how financial concepts apply to real-life situations.',
        image: '',
        alt: 'Screenshot: an interactive activity or AI case study video',
      },
      {
        title: 'Designing around the brand',
        body: "Using Power of Your Money's brand colours, we created a consistent visual identity across the course. From slide layouts and navigation to illustrations and interactive activities, every element was designed to feel like part of the same program.",
        image: '',
        alt: 'Screenshot: branded slide layouts and navigation',
      },
      {
        title: 'Making the program easy to deliver',
        body: "We packaged the course in SCORM format and set it up in LearnWorlds and Moodle. When one of Tommy's clients needed the program integrated with Canvas, we handled that as well.",
        image: '',
        alt: 'Screenshot: the course running in an LMS',
      },
      {
        title: 'Expanding the program',
        body: 'Following the success of the first two courses, Tommy is returning to us to develop a third financial education course, further expanding his existing program.',
        image: '',
        alt: 'Screenshot: both course title screens side by side',
      },
    ],
    gallery: [
      { image: '', alt: 'Screenshot: a quiz screen', caption: '[Caption]' },
      {
        image: '',
        alt: 'Screenshot: a lesson with voiceover',
        caption: '[Caption]',
      },
      {
        image: '',
        alt: 'Screenshot: a case study video frame',
        caption: '[Caption]',
      },
      {
        image: '',
        alt: 'Screenshot: a lesson from the entrepreneurs course',
        caption: '[Caption]',
      },
    ],
    result: [
      'What began as a collection of written materials grew into a successful financial education program, generating hundreds of thousands of dollars in revenue through sales to businesses and organizations.',
      'We delivered two courses comprising 28 interactive modules, each course completed within two months.',
    ],
    quote: {
      text: 'eLearnify360 delivered outstanding courses using Storyline 360. The design was visually stunning, interactive and well-structured. Highly recommend eLearnify360 for top-quality e-learning development!',
      name: 'Tommy Stapleton',
      role: 'Founder, Power of Your Money',
    },
  },
  {
    slug: 'cybersecurity-awareness-training',
    title: 'Cybersecurity Awareness Training',
    summary:
      'An interactive Storyline 360 course that teaches staff to recognize and respond to the most common cyber threats at work.',
    facts: [
      { label: 'Client', value: '[Client name]' },
      { label: 'Industry', value: '[Industry]' },
      { label: 'Built in', value: 'Articulate Storyline 360' },
      { label: 'Length', value: 'About 40 minutes, 3 lessons, 31 screens' },
    ],
    demoUrl: 'https://elearnify360-cybersecurity-awareness.netlify.app/',
    hero: {
      image: `${CYBER}/title.webp`,
      alt: 'Title screen of the Cybersecurity Awareness course with a Start course button',
    },
    brief: [
      "[Describe the client's situation: who needed the training, how many people, and what prompted it, such as a compliance requirement, an audit, or a recent incident.]",
      "[What wasn't working before: for example, a long slide deck or policy document that staff skimmed or didn't finish.]",
    ],
    objectives: [
      'Recognize phishing emails, texts, and phone calls',
      'Understand how social engineering attacks work',
      'Create strong passwords and use multi-factor authentication',
      'Handle sensitive data safely at work',
      'Report security incidents quickly and correctly',
      'Stay secure while working remotely',
    ],
    objectivesImage: {
      image: `${CYBER}/objectives.webp`,
      alt: 'Learning objectives screen listing six numbered objectives',
    },
    approach: [
      {
        title: 'Start with what learners already believe',
        body: 'Before any teaching, the course asks a quick question: which of these everyday actions could lead to a data breach? Learners commit to an answer first, so the lessons that follow land as answers, not lectures.',
        image: `${CYBER}/knowledge-check.webp`,
        alt: 'A “What do you think?” question with five checkboxes and a presenter',
      },
      {
        title: 'Show the risks instead of listing them',
        body: 'Icons, cards, and click-to-reveal interactions carry the content. Learners explore where breaches come from and what they cost, rather than reading a wall of policy text.',
        image: `${CYBER}/consequences.webp`,
        alt: 'Consequences screen with three cards: financial losses, reputation, and intellectual property',
      },
      {
        title: 'Three short lessons with clear breaks',
        body: 'The course is split into Introduction, Data Breaches, and Security Measures. Each lesson opens with its own title screen, so learners always know where they are and can stop and pick up again.',
        image: `${CYBER}/lesson-introduction.webp`,
        alt: 'Introduction lesson title screen over a dark server-room background',
      },
    ],
    gallery: [
      {
        image: `${CYBER}/conduct-matters.webp`,
        alt: 'Your conduct matters screen with six icons for common risk areas',
        caption: 'Your conduct matters',
      },
      {
        image: `${CYBER}/how-it-happens.webp`,
        alt: 'How it happens screen with Targeting and Accessing data buttons',
        caption: 'How it happens',
      },
      {
        image: `${CYBER}/what-they-are-after.webp`,
        alt: 'What are they after screen listing the types of data criminals target',
        caption: 'What are they after?',
      },
      {
        image: `${CYBER}/credentials.webp`,
        alt: 'Credentials screen comparing stolen passwords and weak passwords',
        caption: 'Credentials',
      },
    ],
    result: [
      '[Describe the outcome: how the course was rolled out, to how many people, and any results the client shared, such as completion rates, quiz scores, or feedback.]',
    ],
    quote: {
      text: '[Client quote about the course or working with eLearnify360.]',
      name: '[Name]',
      role: '[Role, Company]',
    },
  },
]

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug)

export const caseStudyHref = (slug: string) => `/our-work/case-studies/${slug}`
