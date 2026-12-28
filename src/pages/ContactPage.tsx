import { assetPath } from '../lib/assetPath';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Motion'
import { useVault } from '../context/VaultContext'
import { FinalCta } from '../sections/FinalCta'

interface ContactForm {
  fullName: string
  email: string
  phone: string
  subject: string
  message: string
}

const emptyForm: ContactForm = {
  fullName: '',
  email: '',
  phone: '',
  subject: 'Membership enquiry',
  message: '',
}

export function ContactPage() {
  const { pushToast } = useVault()
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10)
      next.message = 'Tell us a little more (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      pushToast('Message recorded locally â€” our team will be in touch.', 'success')
    }, 700)
  }

  return (
    <>
      <PageHero
        index="06"
        eyebrow="CONTACT"
        title={
          <>
            TALK TO<br />
            <span className="text-lime">THE FLOOR.</span>
          </>
        }
        description="Questions about memberships, classes, corporate training or a private tour? Reach out directly."
        image={assetPath('/images/facility-5.jpg')}
      />

      <section className="vault-container py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-3">FIND US</p>
              <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]">
                LOWER PAREL,<br />
                <span className="text-lime">MUMBAI.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                Level 3, The Vault Complex, near Phoenix Palladium. Complimentary valet and covered
                basement parking for all members.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-line border-y border-line">
              {[
                {
                  Icon: MapPin,
                  label: 'ADDRESS',
                  content: (
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Lower+Parel+Mumbai"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-lime"
                    >
                      Level 3, The Vault Complex, Lower Parel, Mumbai 400013
                      <Navigation className="h-3.5 w-3.5 shrink-0 text-lime" aria-hidden="true" />
                    </a>
                  ),
                },
                {
                  Icon: Phone,
                  label: 'PHONE',
                  content: (
                    <a href="tel:+912249501234" className="transition-colors hover:text-lime">
                      +91 22 4950 1234
                    </a>
                  ),
                },
                {
                  Icon: Mail,
                  label: 'EMAIL',
                  content: (
                    <a
                      href="mailto:train@ironvault.club"
                      className="transition-colors hover:text-lime"
                    >
                      train@ironvault.club
                    </a>
                  ),
                },
                {
                  Icon: Clock,
                  label: 'HOURS',
                  content: (
                    <>
                      MONâ€“FRI 05:30â€“23:00 Â· SAT 07:00â€“21:00
                      <br />
                      SUN 08:00â€“18:00 Â· ELITE 24/7
                    </>
                  ),
                },
              ].map(({ Icon, label, content }) => (
                <div key={label} className="flex gap-4 py-5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
                  <div>
                    <p className="meta mb-1">{label}</p>
                    <div className="text-sm text-ink/90">{content}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-line bg-surface p-6 sm:p-10">
              {sent ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center bg-lime text-bg">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p className="eyebrow mb-2">MESSAGE RECEIVED</p>
                  <h3 className="display text-4xl sm:text-5xl">WE&apos;LL BE IN TOUCH</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                    Thanks, {form.fullName.trim()}. This is a demo contact form, so your message was
                    recorded locally in this browser and not sent to a server.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-8"
                    onClick={() => {
                      setSent(false)
                      setForm(emptyForm)
                    }}
                  >
                    SEND ANOTHER MESSAGE
                  </Button>
                </div>
              ) : (
                <>
                  <p className="eyebrow mb-2">GET IN TOUCH</p>
                  <h3 className="display mb-8 text-4xl sm:text-5xl">SEND A MESSAGE</h3>
                  <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-fullName" className="meta mb-2 block text-ink">
                        FULL NAME <span className="text-lime">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.fullName)}
                        className="field"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="meta mb-2 block text-ink">
                        EMAIL <span className="text-lime">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="field"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="meta mb-2 block text-ink">
                        PHONE
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="meta mb-2 block text-ink">
                        TOPIC
                      </label>
                      <select
                        id="contact-subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="field"
                      >
                        <option>Membership enquiry</option>
                        <option>Class schedule & booking</option>
                        <option>Personal training</option>
                        <option>Corporate / group training</option>
                        <option>Club tour</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className="meta mb-2 block text-ink">
                        MESSAGE <span className="text-lime">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us what you're training for..."
                        aria-invalid={Boolean(errors.message)}
                        className="field resize-y py-3"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-mono text-[0.625rem] text-dim">
                        DEMO FORM Â· STORED LOCALLY ONLY
                      </p>
                      <Button type="submit" size="lg" disabled={submitting} arrow>
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            SENDING
                          </>
                        ) : (
                          'SEND MESSAGE'
                        )}
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  )
}


