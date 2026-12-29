# Launch to-do

Everything still needed before eLearnify360.com goes live. Tick items off as you go.

## Website content

- [ ] **About: belief cards.** Replace the three "Placeholder:" sentences with real copy. `src/app/(client)/(public)/about/page.tsx` (lines 23-35)
- [x] **About: studio photo.** Hero now uses `public/images/about/team-collaboration.png`.
- [ ] **Landing: case studies.** Replace the copy, images, and demo URLs. `src/app/(client)/HomePage.tsx` (around line 159)
- [ ] **Landing: case study "Learn more" links.** Cybersecurity now links to its case study; AI fundamentals and Intro to cryptocurrency still point to `#` until their case studies exist. `src/app/(client)/HomePage.tsx`
- [ ] **Case study: Power of Your Money.** Add 10 screenshots (hero, 5 for "How we built it", 4 for the gallery) and gallery captions; replace each `image: ''` and `[Caption]`. Also the Work page card image in `src/data/work.ts`. Confirm Tommy is happy to publish the revenue line. `src/data/case-studies.ts`
- [ ] **Case study: Cybersecurity Awareness.** Fill in the bracketed client name, industry, brief, result, and client quote. `src/data/case-studies.ts`
- [x] **Landing: demo video.** Now the eLearnify360 ad (`public/videos/elearnify360-ad-2.mp4`).
- [ ] **Services menu links.** All five services open the landing page's "What we do" section (`/#services`). Point each at its own page once service pages exist. `src/components/layout/Navbar.tsx`
- [ ] **Footer: phone number.** `+1 (234) 567-890` is fake. Add a real number or remove the line. `src/components/layout/Footer.tsx`
- [ ] **Footer: Blog link.** `/blog` returns 404. Remove the link or build the blog. `src/components/layout/Footer.tsx`

## Setup and accounts

- [ ] **Contact form sender.** Verify `elearnify360.com` in Resend, then change `from: 'onboarding@resend.dev'` to an `@elearnify360.com` address. `src/app/(client)/(private)/api/contact/route.ts`
- [ ] **Mailbox.** Send a test email to info@elearnify360.com and confirm it arrives.
- [ ] **Vercel Analytics.** Turn on Web Analytics in the Vercel project dashboard (the code is already in place).
- [ ] **Business name.** Register "eLearnify360" as a business name in Ontario, unless it is already incorporated under that name.

## Legal

- [ ] **Contributor agreement.** Get the IP assignment and moral rights waiver signed by every non-employee who works on courses (including the co-founders, if not employees). Do this before launch: the Terms of Service already say everyone has waived their moral rights. Template: https://claude.ai/artifact/QLUyPHLnuKTscL5CTsR2de
- [ ] **Proposal template.** Fill in the bracketed values for each client project, and attach a PDF of the Terms of Service. Template: https://claude.ai/artifact/KicnozDKKs5F4XJGvqb7wY
- [ ] **Lawyer review.** Have an Ontario lawyer review the Privacy Policy, Terms of Service, proposal template, and contributor agreement.

## Code

- [ ] **Commit the frosted-glass work.** All frosted-glass, Privacy, and Terms changes are uncommitted on `design/frosted-glass`.
