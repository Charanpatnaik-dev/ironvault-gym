import { assetPath } from '../lib/assetPath';
import { CalendarDays, CheckCircle2, Trash2, Users } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Motion'
import { useVault } from '../context/VaultContext'
import { formatClassDate, formatINR } from '../data/site'

export function BookNowPage() {
  const {
    membershipBookings,
    classBookings,
    openMembershipModal,
    removeMembership,
    removeClassBooking,
    pushToast,
  } = useVault()
  const [tab, setTab] = useState<'memberships' | 'classes'>('memberships')

  const cancelMembership = (id: string) => {
    removeMembership(id)
    pushToast(`Demo booking ${id} removed.`, 'info')
  }

  const cancelClass = (id: string) => {
    removeClassBooking(id)
    pushToast(`Class reservation ${id} cancelled.`, 'info')
  }

  return (
    <>
      <PageHero
        index="07"
        eyebrow="BOOK NOW"
        title={
          <>
            YOUR BOOKINGS.<br />
            <span className="text-lime">YOUR FLOOR.</span>
          </>
        }
        description="Review your locally saved demo bookings, start a new membership reservation or reserve a class seat."
        image={assetPath('/images/hero.jpg')}
        action={
          <div className="flex flex-wrap gap-3">
            <Button arrow onClick={() => openMembershipModal()}>
              NEW MEMBERSHIP BOOKING
            </Button>
            <Button to="/classes" variant="outline" arrow>
              BROWSE CLASSES
            </Button>
          </div>
        }
      />

      <section className="vault-container py-20 md:py-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow mb-2">LOCAL DEMO RECORDS</p>
            <h2 className="display text-4xl sm:text-5xl">BOOKING DASHBOARD</h2>
          </div>
          <div className="flex gap-2" role="tablist" aria-label="Booking type">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'memberships'}
              onClick={() => setTab('memberships')}
              className={`min-h-11 border px-5 font-mono text-[0.6875rem] tracking-[0.14em] ${
                tab === 'memberships'
                  ? 'border-lime bg-lime font-semibold text-bg'
                  : 'border-line text-muted hover:text-ink'
              }`}
            >
              MEMBERSHIPS ({membershipBookings.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'classes'}
              onClick={() => setTab('classes')}
              className={`min-h-11 border px-5 font-mono text-[0.6875rem] tracking-[0.14em] ${
                tab === 'classes'
                  ? 'border-lime bg-lime font-semibold text-bg'
                  : 'border-line text-muted hover:text-ink'
              }`}
            >
              CLASS SEATS ({classBookings.length})
            </button>
          </div>
        </div>

        {tab === 'memberships' ? (
          membershipBookings.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="h-8 w-8 text-lime" aria-hidden="true" />}
              title="NO MEMBERSHIP BOOKINGS YET"
              copy="Explore the three tiers and walk through our interactive booking flow. Your confirmation will appear here and survive a page refresh."
              action={<Button arrow onClick={() => openMembershipModal()}>START A BOOKING</Button>}
            />
          ) : (
            <div className="grid gap-px bg-line lg:grid-cols-2">
              {membershipBookings.map((b, i) => (
                <Reveal key={b.id} delay={i * 0.05} className="bg-surface p-6 sm:p-8">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow mb-1">{b.id} Â· DEMO CONFIRMED</p>
                      <h3 className="display text-4xl">{b.planName} MEMBERSHIP</h3>
                    </div>
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-lime" aria-hidden="true" />
                  </div>
                  <dl className="grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
                    {[
                      ['MEMBER', b.fullName],
                      ['EMAIL', b.email],
                      ['PHONE', b.phone],
                      ['START DATE', b.startDate],
                      ['TERM', `${b.months} MONTH${b.months > 1 ? 'S' : ''}`],
                      ['GOAL', b.goal],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="meta mb-1">{k}</dt>
                        <dd className="text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-display text-3xl font-bold text-lime tabular-nums">
                      {formatINR(b.total)}
                      <span className="ml-2 font-mono text-[0.625rem] font-normal text-muted">
                        DEMO TOTAL
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => cancelMembership(b.id)}
                      className="inline-flex min-h-10 items-center gap-2 border border-line px-3 font-mono text-[0.625rem] tracking-[0.12em] text-muted transition-colors hover:border-danger hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      REMOVE
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          )
        ) : classBookings.length === 0 ? (
          <EmptyState
            icon={<Users className="h-8 w-8 text-lime" aria-hidden="true" />}
            title="NO CLASS RESERVATIONS YET"
            copy="Browse the live class schedule, pick a discipline and reserve a seat. Available seat counts update automatically."
            action={<Button to="/classes" arrow>EXPLORE CLASSES</Button>}
          />
        ) : (
          <div className="grid gap-px bg-line lg:grid-cols-2">
            {classBookings.map((b, i) => {
              const d = formatClassDate(b.date)
              return (
                <Reveal key={b.id} delay={i * 0.05} className="bg-surface p-6 sm:p-8">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-16 w-16 flex-col items-center justify-center border border-lime bg-lime/10">
                        <span className="font-display text-3xl leading-none text-lime">
                          {d.day}
                        </span>
                        <span className="font-mono text-[0.5625rem] text-ink">{d.month}</span>
                      </span>
                      <div>
                        <p className="eyebrow mb-1">{b.id} Â· SEAT RESERVED</p>
                        <h3 className="display text-3xl">{b.className}</h3>
                      </div>
                    </div>
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-lime" aria-hidden="true" />
                  </div>
                  <dl className="grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
                    {[
                      ['DATE', d.long],
                      ['TIME', b.time],
                      ['COACH', b.trainer],
                      ['ATTENDEE', b.fullName],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="meta mb-1">{k}</dt>
                        <dd className="text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => cancelClass(b.id)}
                      className="inline-flex min-h-10 items-center gap-2 border border-line px-3 font-mono text-[0.625rem] tracking-[0.12em] text-muted transition-colors hover:border-danger hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      CANCEL SEAT
                    </button>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}

function EmptyState({
  icon,
  title,
  copy,
  action,
}: {
  icon: ReactNode
  title: string
  copy: string
  action: ReactNode
}) {
  return (
    <div className="flex flex-col items-center border border-line bg-surface px-6 py-20 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center border border-line-strong bg-surface-2">
        {icon}
      </div>
      <h3 className="display text-4xl sm:text-5xl">{title}</h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{copy}</p>
      <div className="mt-8">{action}</div>
    </div>
  )
}


