import { assetPath } from '../lib/assetPath';
import { Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Motion'
import { FinalCta } from '../sections/FinalCta'
import { PlansSection } from '../sections/PlansSection'

const STEPS = [
  { n: '01', title: 'CHOOSE A TIER', copy: 'Starter, Pro or Elite â€” built around how seriously you train.' },
  { n: '02', title: 'SET YOUR TERM', copy: 'Pick 1, 3, 6 or 12 months and see dynamic pricing update instantly.' },
  { n: '03', title: 'ENTER DETAILS', copy: 'Add your name, contact info, start date and primary training goal.' },
  { n: '04', title: 'REVIEW & CONFIRM', copy: 'Check your summary and lock in a demo booking saved to this browser.' },
]

export function MembershipsPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="MEMBERSHIPS"
        title={
          <>
            ACCESS IS<br />
            <span className="text-lime">EARNED.</span>
          </>
        }
        description="Three tiers. One standard. Select a plan to walk through our interactive booking flow â€” no payment required."
        image={assetPath('/images/facility-2.jpg')}
      />

      <PlansSection showComparison />

      <section className="border-y border-line bg-surface py-20 md:py-28">
        <div className="vault-container">
          <Reveal className="mb-12">
            <p className="eyebrow mb-3">THE BOOKING FLOW</p>
            <h2 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
              FOUR STEPS.<br />
              <span className="text-lime">ZERO FRICTION.</span>
            </h2>
          </Reveal>
          <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.07} className="bg-surface p-7">
                <span className="font-display text-5xl font-extrabold text-lime/30">
                  {step.n}
                </span>
                <h3 className="display mt-5 text-3xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.copy}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex items-start gap-3 border border-lime/30 bg-lime/[0.04] p-5">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink/80">
              <strong className="font-semibold text-lime">Demo experience:</strong> this site is a
              portfolio project. Bookings are saved locally with <code className="font-mono text-xs">localStorage</code>{' '}
              so they survive a refresh, but no payment is processed and no real account is created.
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  )
}


