import { AnimatePresence, motion } from 'framer-motion'
import { Award, CalendarDays, Quote } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/Button'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { useVault } from '../context/VaultContext'
import { CLASSES, TRAINERS } from '../data/site'

export function TrainerShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { openClassModal } = useVault()
  const trainer = TRAINERS[activeIndex]
  const nextClass = CLASSES.find((c) => c.trainerId === trainer.id)

  const bookWithTrainer = () => {
    if (nextClass) openClassModal(nextClass)
  }

  return (
    <section className="vault-container py-20 md:py-32">
      <SectionHead
        index="03"
        eyebrow="THE COACHING ROSTER"
        title={
          <>
            COACHED BY<br />
            <span className="text-lime">THE BEST.</span>
          </>
        }
        description="Full-time specialists, not rent-a-trainers. Tap a coach to see how they train."
        action={
          <Button to="/trainers" variant="outline" arrow>
            MEET ALL COACHES
          </Button>
        }
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Selector grid */}
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:col-span-6">
          {TRAINERS.map((t, i) => {
            const active = i === activeIndex
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={active}
                className={`group relative aspect-[3/4] overflow-hidden bg-surface-2 text-left transition-all duration-300 ${
                  active ? 'ring-2 ring-inset ring-lime' : ''
                }`}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className={`h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 ${
                    active ? 'grayscale-0 opacity-90' : 'opacity-65 group-hover:opacity-90'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                <span className="absolute left-3 top-3 font-mono text-[0.625rem] tracking-[0.14em] text-lime">
                  {t.index}
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="display text-xl leading-none sm:text-2xl">{t.name.split(' ')[0]}</p>
                  <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.12em] text-muted">
                    {t.role}
                  </p>
                </div>
                <span
                  className={`absolute right-3 top-3 h-2.5 w-2.5 rotate-45 transition-colors ${
                    active ? 'bg-lime' : 'bg-transparent border border-white/40'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Active detail */}
        <Reveal className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col border border-line bg-surface"
            >
              <div className="relative h-64 overflow-hidden sm:h-80">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="eyebrow mb-1">{trainer.role} · {trainer.experience}</p>
                  <h3 className="display text-[clamp(2.5rem,5vw,4rem)]">{trainer.name}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-5 flex items-center gap-3 border-b border-line pb-5">
                    <Quote className="h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
                    <p className="font-display text-2xl leading-snug italic">
                      &ldquo;{trainer.quote}&rdquo;
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="meta mb-1">SPECIALTY</p>
                      <p className="text-sm text-ink">{trainer.specialty}</p>
                    </div>
                    <div>
                      <p className="meta mb-1">CREDENTIALS</p>
                      <div className="flex flex-wrap gap-2">
                        {trainer.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="inline-flex items-center gap-1.5 border border-line px-2 py-1 font-mono text-[0.625rem] text-muted"
                          >
                            <Award className="h-3 w-3 text-lime" aria-hidden="true" />
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    fullWidth
                    arrow
                    onClick={bookWithTrainer}
                    disabled={!nextClass}
                  >
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    BOOK NEXT SESSION
                  </Button>
                  <Button
                    fullWidth
                    variant="outline"
                    to={`/classes?trainer=${trainer.id}`}
                    arrow
                  >
                    VIEW SCHEDULE
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
