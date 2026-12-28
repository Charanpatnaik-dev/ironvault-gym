import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent, type SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { useVault } from '../context/VaultContext'
import { Button } from './Button'

type SocialIcon = (props: SVGProps<SVGSVGElement>) => React.ReactElement

const InstagramIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const YoutubeIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="2" y="5" width="20" height="14" rx="4" />
    <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
  </svg>
)

const LinkedinIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
    <path d="M7.5 10.5v6.5M7.5 7.5v.01M11.5 17v-6.5M11.5 13.25c0-1.6 1-2.75 2.5-2.75s2.5 1.15 2.5 2.75V17" />
  </svg>
)

const SOCIALS: Array<{ label: string; href: string; Icon: SocialIcon }> = [
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/', Icon: YoutubeIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedinIcon },
]

export function Footer() {
  const { pushToast, openMembershipModal } = useVault()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to subscribe.')
      return
    }
    setError('')
    setEmail('')
    pushToast('You are on the IRONVAULT dispatch list. Train hard.', 'success')
  }

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="vault-container pt-16 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <p className="eyebrow mb-5">THE CLUB / EST. 2014</p>
            <Link to="/" className="display inline-block text-[3rem] leading-none">
              IRON<span className="text-lime">VAULT</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              A private performance club engineered for people who take their training seriously.
              No mirrors for posing. No waiting for equipment. Just work.
            </p>
            <div className="mt-7 flex items-center gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`IRONVAULT on ${label}`}
                  className="flex h-11 w-11 items-center justify-center border border-line text-muted transition-all duration-300 hover:border-lime hover:bg-lime hover:text-bg"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">EXPLORE</p>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/memberships', label: 'Memberships' },
                { to: '/classes', label: 'Class Schedule' },
                { to: '/trainers', label: 'Coaching Team' },
                { to: '/about', label: 'About The Club' },
                { to: '/contact', label: 'Contact' },
                { to: '/book-now', label: 'Book Now' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-lime"
                  >
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">VISIT US</p>
            <ul className="space-y-4 text-sm text-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  Level 3, The Vault Complex<br />
                  Lower Parel, Mumbai 400013
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <a href="tel:+912249501234" className="transition-colors hover:text-ink">
                  +91 22 4950 1234
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <a
                  href="mailto:train@ironvault.club"
                  className="transition-colors hover:text-ink"
                >
                  train@ironvault.club
                </a>
              </li>
            </ul>
            <div className="mt-6 border-t border-line pt-5">
              <p className="meta mb-2">CLUB HOURS</p>
              <p className="text-xs leading-relaxed text-muted">
                MON–FRI 05:30–23:00 · SAT 07:00–21:00<br />
                SUN 08:00–18:00 · ELITE 24/7
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">THE DISPATCH</p>
            <p className="text-sm leading-relaxed text-muted">
              Programming notes, class drops and member stories. No spam, ever.
            </p>
            <form onSubmit={onSubscribe} noValidate className="mt-5">
              <label htmlFor="footer-email" className="sr-only">
                Email address for newsletter
              </label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="YOUR EMAIL ADDRESS"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'footer-email-error' : undefined}
                className="field"
              />
              {error && (
                <p
                  id="footer-email-error"
                  role="alert"
                  className="mt-2 font-mono text-[0.6875rem] text-danger"
                >
                  {error}
                </p>
              )}
              <Button type="submit" variant="outline" size="md" fullWidth arrow className="mt-3">
                SUBSCRIBE
              </Button>
            </form>
            <button
              type="button"
              onClick={() => openMembershipModal()}
              className="mt-5 font-mono text-[0.6875rem] tracking-[0.14em] text-lime underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              OR START A MEMBERSHIP →
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line py-6 text-[0.6875rem] text-dim md:flex-row md:items-center md:justify-between">
          <p className="font-mono tracking-[0.12em]">
            © {new Date().getFullYear()} IRONVAULT PERFORMANCE CLUB. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono tracking-[0.12em]">
            DEMO BOOKING EXPERIENCE · NO PAYMENTS PROCESSED
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[18vw] font-black leading-none text-white/[0.025]"
      >
        IRONVAULT
      </div>
    </footer>
  )
}
