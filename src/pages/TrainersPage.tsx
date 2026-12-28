import { assetPath } from '../lib/assetPath';
import { Award, CalendarDays, Quote } from 'lucide-react'
import { Button } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Motion'
import { useVault } from '../context/VaultContext'
import { CLASSES, TRAINERS } from '../data/site'
import { FinalCta } from '../sections/FinalCta'

export function TrainersPage() {
  const { openClassModal } = useVault()

  return (
    <>
      <PageHero
        index="04"
        eyebrow="COACHING TEAM"
        title={
          <>
            KNOW YOUR<br />
            <span className="text-lime">COACHES.</span>
          </>
        }
        description="Certified specialists who coach every set, correct every pattern and hold the standard."
        image={assetPath('/images/trainer-1.jpg')}
      />

      <section className="vault-container py-20 md:py-28">
        <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-3">
          {TRAINERS.map((t, i) => {
            const nextClass = CLASSES.find((c) => c.trainerId === t.id)
            return (
              <Reveal key={t.id} delay={i * 0.06} className="bg-surface">
                <article className="group flex h-full flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                    <img
                      src={t.image}
                      alt={t.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 font-mono text-xs text-lime">
                      {t.index} / 06
                    </span>
                    <span className="absolute right-5 top-5 border border-white/25 bg-bg/60 px-2.5 py-1 font-mono text-[0.625rem] text-ink backdrop-blur">
                      {t.experience}
                    </span>
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="eyebrow mb-1">{t.role}</p>
                      <h2 className="display text-[2.5rem] leading-none">{t.name}</h2>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-5 flex gap-3 border-b border-line pb-5">
                      <Quote className="h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
                      <p className="font-display text-xl leading-snug italic">&ldquo;{t.quote}&rdquo;</p>
                    </div>
                    <p className="meta mb-2">SPECIALTY</p>
                    <p className="mb-5 text-sm text-ink">{t.specialty}</p>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {t.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1 font-mono text-[0.625rem] text-muted"
                        >
                          <Award className="h-3 w-3 text-lime" aria-hidden="true" />
                          {cert}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-col gap-2.5 sm:flex-row">
                      <Button
                        fullWidth
                        size="sm"
                        arrow
                        disabled={!nextClass}
                        onClick={() => nextClass && openClassModal(nextClass)}
                      >
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        BOOK SESSION
                      </Button>
                      <Button
                        fullWidth
                        size="sm"
                        variant="outline"
                        to={`/classes?trainer=${t.id}`}
                      >
                        CLASSES
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      <FinalCta />
    </>
  )
}


