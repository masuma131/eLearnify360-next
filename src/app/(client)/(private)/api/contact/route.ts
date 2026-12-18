import { Resend } from 'resend'
import { NextResponse } from 'next/server'

// Escape HTML special characters to prevent XSS
function escapeHtml(text: string | undefined | null): string {
  if (!text) return 'N/A'
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function POST(request: Request) {
  try {
    const contactEmail = process.env.CONTACT_EMAIL
    if (!contactEmail) {
      console.error('CONTACT_EMAIL environment variable is not set')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const body = await request.json()
    const { firstName, lastName, email, company, jobTitle, phone, companySize, interest, message } = body

    // Sanitize all user inputs
    const safeFirstName = escapeHtml(firstName)
    const safeLastName = escapeHtml(lastName)
    const safeEmail = escapeHtml(email)
    const safeCompany = escapeHtml(company)
    const safeJobTitle = escapeHtml(jobTitle)
    const safePhone = escapeHtml(phone)
    const safeCompanySize = escapeHtml(companySize)
    const safeInterest = escapeHtml(interest)
    const safeMessage = escapeHtml(message)

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: contactEmail,
      subject: `New Contact Form: ${safeInterest}`,
      replyTo: email,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeFirstName} ${safeLastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Job Title:</strong> ${safeJobTitle}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Company Size:</strong> ${safeCompanySize}</p>
        <p><strong>Interest:</strong> ${safeInterest}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
        <hr />
        <p><small>Submitted from eLearnify360 Contact Form</small></p>
      `
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: error.message || 'Email send failed' }, { status: 400 })
    }

    console.log('Email sent successfully:', data)
    return NextResponse.json({ success: true, data })
    
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to send email' 
    }, { status: 500 })
  }
}