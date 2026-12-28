import { assetPath } from '../lib/assetPath';
import { Reveal } from '../components/Motion'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { FacilityGallery } from '../sections/FacilityGallery'
import { FaqAccordion } from '../sections/FaqAccordion'
import { FinalCta } from '../sections/FinalCta'
import { MarqueeBand, Stats } from '../sections/Stats'
import { Testimonials } from '../sections/Testimonials'

const TIMELINE = [
  { year: '2014', title: 'THE FIRST FLOOR', copy: 'Opened with 12 racks and one rule: no waiting for equipment.' },
  { year: '2017', title: 'COACHING DIVISION', copy: 'Brought certified full-time strength and conditioning coaches in-house.' },
  { year: '2020', title: 'THE RECOVERY STUDIO', copy: 'Added mobility, breathwork and dedicated restoration space.' },
  { year: '2026', title: 'THE VAULT STANDARD', copy: '2,400+ members, 140+ stations, and the same capped-floor philosophy.' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="ABOUT THE CLUB"
        title={
          <>
            BUILT FOR<br />
            <span className="text-lime">THE LONG GAME.</span>
          </>
        }
        description="IRONVAULT is not a fitness trend. It is a private performance facility built on consistency, coaching and respect for the work."
        image={assetPath('/images/about.jpg')}
      />

      <Stats />

      <section className="vault-container py-20 md:py-32">
        <SectionHead
          index="01"
          eyebrow="OUR STORY"
          title={
            <>
              WE OPENED BECAUSE<br />
              <span className="text-lime">GYMS WERE BROKEN.</span>
            </>
          }
        />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="relative lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-surface-2">
              <img
                src={assetPath('/images/facility-3.jpg')}
                alt="IRONVAULT strength rack room"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full border border-lime/40" />
          </Reveal>
          <div className="flex flex-col justify-center gap-6 lg:col-span-7">
            <Reveal>
              <p className="text-xl leading-relaxed text-ink sm:text-2xl">
                We were tired of overcrowded floors, broken machines, unqualified staff and
                memberships sold on motivation instead of results. So we built the club we wanted
                to train in.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-muted">
                Every decision at IRONVAULT is filtered through one question: does this make the
                training better? That means commercial-grade equipment maintained daily, a capped
                membership so the floor never bottlenecks, and coaches whose job is to make you
                stronger â€” not to sell you a supplement.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-base leading-relaxed text-muted">
                Whether you are chasing your first pull-up or your next competition total, you
                get the same floor, the same coaching standard and the same respect.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <MarqueeBand />

      <section className="vault-container py-20 md:py-32">
        <SectionHead
          index="02"
          eyebrow="MILESTONES"
          title={
            <>
              TWELVE YEARS.<br />
              <span className="text-lime">ZERO SHORTCUTS.</span>
            </>
          }
        />
        <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((entry, i) => (
            <Reveal key={entry.year} delay={i * 0.08} className="bg-surface p-7">
              <p className="display text-5xl text-lime/35">{entry.year}</p>
              <h3 className="display mt-5 text-2xl">{entry.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <FacilityGallery />
      <Testimonials />
      <FaqAccordion />
      <FinalCta />
    </>
  )
}


