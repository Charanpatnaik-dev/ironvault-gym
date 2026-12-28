import { assetPath } from '../lib/assetPath';
import { CalendarDays, Clock, LayoutGrid, List, MapPin, User, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Motion'
import { useVault } from '../context/VaultContext'
import {
  CLASS_CATEGORIES,
  CLASSES,
  TRAINERS,
  formatClassDate,
  type ClassCategory,
} from '../data/site'

const UNIQUE_DAYS = Array.from(new Set(CLASSES.map((c) => c.date)))

export function ClassesPage() {
  const [params, setParams] = useSearchParams()
  const { openClassModal, getAvailableSeats } = useVault()
  const [day, setDay] = useState('ALL')
  const [view, setView] = useState<'cards' | 'schedule'>('cards')

  const category = params.get('category') as ClassCategory | null
  const trainer = params.get('trainer')

  const setFilter = (key: 'category' | 'trainer', value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(
    () =>
      CLASSES.filter((c) => {
        if (category && c.category !== category) return false
        if (trainer && c.trainerId !== trainer) return false
        if (day !== 'ALL' && c.date !== day) return false
        return true
      }),
    [category, trainer, day],
  )

  const activeTrainer = TRAINERS.find((t) => t.id === trainer)

  const clearFilters = () => {
    setDay('ALL')
    setParams({}, { replace: true })
  }

  return (
    <>
      <PageHero
        index="03"
        eyebrow="CLASS SCHEDULE"
        title={
          <>
            SHOW UP.<br />
            <span className="text-lime">GET TO WORK.</span>
          </>
        }
        description="Small-group sessions coached with intent. Pick a discipline, choose a slot and reserve your seat."
        image={assetPath('/images/class-hiit.jpg')}
        action={
          <div className="flex items-center gap-3 border border-line-strong bg-bg/60 px-4 py-2.5 font-mono text-[0.625rem] tracking-[0.14em] text-muted">
            <span className="pulse-ring relative h-2 w-2 rounded-full" />
            LIVE SEAT AVAILABILITY
          </div>
        }
      />

      <section className="vault-container py-16 md:py-24">
        <div className="mb-8 flex flex-col gap-6 border-b border-line pb-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-2">FILTER THE FLOOR</p>
              <h2 className="display text-4xl sm:text-5xl">FIND YOUR SESSION</h2>
            </div>
            <div className="flex items-center gap-2" role="group" aria-label="Schedule view">
              <button
                type="button"
                onClick={() => setView('cards')}
                aria-pressed={view === 'cards'}
                className={`flex h-10 items-center gap-2 border px-3 font-mono text-[0.625rem] tracking-[0.14em] ${
                  view === 'cards'
                    ? 'border-lime bg-lime text-bg'
                    : 'border-line text-muted hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                CARDS
              </button>
              <button
                type="button"
                onClick={() => setView('schedule')}
                aria-pressed={view === 'schedule'}
                className={`flex h-10 items-center gap-2 border px-3 font-mono text-[0.625rem] tracking-[0.14em] ${
                  view === 'schedule'
                    ? 'border-lime bg-lime text-bg'
                    : 'border-line text-muted hover:text-ink'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                LIST
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by discipline">
            <button
              type="button"
              onClick={() => setFilter('category', null)}
              aria-pressed={!category}
              className={`min-h-10 border px-4 font-mono text-[0.625rem] tracking-[0.14em] transition-colors ${
                !category
                  ? 'border-lime bg-lime font-semibold text-bg'
                  : 'border-line text-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              ALL DISCIPLINES
            </button>
            {CLASS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter('category', category === cat ? null : cat)}
                aria-pressed={category === cat}
                className={`min-h-10 border px-4 font-mono text-[0.625rem] tracking-[0.14em] uppercase transition-colors ${
                  category === cat
                    ? 'border-lime bg-lime font-semibold text-bg'
                    : 'border-line text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="meta mr-2">DAY:</span>
            <button
              type="button"
              onClick={() => setDay('ALL')}
              aria-pressed={day === 'ALL'}
              className={`min-h-9 border px-3 font-mono text-[0.625rem] tracking-[0.12em] ${
                day === 'ALL'
                  ? 'border-lime text-lime'
                  : 'border-line text-muted hover:text-ink'
              }`}
            >
              ALL DAYS
            </button>
            {UNIQUE_DAYS.map((iso) => {
              const d = formatClassDate(iso)
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setDay(iso)}
                  aria-pressed={day === iso}
                  className={`min-h-9 border px-3 font-mono text-[0.625rem] tracking-[0.12em] ${
                    day === iso
                      ? 'border-lime text-lime'
                      : 'border-line text-muted hover:text-ink'
                  }`}
                >
                  {d.weekday} {d.day} {d.month}
                </button>
              )
            })}
          </div>

          {(category || trainer || day !== 'ALL') && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[0.6875rem] text-muted">
                SHOWING {filtered.length} SESSION{filtered.length === 1 ? '' : 'S'}
                {activeTrainer ? ` Â· COACH: ${activeTrainer.name}` : ''}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="font-mono text-[0.6875rem] text-lime underline underline-offset-4"
              >
                CLEAR ALL FILTERS
              </button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-line bg-surface p-12 text-center">
            <p className="eyebrow mb-3">NO SESSIONS MATCH</p>
            <h3 className="display text-4xl">TRY A DIFFERENT SLOT</h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              No classes match the current combination of discipline, coach and day.
            </p>
            <Button variant="outline" className="mt-6" onClick={clearFilters}>
              RESET FILTERS
            </Button>
          </div>
        ) : view === 'cards' ? (
          <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((gymClass, i) => {
              const d = formatClassDate(gymClass.date)
              const seats = getAvailableSeats(gymClass)
              const trainerObj = TRAINERS.find((t) => t.id === gymClass.trainerId)
              return (
                <Reveal key={gymClass.id} delay={Math.min(i, 5) * 0.05} className="bg-surface">
                  <article className="group flex h-full flex-col bg-surface transition-colors hover:bg-surface-2">
                    <div className="relative h-48 overflow-hidden bg-surface-2">
                      <img
                        src={gymClass.image}
                        alt={gymClass.name}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 flex gap-2">
                        <span className="bg-lime px-2.5 py-1 font-mono text-[0.625rem] font-bold text-bg">
                          {gymClass.category.toUpperCase()}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 border border-white/20 bg-bg/70 px-3 py-1.5 backdrop-blur">
                        <span className="display text-3xl leading-none text-lime">{d.day}</span>
                        <div>
                          <p className="font-mono text-[0.625rem] leading-none text-ink">
                            {d.weekday} {d.month}
                          </p>
                          <p className="font-mono text-[0.5625rem] leading-none text-muted">
                            {gymClass.time}
                          </p>
                        </div>
                      </div>
                      <span className="absolute bottom-4 right-4 border border-line-strong bg-bg/70 px-2 py-1 font-mono text-[0.5625rem] text-ink backdrop-blur">
                        {gymClass.difficulty.toUpperCase()}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <h3 className="display text-3xl leading-none">{gymClass.name}</h3>
                        {trainerObj && (
                          <img
                            src={trainerObj.image}
                            alt={gymClass.trainer}
                            loading="lazy"
                            className="h-10 w-10 shrink-0 border border-line object-cover object-top grayscale"
                          />
                        )}
                      </div>
                      <p className="mb-5 flex-1 text-xs leading-relaxed text-muted">
                        {gymClass.description}
                      </p>

                      <div className="mb-5 grid grid-cols-2 gap-3 border-y border-line py-3 text-xs">
                        <span className="flex items-center gap-2 text-muted">
                          <User className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                          {gymClass.trainer}
                        </span>
                        <span className="flex items-center gap-2 text-muted">
                          <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                          {gymClass.duration} MIN
                        </span>
                        <span className="flex items-center gap-2 text-muted">
                          <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                          {gymClass.room}
                        </span>
                        <span
                          className={`flex items-center gap-2 ${
                            seats <= 4 ? 'text-lime' : 'text-muted'
                          }`}
                        >
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          {seats} / {gymClass.totalSeats} SEATS
                        </span>
                      </div>

                      <Button
                        fullWidth
                        variant={seats > 0 ? 'outline' : 'ghost'}
                        disabled={seats === 0}
                        arrow={seats > 0}
                        onClick={() => openClassModal(gymClass)}
                      >
                        {seats > 0 ? 'RESERVE A SEAT' : 'SESSION FULL'}
                      </Button>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-strong bg-surface-2">
                  {['DATE / TIME', 'CLASS', 'COACH', 'DURATION', 'LEVEL', 'SEATS', 'ACTION'].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-4 font-mono text-[0.625rem] tracking-[0.16em] text-muted"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((gymClass) => {
                  const d = formatClassDate(gymClass.date)
                  const seats = getAvailableSeats(gymClass)
                  return (
                    <tr
                      key={gymClass.id}
                      className="border-b border-line bg-surface transition-colors hover:bg-surface-2"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span className="display text-3xl leading-none text-lime">{d.day}</span>
                          <div>
                            <p className="font-mono text-[0.6875rem] text-ink">
                              {d.weekday} {d.month}
                            </p>
                            <p className="font-mono text-[0.625rem] text-muted">
                              {gymClass.time}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="display text-2xl leading-none">{gymClass.name}</p>
                        <p className="meta mt-1">{gymClass.category}</p>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted">{gymClass.trainer}</td>
                      <td className="px-4 py-4 font-mono text-xs text-muted">
                        {gymClass.duration} MIN
                      </td>
                      <td className="px-4 py-4 font-mono text-[0.625rem] text-muted">
                        {gymClass.difficulty.toUpperCase()}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`font-display text-xl font-bold tabular-nums ${
                            seats <= 4 ? 'text-lime' : 'text-ink'
                          }`}
                        >
                          {seats}
                        </span>
                        <span className="font-mono text-[0.625rem] text-dim">
                          {' '}
                          / {gymClass.totalSeats}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={seats === 0}
                          arrow={seats > 0}
                          onClick={() => openClassModal(gymClass)}
                        >
                          {seats > 0 ? 'RESERVE' : 'FULL'}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border border-line bg-surface p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <CalendarDays className="mt-0.5 h-6 w-6 shrink-0 text-lime" aria-hidden="true" />
            <div>
              <p className="display text-2xl">NEED A MORE PERSONAL PLAN?</p>
              <p className="mt-1 text-sm text-muted">
                Elite members get 1-on-1 personal training and 48-hour priority class booking.
              </p>
            </div>
          </div>
          <Button to="/memberships" arrow>
            COMPARE MEMBERSHIPS
          </Button>
        </div>
      </section>
    </>
  )
}


