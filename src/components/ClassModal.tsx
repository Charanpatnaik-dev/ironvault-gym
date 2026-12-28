import { motion } from 'framer-motion'
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  User,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useVault } from '../context/VaultContext'
import { formatClassDate } from '../data/site'
import { Button } from './Button'

export function ClassModal() {
  const { activeClass, closeClassModal, reserveClass, getAvailableSeats } = useVault()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [successRef, setSuccessRef] = useState<string | null>(null)
  const [serverError, setServerError] = useState('')

  useEffect(() => {
    if (activeClass) {
      setFullName('')
      setEmail('')
      setErrors({})
      setSubmitting(false)
      setSuccessRef(null)
      setServerError('')
      dialogRef.current?.focus()
    }
  }, [activeClass])

  useEffect(() => {
    if (!activeClass) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeClassModal()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeClass, closeClassModal])

  if (!activeClass) return null

  const date = formatClassDate(activeClass.date)
  const seatsLeft = getAvailableSeats(activeClass)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`cls-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setServerError('')
    setSubmitting(true)
    window.setTimeout(() => {
      const result = reserveClass(activeClass, { fullName, email })
      setSubmitting(false)
      if (!result.ok) {
        setServerError(result.reason ?? 'Could not reserve this seat.')
        return
      }
      setSuccessRef(result.booking?.id ?? null)
    }, 600)
  }

  return (
    <div
      className="fixed inset-0 z-[130] flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeClassModal()
      }}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="class-modal-title"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[94dvh] w-full max-w-3xl overflow-y-auto border border-line-strong bg-surface shadow-2xl outline-none"
      >
        <div className="relative h-44 w-full overflow-hidden sm:h-56">
          <img
            src={activeClass.image}
            alt={`${activeClass.name} training session`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/45 to-black/30" />
          <button
            type="button"
            onClick={closeClassModal}
            aria-label="Close class booking"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-line-strong bg-bg/80 text-ink backdrop-blur transition-colors hover:border-lime hover:bg-lime hover:text-bg"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 left-5 right-5">
            <p className="eyebrow mb-1">{activeClass.category} · {activeClass.difficulty}</p>
            <h2 id="class-modal-title" className="display text-[2.5rem] sm:text-[3.5rem]">
              {activeClass.name}
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {successRef ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center bg-lime text-bg">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </div>
              <p className="eyebrow mb-2">SEAT RESERVED · {successRef}</p>
              <h3 className="display text-[2.75rem]">YOU ARE ON THE ROSTER</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                {date.long} at {activeClass.time} with {activeClass.trainer}. This demo reservation
                is saved locally in your browser — arrive 10 minutes early for your first session.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button arrow onClick={closeClassModal}>
                  DONE
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {[
                  { Icon: CalendarDays, label: 'DATE', value: `${date.weekday} ${date.day} ${date.month}` },
                  { Icon: Clock, label: 'TIME', value: `${activeClass.time} · ${activeClass.duration} MIN` },
                  { Icon: User, label: 'COACH', value: activeClass.trainer },
                  { Icon: MapPin, label: 'ROOM', value: activeClass.room },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="bg-surface p-3.5">
                    <Icon className="mb-2 h-4 w-4 text-lime" aria-hidden="true" />
                    <p className="meta mb-1">{label}</p>
                    <p className="font-display text-lg font-bold leading-tight">{value}</p>
                  </div>
                ))}
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted">
                {activeClass.description}
              </p>

              <div className="mb-5 flex items-center justify-between border border-line bg-surface-2 px-4 py-3">
                <span className="meta">AVAILABLE SEATS</span>
                <span
                  className={`font-display text-2xl font-bold tabular-nums ${
                    seatsLeft <= 4 ? 'text-lime' : 'text-ink'
                  }`}
                >
                  {seatsLeft} / {activeClass.totalSeats}
                </span>
              </div>

              <form onSubmit={onSubmit} noValidate>
                <p className="eyebrow mb-4">RESERVE YOUR SPOT</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cls-fullName" className="meta mb-2 block text-ink">
                      FULL NAME <span className="text-lime">*</span>
                    </label>
                    <input
                      id="cls-fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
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
                    <label htmlFor="cls-email" className="meta mb-2 block text-ink">
                      EMAIL ADDRESS <span className="text-lime">*</span>
                    </label>
                    <input
                      id="cls-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                </div>
                {serverError && (
                  <p role="alert" className="mt-4 border border-danger/40 bg-danger/10 p-3 text-xs text-danger">
                    {serverError}
                  </p>
                )}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-[0.625rem] text-dim">
                    DEMO RESERVATION · NO PAYMENT REQUIRED
                  </p>
                  <Button type="submit" disabled={submitting || seatsLeft === 0} arrow>
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        RESERVING
                      </>
                    ) : seatsLeft === 0 ? (
                      'CLASS FULL'
                    ) : (
                      'RESERVE SEAT'
                    )}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
