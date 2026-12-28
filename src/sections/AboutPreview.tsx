import { assetPath } from '../lib/assetPath';
import { Button } from '../components/Button'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'

const PILLARS = [
  {
    num: '01',
    title: 'ENGINEERED FLOOR',
    copy: 'Competition racks, calibrated plates and 140+ stations laid out for real training density.',
  },
  {
    num: '02',
    title: 'COACHES, NOT ATTENDANTS',
    copy: 'Every coach is certified, full-time and on the floor â€” never glued to a desk or a phone.',
  },
  {
    num: '03',
    title: 'CAPPED MEMBERSHIP',
    copy: 'We limit membership by floor capacity so you never queue for a rack, a sled or a mat.',
  },
]

export function AboutPreview() {
  return (
    <section className="vault-container py-20 md:py-32">
      <SectionHead
        index="01"
        eyebrow="THE PHILOSOPHY"
        title={
          <>
            NOT A GYM.<br />
            <span className="text-lime">A STANDARD.</span>
          </>
        }
        description="Built in 2014 for athletes, lifters and people who treat training as a non-negotiable part of life."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
            <img
              src={assetPath('/images/about.jpg')}
              alt="Athlete training with free weights at IRONVAULT"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/25 pt-4">
              <span className="font-mono text-[0.625rem] tracking-[0.18em] text-ink">
                FLOOR 01 / LOWER PAREL
              </span>
              <span className="display text-4xl text-lime">12 YRS</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full border border-lime/50" />
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-6">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink/90 sm:text-xl">
              Most clubs sell access. We build an environment where serious work happens
              consistently â€” one where the lighting is right, the plates are calibrated, the
              programming is deliberate, and nobody is in your way.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              Every square foot of IRONVAULT was designed around training density and recovery.
              From the Olympic platforms to the breathwork studio, nothing here is decorative.
              It is either load-bearing or it isn&apos;t here.
            </p>
          </Reveal>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {PILLARS.map((p, i) => (
              <Reveal key={p.num} delay={0.12 + i * 0.08}>
                <div className="group flex gap-5 py-5 transition-colors hover:bg-white/[0.02]">
                  <span className="font-mono text-xs text-lime">{p.num}</span>
                  <div>
                    <h3 className="display text-2xl tracking-wide text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35} className="mt-8">
            <Button to="/about" variant="outline" arrow>
              INSIDE THE CLUB
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}


