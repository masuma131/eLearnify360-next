import { Resend } from 'resend'
import { NextResponse } from 'next/server'

// Escape HTML special characters to prevent XSS in the notification email
function escapeHtml(text: string | undefined | null): string {
  if (!text) return 'N/A'
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const contactEmail = process.env.CONTACT_EMAIL
    if (!contactEmail) {
      console.error('CONTACT_EMAIL environment variable is not set')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
    if (clean(body.website, 200)) {
      return NextResponse.json({ success: true })
    }

    // Accept the current form ({ name }) and the older one ({ firstName, lastName }).
    const name =
      clean(body.name, 120) ||
      [clean(body.firstName, 60), clean(body.lastName, 60)]
        .filter(Boolean)
        .join(' ')
    const email = clean(body.email, 200)
    const company = clean(body.company, 160)
    const interest = clean(body.interest, 200)
    const timeline = clean(body.timeline, 60)
    const message = clean(body.message, 5000)

    if (!name || !EMAIL_RE.test(email) || !message) {
      return NextResponse.json(
        { error: 'Name, a valid email and a message are required' },
        { status: 400 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const { data, error } = await resend.emails.send({
      // Resend's test sender only delivers to the account owner's own inbox.
      // Set CONTACT_FROM once elearnify360.com is verified in Resend.
      from: process.env.CONTACT_FROM || 'onboarding@resend.dev',
      to: contactEmail,
      subject: `New brief: ${interest || 'General enquiry'} (${name})`,
      replyTo: email,
      html: `
        <h2>New brief from the contact page</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>Company:</strong> ${escapeHtml(company)}</p>
        <p><strong>Needs:</strong> ${escapeHtml(interest)}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>
        <p><strong>About the project:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        <hr />
        <p><small>Submitted from the eLearnify360 contact form</small></p>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Email send failed' }, { status: 502 })
    }

    return NextResponse.json({ success: true, id: data?.id })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
