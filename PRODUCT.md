# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** HR and L&D leads at mid-to-large organisations who need onboarding, compliance and skills training built, and who don't have the in-house time or tooling to build it themselves. They are evaluating a vendor: comparing quality, timeline, cost and how much of their own team's effort a project will take.

**Industry focus (secondary framing, not separate audiences):** healthcare, finance and fintech, technology. The site also names real estate, construction, non-profit and manufacturing as industries served.

## Product Purpose

eLearnify360 is a custom e-learning studio. It turns an organisation's subject-matter expertise into finished, interactive, LMS-ready courses and training video: storyboard, instructional design, AI-assisted media and build, delivered by one senior team.

Success is a client who launches a course their learners actually complete, without having managed an agency chain of handoffs.

## Positioning

- Custom builds, not off-the-shelf content: each course is made from the client's own material.
- One senior team covers the whole chain (content, instructional design, authoring, AI video, LMS publishing), so there are no agency layers or handoffs.
- AI is used for presenter video, research and scripting, and is always reviewed by the team.

## Operating Context

- Buyers arrive from search or referrals, browse case studies and demos, and convert by booking a 30-minute discovery call (Calendly) or starting a project via the contact page.
- Projects run 3–6 weeks on average, with weekly syncs and unlimited revisions (per current landing copy).
- Deliverables are SCORM/xAPI packages or courses published to the client's LMS.
- Authoring tools: Articulate Storyline 360, Rise 360, iSpring; Synthesia for AI avatar video; NotebookLM for cinematic explainers; custom code when needed.

## Capabilities and Constraints

**Service lines:** content development (writing, storyboarding, curriculum structuring, instructional design); learning development (Storyline, Rise, iSpring, rapid and blended); AI explainer video (avatars, animated, whiteboard, voiceover); LMS integration (setup, SCORM/xAPI packaging, hosting, tracking, consulting).

**Secondary offers (confirmed as secondary to the custom studio):** a ready-made compliance course library and an LMS area (`src/app/(client)/(private)/(lms)`). The older Pricing, Courses and Enterprise pages describe the library as the main product (tiered pricing, "100+ courses", enterprise SSO/SOC 2 claims). Those pages predate the studio-first positioning, and their claims are unverified.

**Undecided:**
- Whether the library and LMS stay as visible offers, get repositioned as add-ons, or are removed.
- Pricing for custom work. Current FAQ copy says "it depends, start with a discovery call"; the old pricing page says "from $5,000/course" (unconfirmed).
- The individual `/services/*` pages linked from the landing page don't exist yet.

## Brand Commitments

- Name: **eLearnify360**, a custom eLearning development agency based in **Toronto** (confirmed). Logo files: `public/logo/logo-dark.svg`, `public/logo/logo-light.svg`.
- Tagline (confirmed): "Custom eLearning that people actually finish." Site title, description and tagline live in `src/app/(client)/site.ts`.
- Voice (from current landing copy, inferred and not yet confirmed as a rule): direct, confident and a little pointed ("Not another slide deck. A real learning product.", "teams that refuse mediocre training"), written plainly for buyers rather than in jargon.

## Evidence on Hand

**Real and approved for public use (confirmed):**
- Case studies and live demos: `/work` pages, images in `public/images/work/`, and the Netlify demo sites (cybersecurity awareness, AI fundamentals, intro to cryptocurrency, and others).
- Client names and logos: the brands in the landing marquee (Clarity Financial, Power of Your Money, Tribal Impact, The English Institute, VISPERIO Performance, QSE Institute, Rise Real Estate Academy, Allied Universal).
- Real testimonials: approved client quotes exist. On the landing page (`HomePage.tsx`, branch design/frosted-glass as of 2026-12-23) the placeholders were removed; the first real quote is from Tommy Stapleton, Founder of Power of Your Money (photo: `public/images/landing-page/testomonials/tommy-stapleton.jpg`). Add further real quotes only.

**Not available, do not fabricate:**
- Metrics (courses built, completion rates, client counts, etc.). The `impactStats` in `page.tsx` are placeholders.
- Compliance certifications (SOC 2, HIPAA, etc.) claimed on the old enterprise page.
- The landing demo video (`public/videos/sales-ai-system.mp4`) is a stand-in for a future "how it works" video.

## Product Principles

1. **Lead with the HR/L&D buyer's problem:** training that has to be correct, completed and auditable, delivered without draining their team.
2. **Show the work.** Real demos and case studies are the strongest proof; let buyers try a course before they talk to anyone.
3. **One team, no handoffs.** Every surface should make the single-senior-team model tangible.
4. **Honest proof only.** No invented numbers, quotes, logos or certifications.
5. **The discovery call is the conversion.** Every page should make booking it easy and low-commitment.

## Accessibility & Inclusion

No formal standard has been set yet. The buyers (HR and compliance teams) commonly need WCAG 2.1/2.2 AA, both for their own courses and for vendor sites they evaluate, so treat AA as the working target. One user preference is already recorded: global `user-select: none` (no text selection except in form fields).
