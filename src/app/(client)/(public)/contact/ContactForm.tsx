'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Loader2 } from 'lucide-react'

import Stax from '@/components/marketing/Stax'

const EMAIL = 'info@elearnify360.com'

type Fields = {
  name: string
  email: string
  company: string
  message: string
  website: string // honeypot: real people never see or fill this
}
type Key = 'name' | 'email' | 'message'
type Errors = Partial<Record<Key, string>>

const empty: Fields = {
  name: '',
  email: '',
  company: '',
  message: '',
  website: '',
}

function check(key: Key, value: string): string | undefined {
  const v = value.trim()
  if (key === 'name' && !v) return 'Add your name so we know who to reply to.'
  if (key === 'email') {
    if (!v) return 'Add an email address so we can reply.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      return 'That email address looks incomplete.'
  }
  if (key === 'message' && !v)
    return 'Tell us a little about the project. One line is enough.'
  return undefined
}

// Filled field with a label that sits inside and floats up once there is a
// value or focus (a real <label>, not a placeholder).
const fieldClass =
  'peer block w-full rounded-2xl border border-white/80 bg-white/70 px-6 pb-3 pt-7 text-base text-slate-900 outline-none transition-colors placeholder:text-transparent hover:border-brand-line focus:border-brand focus:bg-white focus-visible:ring-4 focus-visible:ring-brand/15 aria-[invalid=true]:border-red-600 aria-[invalid=true]:bg-white'
const labelClass =
  'pointer-events-none absolute left-6 top-2.5 text-xs font-medium text-slate-600 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand-text'

export default function ContactForm() {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>(
    'idle'
  )

  // The success card is much shorter than the form, so bring all of it into
  // view rather than letting focus scroll only as far as the heading.
  useEffect(() => {
    if (status !== 'sent') return
    const heading = successRef.current
    heading?.focus({ preventScroll: true })
    heading
      ?.closest('[data-contact-sent]')
      ?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [status])

  const onChange =
    (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value
      setFields((prev) => ({ ...prev, [key]: value }))
      // Once a field has been left, re-check it live so the error clears as soon as it's fixed.
      if (key !== 'company' && key !== 'website' && touched[key])
        setErrors((prev) => ({ ...prev, [key]: check(key, value) }))
    }

  const onBlur = (key: Key) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }))
    setErrors((prev) => ({ ...prev, [key]: check(key, fields[key]) }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found: Errors = {
      name: check('name', fields.name),
      email: check('email', fields.email),
      message: check('message', fields.message),
    }
    setErrors(found)
    setTouched({ name: true, email: true, message: true })
    const first = (['name', 'email', 'message'] as const).find((k) => found[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setStatus('sent')
      setFields(empty)
      setTouched({})
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div
        role="status"
        data-contact-sent
        className="glass rounded-3xl p-8 sm:p-12"
      >
        <Stax mood="cheering" className="-ml-3 w-40 sm:w-48" />
        <h2
          ref={successRef}
          tabIndex={-1}
          className="font-display mt-6 text-4xl text-slate-900 outline-none"
        >
          Thanks. Your message is with us.
        </h2>
        <p className="mt-4 text-pretty text-lg leading-8 text-slate-600">
          We&apos;ll reply within one business day with next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 text-base font-medium text-brand-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  const errId = (k: Key) => `${id}-${k}-error`
  const errorText = (k: Key) =>
    errors[k] ? (
      <p id={errId(k)} className="mt-2 px-2 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="glass w-full rounded-3xl p-6 sm:p-10"
    >
      <p className="max-w-xl text-pretty text-xl leading-8 text-slate-600">
        Fill in the form and we&apos;ll get back to you within one business day.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <div className="relative">
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              placeholder="Name"
              value={fields.name}
              onChange={onChange('name')}
              onBlur={onBlur('name')}
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? errId('name') : undefined}
              className={`${fieldClass} h-16`}
            />
            <label htmlFor={`${id}-name`} className={labelClass}>
              Name
            </label>
          </div>
          {errorText('name')}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="relative">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Work email"
                value={fields.email}
                onChange={onChange('email')}
                onBlur={onBlur('email')}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? errId('email') : undefined}
                className={`${fieldClass} h-16`}
              />
              <label htmlFor={`${id}-email`} className={labelClass}>
                Work email
              </label>
            </div>
            {errorText('email')}
          </div>
          <div className="relative">
            <input
              id={`${id}-company`}
              name="company"
              autoComplete="organization"
              placeholder="Company (optional)"
              value={fields.company}
              onChange={onChange('company')}
              className={`${fieldClass} h-16`}
            />
            <label htmlFor={`${id}-company`} className={labelClass}>
              Company (optional)
            </label>
          </div>
        </div>

        <div>
          <div className="relative">
            <textarea
              id={`${id}-message`}
              name="message"
              rows={6}
              placeholder="Brief description of the project"
              value={fields.message}
              onChange={onChange('message')}
              onBlur={onBlur('message')}
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? errId('message') : undefined}
              className={`${fieldClass} min-h-[200px] resize-y pt-8 leading-7`}
            />
            <label
              htmlFor={`${id}-message`}
              className={`${labelClass} peer-placeholder-shown:top-7 peer-placeholder-shown:translate-y-0`}
            >
              Brief description of the project
            </label>
          </div>
          {errorText('message')}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={onChange('website')}
        />
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === 'failed' && (
          <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
            Nothing was sent. Check your connection and try again, or email us
            at{' '}
            <a href={`mailto:${EMAIL}`} className="font-medium underline">
              {EMAIL}
            </a>
            .
          </p>
        )}
      </div>

      <p className="mt-6 text-sm leading-6 text-slate-600">
        By sending this form you agree to our{' '}
        <Link
          href="/privacy"
          className="text-slate-700 underline underline-offset-2 hover:text-brand-text-hover"
        >
          Privacy Policy
        </Link>
        . We only use your details to reply.
      </p>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-8 inline-flex h-14 items-center gap-4 rounded-full bg-brand pl-7 pr-2 text-lg font-semibold text-brand-ink transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:opacity-70"
      >
        {status === 'sending' ? 'Sending' : 'Send'}
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-text">
          {status === 'sending' ? (
            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          )}
        </span>
      </button>
    </form>
  )
}
