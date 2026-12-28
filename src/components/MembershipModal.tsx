import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useVault, type MembershipBooking } from '../context/VaultContext'
import {
  DURATIONS,
  PLANS,
  calculateTotal,
  formatINR,
  type PlanId,
} from '../data/site'
import { Button } from './Button'

const STEPS = ['PLAN', 'DURATION', 'DETAILS', 'REVIEW']

function todayISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

interface Details {
  fullName: string
  email: string
  phone: string
  startDate: string
  goal: string
}

const emptyDetails = (): Details => ({
  fullName: '',
  email: '',
  phone: '',
  startDate: todayISO(),
  goal: 'Build strength',
})

export function MembershipModal() {
  const {
    membershipModalOpen,
    closeMembershipModal,
    selectedPlan,
    bookMembership,
  } = useVault()
  const navigate = useNavigate()
  const dialogRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(0)
  const [planId, setPlanId] = useState<PlanId>('pro')
  const [durationIndex, setDurationIndex] = useState(0)
  const [details, setDetails] = useState<Details>(emptyDetails)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState<MembershipBooking | null>(null)

  useEffect(() => {
    if (membershipModalOpen) {
      setPlanId(selectedPlan)
      setStep(0)
      setDurationIndex(0)
      setDetails(emptyDetails())
      setErrors({})
      setSubmitting(false)
      setConfirmed(null)
    }
  }, [membershipModalOpen, selectedPlan])

  useEffect(() => {
    if (!membershipModalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMembershipModal()
    }
    window.addEventListener('keydown', onKeyDown)
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [membershipModalOpen, closeMembershipModal])

  if (!membershipModalOpen) return null

  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[1]
  const duration = DURATIONS[durationIndex]
  const monthlyEffective = Math.round(plan.monthlyPrice * (1 - duration.discount))
  const total = calculateTotal(plan.monthlyPrice, duration.months, duration.discount)
  const savings = plan.monthlyPrice * duration.months - total

  const validateDetails = () => {
    const next: Record<string, string> = {}
    if (details.fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()))
      next.email = 'Enter a valid email address.'
    if (details.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Enter a valid 10-digit phone number.'
    if (!details.startDate) next.startDate = 'Choose a start date.'
    else if (details.startDate < todayISO()) next.startDate = 'Start date cannot be in the past.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`mb-${first}`)?.focus()
      return false
    }
    return true
  }

  const nextStep = () => {
    if (step === 2 && !validateDetails()) return
    setStep((s) => Math.min(s + 1, 3))
  }

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      const booking = bookMembership({
        planId: plan.id,
        months: duration.months,
        discount: duration.discount,
        total,
        fullName: details.fullName.trim(),
        email: details.email.trim(),
        phone: details.phone.trim(),
        startDate: details.startDate,
        goal: details.goal,
      })
      setSubmitting(false)
      setConfirmed(booking)
      setStep(4)
    }, 750)
  }

  return (
    <div
      className="fixed inset-0 z-[130] flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeMembershipModal()
      }}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="membership-modal-title"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden border border-line-strong bg-surface shadow-2xl outline-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <p className="eyebrow mb-2">MEMBERSHIP BOOKING / DEMO</p>
            <h2 id="membership-modal-title" className="display text-[2rem] sm:text-[2.75rem]">
              {confirmed ? 'YOU ARE IN' : 'CLAIM YOUR ACCESS'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeMembershipModal}
            aria-label="Close booking dialog"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-lime hover:bg-lime hover:text-bg"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Progress */}
        {!confirmed && (
          <div className="border-b border-line px-5 py-4 sm:px-8">
            <div className="mb-3 flex items-center justify-between gap-2">
              {STEPS.map((label, i) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 items-center justify-center border font-mono text-[0.625rem] transition-colors ${
                      i < step
                        ? 'border-lime bg-lime text-bg'
                        : i === step
                          ? 'border-lime text-lime'
                          : 'border-line text-dim'
                    }`}
                  >
                    {i < step ? <Check className="h-3.5 w-3.5" /> : `0${i + 1}`}
                  </span>
                  <span
                    className={`hidden font-mono text-[0.625rem] tracking-[0.14em] sm:inline ${
                      i === step ? 'text-lime' : 'text-dim'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              ))}
              <span className="font-mono text-[0.625rem] text-muted sm:hidden">
                STEP {step + 1} / 4 · {STEPS[step]}
              </span>
            </div>
            <div className="h-0.5 w-full bg-line">
              <motion.div
                className="h-full bg-lime"
                animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <AnimatePresence mode="wait">
            {confirmed ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center py-4 text-center"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center bg-lime text-bg">
                  <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
                </div>
                <p className="eyebrow mb-3">BOOKING CONFIRMED · {confirmed.id}</p>
                <h3 className="display text-[clamp(2.5rem,7vw,4.5rem)]">
                  WELCOME TO THE VAULT
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
                  {confirmed.fullName}, your {confirmed.planName} membership request is recorded
                  locally on this device. This is a demo reservation — no payment has been taken and
                  no email has been sent.
                </p>
                <div className="mt-8 grid w-full max-w-xl grid-cols-2 gap-px border border-line bg-line text-left">
                  {[
                    ['PLAN', confirmed.planName],
                    ['DURATION', `${confirmed.months} MONTH${confirmed.months > 1 ? 'S' : ''}`],
                    ['START DATE', confirmed.startDate],
                    ['DEMO TOTAL', formatINR(confirmed.total)],
                  ].map(([label, val]) => (
                    <div key={label} className="bg-surface p-4">
                      <p className="meta mb-1">{label}</p>
                      <p className="font-display text-2xl font-bold">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
                  <Button
                    fullWidth
                    arrow
                    onClick={() => {
                      closeMembershipModal()
                      navigate('/book-now')
                    }}
                  >
                    VIEW MY BOOKINGS
                  </Button>
                  <Button fullWidth variant="outline" onClick={closeMembershipModal}>
                    BACK TO SITE
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 0 && (
                  <div>
                    <p className="meta mb-5">01 / SELECT YOUR TIER</p>
                    <div className="grid gap-4 md:grid-cols-3">
                      {PLANS.map((p) => {
                        const active = p.id === planId
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setPlanId(p.id)}
                            aria-pressed={active}
                            className={`group relative flex flex-col border p-5 text-left transition-all duration-300 ${
                              active
                                ? 'border-lime bg-lime/[0.06]'
                                : 'border-line bg-surface-2 hover:border-line-strong'
                            }`}
                          >
                            {p.badge && (
                              <span className="absolute -top-px right-4 bg-lime px-2 py-0.5 font-mono text-[0.5625rem] font-bold tracking-[0.14em] text-bg">
                                {p.badge}
                              </span>
                            )}
                            <div className="mb-4 flex items-center justify-between">
                              <span className="display text-3xl">{p.name}</span>
                              <span
                                className={`flex h-6 w-6 items-center justify-center border ${
                                  active ? 'border-lime bg-lime text-bg' : 'border-line'
                                }`}
                              >
                                {active && <Check className="h-4 w-4" aria-hidden="true" />}
                              </span>
                            </div>
                            <p className="mb-4 font-display text-4xl font-extrabold tabular-nums">
                              {formatINR(p.monthlyPrice)}
                              <span className="ml-1 font-body text-xs font-normal text-muted">
                                /MO
                              </span>
                            </p>
                            <ul className="space-y-2 text-xs text-muted">
                              {p.features.map((f) => (
                                <li key={f} className="flex gap-2">
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime"
                                    aria-hidden="true"
                                  />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="meta mb-5">02 / CHOOSE YOUR COMMITMENT</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {DURATIONS.map((d, i) => {
                        const active = i === durationIndex
                        const dTotal = calculateTotal(plan.monthlyPrice, d.months, d.discount)
                        return (
                          <button
                            key={d.months}
                            type="button"
                            onClick={() => setDurationIndex(i)}
                            aria-pressed={active}
                            className={`flex items-center justify-between border p-5 text-left transition-all duration-300 ${
                              active
                                ? 'border-lime bg-lime/[0.06]'
                                : 'border-line bg-surface-2 hover:border-line-strong'
                            }`}
                          >
                            <div>
                              <p className="display text-2xl">{d.label}</p>
                              <p className="meta mt-1">{d.note}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-display text-3xl font-bold tabular-nums">
                                {formatINR(dTotal)}
                              </p>
                              <p className="meta">TOTAL</p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-line bg-surface-2 p-4">
                      <div>
                        <p className="meta">EFFECTIVE MONTHLY RATE</p>
                        <p className="font-display text-3xl font-bold text-lime tabular-nums">
                          {formatINR(monthlyEffective)} / MO
                        </p>
                      </div>
                      {savings > 0 && (
                        <span className="border border-lime px-3 py-1.5 font-mono text-[0.6875rem] font-semibold text-lime">
                          YOU SAVE {formatINR(savings)}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="meta mb-5">03 / YOUR DETAILS</p>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="mb-fullName" className="meta mb-2 block text-ink">
                          FULL NAME <span className="text-lime">*</span>
                        </label>
                        <input
                          id="mb-fullName"
                          type="text"
                          autoComplete="name"
                          value={details.fullName}
                          onChange={(e) =>
                            setDetails({ ...details, fullName: e.target.value })
                          }
                          placeholder="e.g. Aarav Sharma"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                          className="field"
                        />
                        {errors.fullName && (
                          <p id="err-fullName" role="alert" className="mt-1.5 text-xs text-danger">
                            {errors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="mb-email" className="meta mb-2 block text-ink">
                          EMAIL ADDRESS <span className="text-lime">*</span>
                        </label>
                        <input
                          id="mb-email"
                          type="email"
                          autoComplete="email"
                          value={details.email}
                          onChange={(e) => setDetails({ ...details, email: e.target.value })}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          className="field"
                        />
                        {errors.email && (
                          <p id="err-email" role="alert" className="mt-1.5 text-xs text-danger">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="mb-phone" className="meta mb-2 block text-ink">
                          PHONE NUMBER <span className="text-lime">*</span>
                        </label>
                        <input
                          id="mb-phone"
                          type="tel"
                          autoComplete="tel"
                          value={details.phone}
                          onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          className="field"
                        />
                        {errors.phone && (
                          <p id="err-phone" role="alert" className="mt-1.5 text-xs text-danger">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="mb-startDate" className="meta mb-2 block text-ink">
                          PREFERRED START DATE <span className="text-lime">*</span>
                        </label>
                        <input
                          id="mb-startDate"
                          type="date"
                          min={todayISO()}
                          value={details.startDate}
                          onChange={(e) =>
                            setDetails({ ...details, startDate: e.target.value })
                          }
                          aria-invalid={Boolean(errors.startDate)}
                          aria-describedby={errors.startDate ? 'err-startDate' : undefined}
                          className="field [color-scheme:dark]"
                        />
                        {errors.startDate && (
                          <p
                            id="err-startDate"
                            role="alert"
                            className="mt-1.5 text-xs text-danger"
                          >
                            {errors.startDate}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="mb-goal" className="meta mb-2 block text-ink">
                          PRIMARY GOAL
                        </label>
                        <select
                          id="mb-goal"
                          value={details.goal}
                          onChange={(e) => setDetails({ ...details, goal: e.target.value })}
                          className="field"
                        >
                          <option>Build strength</option>
                          <option>Fat loss & conditioning</option>
                          <option>Athletic performance</option>
                          <option>Mobility & longevity</option>
                          <option>General fitness</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form id="membership-confirm-form" onSubmit={handleConfirm}>
                    <p className="meta mb-5">04 / REVIEW YOUR ORDER</p>
                    <div className="grid gap-px border border-line bg-line md:grid-cols-[1.3fr_1fr]">
                      <div className="bg-surface p-6">
                        <div className="mb-6 flex items-start justify-between">
                          <div>
                            <p className="eyebrow mb-1">SELECTED MEMBERSHIP</p>
                            <h3 className="display text-4xl">{plan.name}</h3>
                          </div>
                          <span className="font-display text-3xl font-bold text-lime tabular-nums">
                            {formatINR(total)}
                          </span>
                        </div>
                        <dl className="space-y-3 border-t border-line pt-5 text-sm">
                          {[
                            ['MEMBER', details.fullName],
                            ['EMAIL', details.email],
                            ['PHONE', details.phone],
                            ['START DATE', details.startDate],
                            ['DURATION', `${duration.months} MONTH${duration.months > 1 ? 'S' : ''}`],
                            ['GOAL', details.goal],
                          ].map(([k, v]) => (
                            <div key={k} className="flex justify-between gap-4">
                              <dt className="meta">{k}</dt>
                              <dd className="text-right text-ink">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                      <div className="flex flex-col justify-between bg-surface-2 p-6">
                        <div>
                          <p className="meta mb-4">PRICE BREAKDOWN</p>
                          <div className="space-y-2.5 text-sm">
                            <div className="flex justify-between text-muted">
                              <span>{formatINR(plan.monthlyPrice)} × {duration.months} mo</span>
                              <span className="tabular-nums">
                                {formatINR(plan.monthlyPrice * duration.months)}
                              </span>
                            </div>
                            {savings > 0 && (
                              <div className="flex justify-between text-lime">
                                <span>Duration discount ({Math.round(duration.discount * 100)}%)</span>
                                <span className="tabular-nums">−{formatINR(savings)}</span>
                              </div>
                            )}
                            <div className="flex justify-between border-t border-line-strong pt-3 font-display text-2xl font-bold">
                              <span>TOTAL</span>
                              <span className="tabular-nums text-lime">{formatINR(total)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-6 flex gap-3 border border-line p-3 text-xs leading-relaxed text-muted">
                          <ShieldCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                            aria-hidden="true"
                          />
                          <p>
                            Demo checkout: no payment is collected, no card details are requested,
                            and your booking is stored only in this browser.
                          </p>
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        {!confirmed && (
          <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-2 px-5 py-4 sm:px-8">
            <div>
              {step > 0 ? (
                <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  BACK
                </Button>
              ) : (
                <p className="hidden font-mono text-[0.625rem] text-dim sm:block">
                  <CreditCard className="mr-2 inline h-3.5 w-3.5" aria-hidden="true" />
                  NO PAYMENT · DEMO ONLY
                </p>
              )}
            </div>
            {step < 3 ? (
              <Button size="md" onClick={nextStep} arrow>
                CONTINUE
              </Button>
            ) : (
              <Button
                type="submit"
                form="membership-confirm-form"
                size="md"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    CONFIRMING
                  </>
                ) : (
                  <>
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    CONFIRM BOOKING
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
